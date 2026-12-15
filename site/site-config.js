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
};
