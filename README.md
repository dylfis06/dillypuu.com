# dillypuu.com

Source for [dillypuu.com](https://dillypuu.com), the personal site of Dylan Fish.

A static [Astro](https://astro.build) site served by nginx in Docker, on a Proxmox LXC container, behind a Cloudflare Tunnel. The full write-up is on the site: [How this site is built](https://dillypuu.com/docs/building-this-site/).

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # static build + dead-link check
```

- Home page content (projects, services, status checks): arrays at the top of `src/pages/index.astro`
- Docs: Markdown in `src/content/docs/`
- Resume: drop a `resume.pdf` into `public/` and the button appears

Deploy (on the server): `git pull && docker compose up -d --build website`
