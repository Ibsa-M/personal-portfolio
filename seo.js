(function updatePageMetadata() {
  const siteRoot = window.PORTFOLIO_SITE_URL.replace(/\/+$/, "") + "/";
  let pagePath = window.location.pathname;

  if (pagePath.endsWith("/index.html")) pagePath = pagePath.slice(0, -10);
  else pagePath = pagePath.replace(/\.html$/, "");
  if (!pagePath) pagePath = "/";
  if (pagePath !== "/" && pagePath.endsWith("/")) pagePath = pagePath.slice(0, -1);

  const canonicalUrl = new URL(pagePath, siteRoot).href;
  document.querySelector('link[rel="canonical"]').href = canonicalUrl;

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = canonicalUrl;

  const imageMeta = document.querySelector('meta[property="og:image"]');
  if (imageMeta) {
    const stylesheetHref = document.querySelector('link[rel="stylesheet"]').getAttribute("href");
    const stylesheetPath = new URL(stylesheetHref, window.location.href).pathname;
    const appBasePath = stylesheetPath.replace(/style\.css$/, "");
    imageMeta.content = new URL(appBasePath + "files/My_Photo.webp", siteRoot).href;
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.content = imageMeta.content;
  }

  const schema = document.querySelector('script[type="application/ld+json"]');
  if (schema) {
    const data = JSON.parse(schema.textContent);
    data.url = canonicalUrl;
    schema.textContent = JSON.stringify(data);
  }
})();
