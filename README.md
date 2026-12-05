# dillypuu.com

Source for [dillypuu.com](https://dillypuu.com), my personal website.

A static [Astro](https://astro.build) site served by nginx in Docker, on a Proxmox LXC container, behind a Cloudflare Tunnel. The full write-up is on the site: [How this site is built](https://dillypuu.com/docs/building-this-site/).

Original design was based off Astro template found online and edited. Later used Claude Code to redesign the website.

- Home page content (projects, services, status checks): arrays at the top of `src/pages/index.astro`
- Docs: Markdown in `src/content/docs/`
