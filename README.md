# Eyad Mobarak – Portfolio Website

Static site: HTML, CSS and vanilla JavaScript. No build step, no dependencies, no tracking.

## Files
- index.html – page content, SEO and social meta tags
- styles.css – all styling
- script.js – navigation, timeline, counters, cursor, contact form
- favicon.svg / favicon.ico / apple-touch-icon.png / icon-192.png / icon-512.png – EM monogram icons
- og-image.png – social sharing preview (1200x630)
- site.webmanifest, robots.txt

## Deploy
Upload the whole folder to any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages, or regular web hosting) and point your custom domain at it using the host's domain settings. Serve over HTTPS.

## After you have a domain
1. In index.html add inside <head>: <link rel="canonical" href="https://YOUR-DOMAIN/">
2. Change og:image to the full URL: https://YOUR-DOMAIN/og-image.png (some social platforms need an absolute URL).
3. Optional: add a sitemap.xml and a "Sitemap:" line in robots.txt.

## Notes
- The contact form opens the visitor's email app addressed to eyadtamer2003@yahoo.com. For in-page sending without an email app, connect a form service such as Formspree or Netlify Forms.
- Typeface: Manrope, loaded from Google Fonts. To self-host, download the font files and replace the <link> with @font-face rules.
- To add a CV download or LinkedIn button, add the file or URL and a link in the Contact section.
