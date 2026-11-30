---
title: Homelab overview
description: The Proxmox host, what runs in each container, and the rules I follow.
order: 2
---

## The hardware

One machine running **Proxmox VE 9.2**: 12 CPU threads and 32 GB of RAM. It hosts everything on this site. Several projects started life on a Raspberry Pi 4B and moved here once they outgrew it.

## What runs where

Almost everything is an LXC container. Containers share the host's kernel, so they boot in seconds and cost far less memory than full VMs.

| CT | Name | Job |
| --- | --- | --- |
| 102 | wireguard | [WireGuard VPN](/docs/services/wireguard/) for getting into the lab from outside |
| 104 | dillyWeb | This website, the Cloudflare Tunnel, the Caddy reverse proxy and dynamic DNS |
| 105 | DockerUtil | Shared Docker host: Uptime Kuma, a Homepage dashboard and Portainer |
| 108 | pelican-panel | [Pelican Panel and the Minecraft server](/docs/services/minecraft/) |
| 109 | piProjects | The [DillySync](/docs/services/dillysync/) server and other ex-Raspberry Pi projects |
| 110 | hexfrontier | [Hex Frontier](/docs/services/hex-frontier/): web client, game server and PostgreSQL |
| others | | Personal media, photo and file services for my household (kept off this site) |

There's also an Ubuntu VM for coursework, which I reach over SSH through Cloudflare Access instead of opening port 22.

## House rules

- **One project per container.** A bad deploy or a full disk only takes down one thing. A container is also an easy unit to snapshot before an upgrade.
- **Docker Compose inside the container.** Each project keeps its `compose.yml` under `/opt/<project>`, so rebuilding is always `docker compose up -d --build`.
- **Secrets stay out of Git.** API tokens live in `.env` files or Docker secrets on the server, never in a repository.
- **Static LAN addresses.** Every container has a fixed address, so the reverse proxy and port forwards never drift.
- **Admin panels are private.** Proxmox, Portainer, Pelican and Uptime Kuma are only reachable from the LAN or over WireGuard.

## Monitoring

Uptime Kuma (CT 105) watches the internal services. The status panel on the [home page](/#status) is separate: it runs in the visitor's browser, so it shows what's reachable from the outside.

## How the internet gets in

Covered in [Cloudflare Tunnel + Caddy](/docs/tunnel-and-caddy/).
