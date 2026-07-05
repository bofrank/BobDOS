// Example Express endpoint: GET /api/scrape?url=<url>
// Run this on your server, not in the browser.
// Dependencies: express, axios, cheerio, sanitize-html
const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const sanitizeHtml = require('sanitize-html');
const { URL } = require('url');

const app = express();
const PORT = process.env.PORT || 3000;

// Basic allowlist — avoid open proxying. Adjust as needed.
function isAllowedUrl(raw) {
  try {
    const u = new URL(raw);
    if (!['http:', 'https:'].includes(u.protocol)) return false;
    // Optionally restrict TLDs or hostnames here.
    return true;
  } catch (e) {
    return false;
  }
}

app.get('/api/scrape', async (req, res) => {
  const { url } = req.query;
  if (!url || !isAllowedUrl(url)) return res.status(400).json({ error: 'Invalid or missing url' });

  try {
    const resp = await axios.get(url, {
      timeout: 8000,
      headers: { 'User-Agent': 'ArtIntelligenceScraper/1.0 (+https://your-site.example/)' }
    });

    const $ = cheerio.load(resp.data);
    const title = $('title').first().text() || '';
    const paragraphs = $('p').slice(0, 5).map((i, el) => $(el).text()).get();
    const firstImg = $('img').first().attr('src') || '';

    // Build a safe HTML snippet and sanitize it
    let snippet = '<h2>' + sanitizeHtml(title) + '</h2>';
    for (const p of paragraphs) snippet += '<p>' + sanitizeHtml(p) + '</p>';
    if (firstImg) {
      const base = new URL(url);
      const imgUrl = new URL(firstImg, base).toString();
      snippet += '<p><img src="' + sanitizeHtml(imgUrl) + '" alt="" style="max-width:100%;height:auto;"></p>';
    }

    const safe = sanitizeHtml(snippet, {
      allowedTags: ['h2', 'p', 'img'],
      allowedAttributes: { img: ['src', 'alt', 'style'] }
    });

    res.json({ title, html: safe, source: url });
  } catch (err) {
    console.error('scrape error', err && err.message);
    res.status(500).json({ error: 'Failed to fetch the URL' });
  }
});

app.listen(PORT, () => console.log(`Scraper listening on ${PORT}`));
