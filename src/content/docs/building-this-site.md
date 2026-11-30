---
title: How this site is built
description: Every tool, file and command behind dillypuu.com.
order: 1
---

## The short version

A static [Astro](https://astro.build) site, built into an nginx Docker image, running in a Debian container on my Proxmox server, reached through a Cloudflare Tunnel. No database, no CMS and no JavaScript framework. The only scripts on the page are the live status checker and the line that prints the bad path on the 404 page.

## Stack

| Layer | What I used |
| --- | --- |
| Framework | Astro 7, static output |
| Content | Markdown files in an Astro content collection (this page is one) |
| Styling | One hand-written CSS file plus small per-page styles. System fonts, no CSS framework |
| Client scripts | Live status checker (about 25 lines) and the 404 path echo |
| Build check | `scripts/check-links.mjs` fails the build if any internal link is dead |
| Web server | nginx (Alpine image) with a short custom config |
| Container | Multi-stage Docker build |
| Host | Debian 13 LXC container (CT 104) on Proxmox VE 9 |
| Edge | Cloudflare Tunnel (`cloudflared`), plus Cloudflare Web Analytics |
| Source | [github.com/dylfis06/dillypuu.com](https://github.com/dylfis06/dillypuu.com) |

## Where things live

```text
src/
  layouts/Base.astro      shared <head>, nav and footer
  pages/index.astro       home: projects, services, status, docs
  pages/docs/             the docs index and one route that renders every Markdown file
  pages/404.astro         the "no such file or directory" page
  content/docs/           these write-ups, in Markdown
  styles/global.css       colour tokens, type and shared components
scripts/check-links.mjs   dead-link check that runs after every build
nginx.conf                how nginx serves the built files
Dockerfile                build stage + serve stage
```

Projects and services on the home page are plain arrays at the top of `index.astro`. Adding one is a three-line edit, so a data layer would be overkill.

## Design choices

- **Terminal look.** Most of my time on these projects is spent in a shell, so the headings are paths (`~/projects`) and the hero is a prompt. The accent is amber phosphor rather than the usual hacker green.
- **Rows, not cards.** One column, about 72 characters wide, so it reads like a document rather than a dashboard.
- **No web fonts.** Monospace comes from whatever your OS ships (Cascadia Code, SF Mono, Consolas…). Nothing is fetched from a font CDN.
- **Every link works.** The link checker runs as part of `npm run build`, and so as part of the Docker build. A dead internal link means no deploy.
- **Accessible basics.** Visible keyboard focus, real headings, and the blinking cursor stops if you've asked your OS to reduce motion.

## The live status checker

The status panel on the home page runs in your browser when the page loads:

- For websites it loads a small real file each site serves (an icon or a stylesheet), with a 5-second timeout. Browsers only fire `load` when they get a genuine image or stylesheet back. If a container is down, Cloudflare answers with an HTML error page instead, and the check correctly reports it as down. A plain `no-cors` fetch would count that error page as "up". The latency shown is that request's round-trip time.
- Browsers can't speak the Minecraft protocol, so the game server is checked through the public [mcsrvstat.us](https://mcsrvstat.us) API, which also returns the player count.
- Proxmox and WireGuard are intentionally not reachable from the internet, so they're marked private instead of showing a fake green dot.

It tells you what *your* network can reach, which is the question a visitor actually cares about.

## Build and container

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build          # astro build && node scripts/check-links.mjs

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

The final image is just nginx and static files. Node only exists in the build stage.

`nginx.conf` does three things: serves `/docs/x/` from `docs/x/index.html`, sends unknown paths to the custom 404 page, and sets `absolute_redirect off`. Without that last line, nginx sitting behind the tunnel thinks it lives at `http://…:80` and leaks that into redirects.

## Hosting

The site runs in CT 104 as one service in a Docker Compose stack:

| Service | Job |
| --- | --- |
| `website` | This site (the image above). Only exposed on the internal Docker network |
| `cloudflared` | The Cloudflare Tunnel connector that carries visitors to `website` |
| `caddy` | Reverse proxy for the few hostnames that don't go through the tunnel |
| `cloudflare-ddns` | Keeps those hostnames' DNS records pointed at my home IP |

The website container publishes no ports on the host at all. Visitors reach it only through the tunnel. More in [Cloudflare Tunnel + Caddy](/docs/tunnel-and-caddy/).

## Deploying a change

Locally:

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # same build + link check the server runs
```

Then on CT 104:

```sh
cd /opt/dillyweb/site && git pull
cd /opt/dillyweb && docker compose up -d --build website
```

Only the `website` service gets rebuilt, so the tunnel and proxy keep running. To roll back I check out the previous commit and run the same command.

## Tools

- **Node.js 22** and **npm** for the build
- **Git** and **GitHub** for source control
- **Docker** and **Docker Compose** on the server
- **Claude Code**, Anthropic's AI coding assistant, helped with the November 2026 redesign. It surveyed the existing setup over SSH, then drafted the layout, these docs and the status and link-check scripts. I made the calls on content, design direction and what to show.

## History

- **September 2026:** first version, a single hand-written HTML page served by nginx.
- **September 2026:** rebuilt with Astro and Docker behind a Cloudflare Tunnel. Caddy and dynamic DNS joined the stack for the other services.
- **November 2026:** redesign. Terminal styling, real project and service pages, live status, these docs, and the source on GitHub.
