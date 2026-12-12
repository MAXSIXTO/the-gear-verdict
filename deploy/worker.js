// The Gear Verdict is a static site: html, styles, robots.txt and sitemap.xml.
// There is no server code here. The worker only hands the request to the
// uploaded assets, which are the files in site/.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
