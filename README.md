# Infinity Unisex Salon

Production-ready static website for **Infinity Unisex Salon**, Wagholi, Pune.

## Project Structure

```
Infinity-Unisex-Salon/
├── index.html          # Main landing page
├── style.css           # All styles
├── script.js           # All client-side logic
├── assets/             # Images and media
├── chatbot/            # Chatbot module (stub + data)
├── docs/               # Legal pages
├── robots.txt
├── sitemap.xml
└── README.md
```

## Local Development

Open the project folder in VS Code and use **Live Server** on `index.html`, or serve the folder with any static file server:

```bash
npx serve .
```

## Deployment

Compatible with **GitHub Pages** and **Cloudflare Pages**. Set the publish directory to the project root (`Infinity-Unisex-Salon/`).

## Notes

- All asset paths are relative.
- Replace placeholder images in `assets/` with final client photography when available.
- Chatbot UI button is present; full chatbot integration can be wired via `chatbot/chatbot.js`.
