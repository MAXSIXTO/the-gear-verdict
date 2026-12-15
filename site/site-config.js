/*
 * The Gear Verdict - site settings.
 * This is the only file you edit to connect the email funnel and analytics.
 * Every page reads this file.
 */
window.SITE_CONFIG = {
  /*
   * Form endpoint. This is the public POST URL of the Brevo form
   * "Gear Verdict Signup", which adds the address to the list
   * "Gear Verdict Subscribers".
   * Leave it empty ("") and the signup form shows a "not connected yet" message
   * instead of pretending to work. It must accept a POST with an "EMAIL" field.
   */
  FORM_ENDPOINT:
    "https://47d92ff7.sibforms.com/serve/MUIFAKd3QaFj50DCJsId_3b5N2huRD8N70A5LA0mLFIcxuTvA-fHRwppl0pajviqiq1yWzhgP4Fge98Q-TLWTQ3sUCWC_xMPCVxLxwvQHYM2xdI6pSKDpN8Lrg5gBuYj9j9wlRfifQWJZa4JksY0l-Dl3drAHULndPAIZFERiDwMK67FxvGoQqFGNdjtduHClvYuEiiXpgdq3hZHxA==",

  /*
   * Google Analytics 4 measurement ID. Paste the ID that starts with "G-" here,
   * for example "G-XXXXXXXXXX". Leave it empty ("") to load no analytics at all.
   */
  GA4_ID: "G-NWVEETW3GG",

  /*
   * Amazon Associates tag. Every Amazon link in the page files carries this tag.
   */
  ASSOCIATE_TAG: "maxmoneysix-20",

  /*
   * One Amazon tracking ID per page, so the Associates report shows which page
   * earned the click. Leave a page empty ("") to keep ASSOCIATE_TAG there.
   * Create the IDs first: Associates Central -> Account Settings -> Manage Your
   * Tracking IDs -> Add Tracking ID (Amazon adds the -20 suffix itself). Then
   * paste the exact string of each saved row here and deploy.
   * The key is the page slug, the part of the URL with no .html and no slash.
   */
  PAGE_TAGS: {
    "index": "",
    "headphones-under-100": "",
    "gear-check": "",
    "home-backup-generators": "",
    "home-espresso-coffee": "",
    "home-security-smart-cameras": "",
    "portable-power-solar": "",
    "robot-vacuums-smart-home": "",
    "best-generator-for-a-refrigerator": "",
    "how-much-to-spend-on-an-espresso-machine": "",
    "best-portable-power-station-for-a-refrigerator": "",
    "portable-power-station-vs-generator": "",
    "best-robot-vacuum-for-pet-hair": "",
    "about": "",
    "privacy": ""
  },
};
