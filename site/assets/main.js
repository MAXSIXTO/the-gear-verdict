/*
 * The Gear Verdict - shared behaviour.
 * 1. Sends the signup form to the endpoint in site-config.js.
 * 2. Loads GA4 only when a measurement ID is set.
 * 3. Shows a clear message when the endpoint is empty.
 * 4. Puts a page's own Amazon tracking ID into its links, when PAGE_TAGS in
 *    site-config.js has one for that page.
 * 5. Sends the funnel events to GA4: outbound_affiliate_click,
 *    product_card_click, product_card_view, comparison_open, scroll_90, signup.
 *
 * EMAIL SERVICE: Brevo (brevo.com). The endpoint above is the public form URL of
 * the Brevo form "Gear Verdict Signup", which adds the address to the list
 * "Gear Verdict Subscribers".
 *
 * Brevo does not let this site read its reply (no cross-site access), so the
 * form is sent as a plain HTML form POST with mode "no-cors" and the visitor
 * stays on the page. A no-cors reply is always unreadable, so the site cannot
 * tell a refused address from a good one; it shows the success message as soon
 * as the request leaves the browser.
 *
 * TO SWAP SERVICES LATER:
 * 1. Put the new form's POST URL in FORM_ENDPOINT in site-config.js.
 * 2. Change the field names in sendSignup() below to match the new service.
 *    Brevo needs EMAIL plus the two hidden fields email_address_check (empty)
 *    and locale (en). Most other services want a field named "email".
 * 3. If the new service allows cross-site reads (CORS), drop
 *    mode: "no-cors" and check response.ok before showing the success message.
 */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var endpoint = (cfg.FORM_ENDPOINT || "").trim();
  var gaId = (cfg.GA4_ID || "").trim();
  var tagByPage = cfg.PAGE_TAGS || {};

  // Per-page Amazon tracking ID. The key in PAGE_TAGS is the page slug: the last
  // part of the path with no .html. An empty or missing value leaves the tag that
  // is already in the link untouched, so nothing breaks before the IDs exist.
  function applyPageTag() {
    var last = (window.location.pathname || "").split("/").pop() || "";
    var key = last.replace(/\.html$/i, "") || "index";
    var tag = (tagByPage[key] || "").trim();
    if (!tag) return;
    var links = document.querySelectorAll('a[href*="amazon.com/"]');
    Array.prototype.forEach.call(links, function (a) {
      try {
        var url = new URL(a.getAttribute("href"), window.location.href);
        if (!/(^|\.)amazon\.com$/i.test(url.hostname)) return;
        url.searchParams.set("tag", tag);
        a.setAttribute("href", url.toString());
      } catch (e) {}
    });
  }

  applyPageTag();

  // Funnel events. Each one is a no-op when gtag is absent (GA4_ID empty).
  // Card name: the product name on the first Amazon link in the card, else the heading.
  function cardName(el) {
    var own = el.matches && el.matches("a[data-product-title]");
    if (own) return el.getAttribute("data-product-title").trim();
    var link = el.querySelector('a[href*="amazon.com/"][data-product-title]');
    if (link) return link.getAttribute("data-product-title").trim();
    var n = el.querySelector("h2, h3, .pick-name, .product-kicker");
    return n ? n.textContent.trim() : "";
  }

  function amazonParams(a) {
    var href = a.getAttribute("href") || "";
    var dp = href.match(/\/dp\/([A-Z0-9]{10})/);
    var card = a.closest(".verdict, .product");
    return {
      asin: a.getAttribute("data-asin") || (dp ? dp[1] : ""),
      product_title: a.getAttribute("data-product-title") || (card ? cardName(card) : ""),
      position: a.getAttribute("data-position") || "",
      page_path: window.location.pathname,
    };
  }

  // outbound_affiliate_click: every click on an amazon.com link.
  // product_card_click: the same click when the link sits in a pick or a card.
  document.addEventListener(
    "click",
    function (event) {
      var t = event.target;
      var a = t && t.closest ? t.closest('a[href*="amazon.com/"]') : null;
      if (!a) return;
      track("outbound_affiliate_click", amazonParams(a));
      if (a.closest(".verdict, .product") || a.classList.contains("cta")) {
        track("product_card_click", amazonParams(a));
      }
    },
    true
  );

  // product_card_view: one event per card when half of it is on screen.
  // Guide top picks are a.cta buttons outside the pick cards, so they count too.
  var cards = Array.prototype.filter.call(
    document.querySelectorAll(".verdict, .product, a.cta"),
    function (el) {
      return !(el.matches("a.cta") && el.closest(".verdict, .product"));
    }
  );
  if (cards.length && "IntersectionObserver" in window) {
    var seenCards = [];
    var cardObserver = new IntersectionObserver(
      function (entries) {
        Array.prototype.forEach.call(entries, function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          if (seenCards.indexOf(el) !== -1) return;
          seenCards.push(el);
          cardObserver.unobserve(el);
          track("product_card_view", {
            product_title: cardName(el),
            page_path: window.location.pathname,
          });
        });
      },
      { threshold: 0.5 }
    );
    Array.prototype.forEach.call(cards, function (el) {
      cardObserver.observe(el);
    });
  }

  // comparison_open: the openable comparison tables on the buying guides.
  Array.prototype.forEach.call(document.querySelectorAll("details.cmp"), function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      track("comparison_open", {
        table_name: d.getAttribute("data-table-name") || "",
        page_path: window.location.pathname,
      });
    });
  });

  // scroll_90: once, when the reader passes 90% of the page.
  var deepRead = false;
  window.addEventListener(
    "scroll",
    function () {
      if (deepRead) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.9) {
        deepRead = true;
        track("scroll_90", { page_path: window.location.pathname });
      }
    },
    { passive: true }
  );

  function setMessage(form, state, html) {
    var box = form.querySelector(".form-msg");
    if (!box) return;
    box.setAttribute("data-state", state);
    box.innerHTML = html;
  }

  function clearMessage(form) {
    var box = form.querySelector(".form-msg");
    if (!box) return;
    box.removeAttribute("data-state");
    box.textContent = "";
  }

  function track(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  }

  // Build the body Brevo expects: one real field, two hidden ones.
  function sendSignup(email) {
    var body = new URLSearchParams();
    body.set("EMAIL", email);
    body.set("email_address_check", "");
    body.set("locale", "en");

    return fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
  }

  var forms = document.querySelectorAll("form[data-signup]");
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearMessage(form);

      var input = form.querySelector('input[type="email"]');
      var button = form.querySelector('button[type="submit"]');
      var email = input ? input.value.trim() : "";

      if (!email || email.indexOf("@") < 1 || email.indexOf(".") < 0) {
        setMessage(form, "error", "That email does not look right. Check it and try again.");
        if (input) input.focus();
        return;
      }

      if (!endpoint) {
        setMessage(
          form,
          "error",
          "The email list is not connected yet, so this form cannot send your address. " +
            "The owner must paste a form endpoint into <code>site-config.js</code> " +
            "(the <code>FORM_ENDPOINT</code> line). " +
            'No email was sent. You can still <a href="gear-check.html">open the checklist here</a>.'
        );
        return;
      }

      var source = form.getAttribute("data-source") || "site";

      if (button) {
        button.disabled = true;
        button.setAttribute("data-label", button.textContent);
        button.textContent = "Sending...";
      }

      sendSignup(email)
        .then(function () {
          // The reply cannot be read, so a request that left the browser counts as sent.
          form.reset();
          setMessage(
            form,
            "ok",
            "You are in. The checklist is on its way to your inbox. " +
              'If you want it now, <a href="gear-check.html">open it here</a>.'
          );
          track("signup", { source: source });
        })
        .catch(function () {
          setMessage(
            form,
            "error",
            "The signup service did not answer. Try again in a minute, or " +
              '<a href="gear-check.html">read the checklist here</a> now.'
          );
        })
        .then(function () {
          if (button) {
            button.disabled = false;
            button.textContent = button.getAttribute("data-label") || "Send me the checklist";
          }
        });
    });
  });

  // GA4: only when an ID is set in site-config.js.
  if (/^G-[A-Z0-9]{4,}$/.test(gaId)) {
    var tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
    document.head.appendChild(tag);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId);
  }
})();
