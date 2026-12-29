// Site-wide values. Landing page content lives in studio.js.
module.exports = {
  // GitHub Pages supplies its origin at build time.
  url: (process.env.SITE_URL || "https://reshaped.studio").replace(/^http:/, "https:"),
};
