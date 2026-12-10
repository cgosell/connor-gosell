// Local Netlify build plugin: after a successful PRODUCTION deploy, submit every URL
// in the sitemap to IndexNow (shared by Bing, Yandex, Seznam, Naver and others).
// The key is public by design: it is served at /<key>.txt to prove site ownership.
const fs = require('node:fs');
const path = require('node:path');

const HOST = 'connorgosell.com';
const KEY = '3ddd0bd05cda99f34b0a6c20ffdcf323';

module.exports = {
  async onSuccess({ constants, utils }) {
    if (process.env.CONTEXT !== 'production') {
      console.log(`IndexNow: skipped (context: ${process.env.CONTEXT || 'local'})`);
      return;
    }
    try {
      const dir = constants.PUBLISH_DIR;
      const sitemaps = fs.readdirSync(dir).filter((f) => /^sitemap-\d+\.xml$/.test(f));
      const urls = sitemaps.flatMap((f) =>
        [...fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
      );
      if (!urls.length) return console.log('IndexNow: no URLs found');
      const res = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: HOST,
          key: KEY,
          keyLocation: `https://${HOST}/${KEY}.txt`,
          urlList: urls.slice(0, 10000),
        }),
      });
      console.log(`IndexNow: submitted ${urls.length} URLs, status ${res.status}`);
    } catch (err) {
      // Never fail a deploy over indexing.
      utils.status.show({ title: 'IndexNow', summary: `Submission failed: ${err.message}` });
      console.log('IndexNow error:', err.message);
    }
  },
};
