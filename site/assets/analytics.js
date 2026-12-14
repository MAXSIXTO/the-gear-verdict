/* The Gear Verdict — Google Analytics 4.
   Loaded from the <head> of every page. The measurement ID below is the only
   place it appears: change it here and every page follows. */
(function () {
  "use strict";

  var GA4_ID = "G-NWVEETW3GG";
  var AFFILIATE_TAG = "maxmoneysix-20";
  var STORE_HOSTS = /(^|\.)(amazon\.[a-z.]{2,}|amzn\.to|a\.co|walmart\.com|target\.com|bestbuy\.com|homedepot\.com|lowes\.com|costco\.com|bhphotovideo\.com|ebay\.com)$/i;

  if (!GA4_ID) {
    return;
  }

  /* Standard gtag.js boot: dataLayer first, then the async loader. */
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA4_ID, { send_page_view: true });

  var loader = document.createElement("script");
  loader.async = true;
  loader.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
  document.head.appendChild(loader);

  function track(name, params) {
    try {
      window.gtag("event", name, params || {});
    } catch (err) {}
  }
  function text(value, max) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim().slice(0, max || 120);
  }
  function path() {
    return String(window.location.pathname || "/");
  }
  function closest(node, selector) {
    var walk = node;
    while (walk && walk.nodeType === 1) {
      if (walk.matches && walk.matches(selector)) {
        return walk;
      }
      walk = walk.parentNode;
    }
    return null;
  }
  function cardOf(node) {
    return closest(node, "figure.pcard") || closest(node, ".pcard") || closest(node, ".verdict");
  }
  function cardTitle(card) {
    if (!card) {
      return "";
    }
    var head = card.querySelector(".pcard-title, .verdict-name, .pcard-art-title");
    return text(head ? head.textContent : "", 120);
  }
  function listName(card) {
    if (!card) {
      return "";
    }
    var named = card.getAttribute("data-list-name");
    if (named) {
      return text(named, 80);
    }
    var section = card.closest ? card.closest("section") : null;
    var head = section ? section.querySelector("h2, h1") : null;
    return text(head ? head.textContent : document.title, 80);
  }
  function hostOf(href) {
    try {
      return new URL(href, window.location.href).hostname.replace(/^www\./i, "").toLowerCase();
    } catch (err) {
      return "";
    }
  }
  function tagOf(href) {
    var found = /[?&]tag=([^&#]*)/.exec(String(href || ""));
    return found ? decodeURIComponent(found[1]) : "";
  }

  /* 1. page_view is sent by gtag("config"), and reports the full path. */

  /* 2. Outbound store click. Nothing is prevented: the click goes straight on. */
  document.addEventListener("click", function (ev) {
    try {
      var link = closest(ev.target, "a[href]");
      if (!link) {
        return;
      }
      var href = String(link.href || "");
      if (!/^https?:/i.test(href)) {
        return;
      }
      var domain = hostOf(href);
      if (!domain || !STORE_HOSTS.test(domain)) {
        return;
      }
      var card = cardOf(link);
      var placement = "in-article";
      if (closest(link, ".verdict")) {
        placement = "verdict row";
      } else if (closest(link, "figure.pcard, .pcard")) {
        placement = "card";
      } else if (closest(link, "header")) {
        placement = "header";
      } else if (closest(link, "footer")) {
        placement = "footer";
      }
      track("outbound_affiliate_click", {
        link_url: text(href, 400),
        link_domain: domain,
        product_name: text(link.getAttribute("data-product-title") || cardTitle(card), 120),
        placement: placement,
        affiliate_tag: tagOf(href) || AFFILIATE_TAG
      });
    } catch (err) {}
  }, true);

  /* 3. Product card clicks and views. */
  document.addEventListener("click", function (ev) {
    try {
      var card = cardOf(ev.target);
      if (!card) {
        return;
      }
      track("product_card_click", {
        product_name: cardTitle(card),
        list_name: listName(card)
      });
    } catch (err) {}
  }, true);

  function watchCards() {
    var cards = document.querySelectorAll("figure.pcard, article.verdict");
    if (!cards.length) {
      return;
    }
    if (!("IntersectionObserver" in window)) {
      return;
    }
    var seen = [];
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (!entry.isIntersecting || seen.indexOf(entry.target) > -1) {
          continue;
        }
        seen.push(entry.target);
        observer.unobserve(entry.target);
        track("product_card_view", {
          product_name: cardTitle(entry.target),
          list_name: listName(entry.target)
        });
      }
    }, { threshold: 0.5 });
    for (var i = 0; i < cards.length; i++) {
      observer.observe(cards[i]);
    }
  }

  /* 4. Video play: an embedded <video>, or a click on a video iframe. */
  function videoTitle(node) {
    var owner = closest(node, "figure, section, article") || document.body;
    var named = owner ? owner.getAttribute("data-video-title") : "";
    if (named) {
      return text(named, 120);
    }
    var card = cardOf(node);
    return cardTitle(card) || text(document.title, 120);
  }
  document.addEventListener("play", function (ev) {
    try {
      var node = ev.target;
      if (!node || String(node.tagName).toLowerCase() !== "video" || node.getAttribute("data-ga-video") === "1") {
        return;
      }
      node.setAttribute("data-ga-video", "1");
      track("video_play", { video_title: videoTitle(node) });
    } catch (err) {}
  }, true);
  document.addEventListener("click", function (ev) {
    try {
      var frame = closest(ev.target, "iframe[src]");
      if (!frame || !/youtube|youtu\.be|vimeo|wistia/i.test(String(frame.src || ""))) {
        return;
      }
      track("video_play", { video_title: videoTitle(frame) });
    } catch (err) {}
  }, true);

  /* 5. Site search: a search form, if the page ever carries one. */
  document.addEventListener("submit", function (ev) {
    try {
      var form = ev.target;
      if (!form || String(form.tagName).toLowerCase() !== "form") {
        return;
      }
      var input = form.querySelector('input[type="search"], input[name="q"], input[name="s"], input[name="search"]');
      var isSearch = input || form.getAttribute("role") === "search";
      if (!isSearch) {
        return;
      }
      var field = input || form.querySelector("input");
      track("site_search", { search_term: text(field ? field.value : "", 120) });
    } catch (err) {}
  }, true);

  /* 6. scroll_90: once per page, at 90% of the page. */
  var seen90 = false;
  function depthPercent() {
    var doc = document.documentElement;
    var height = Math.max(doc.scrollHeight, (document.body && document.body.scrollHeight) || 0);
    var view = window.innerHeight || doc.clientHeight || 0;
    if (!height || height <= view) {
      return 100;
    }
    var seen = (window.pageYOffset || doc.scrollTop || 0) + view;
    return Math.min(100, Math.round((seen * 100) / height));
  }
  function checkDepth() {
    if (seen90) {
      return;
    }
    if (depthPercent() >= 90) {
      seen90 = true;
      track("scroll_90", { page_path: path() });
    }
  }

  /* 7. comparison_open: a comparison table or verdict row that expands. */
  document.addEventListener("toggle", function (ev) {
    try {
      var node = ev.target;
      if (!node || String(node.tagName).toLowerCase() !== "details" || !node.open) {
        return;
      }
      var named = node.getAttribute("data-table-name");
      var summary = node.querySelector("summary");
      track("comparison_open", {
        table_name: text(named || (summary && summary.textContent) || document.title, 80)
      });
    } catch (err) {}
  }, true);

  function boot() {
    watchCards();
    checkDepth();
    window.addEventListener("scroll", checkDepth, { passive: true });
    window.addEventListener("resize", checkDepth, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
