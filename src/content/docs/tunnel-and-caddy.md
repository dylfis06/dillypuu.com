---
title: Cloudflare Tunnel + Caddy
description: The two ways traffic reaches the lab, and why each service uses the one it does.
order: 3
---

## Two front doors

### 1. Cloudflare Tunnel: dillypuu.com, hex, sync

`cloudflared` runs in CT 104 and opens an **outbound** connection to Cloudflare. When someone visits `dillypuu.com`, Cloudflare terminates HTTPS and sends the request down that existing connection. Each public hostname on the tunnel maps to a service on my LAN.

- No inbound ports opened on my router for these sites
- My home IP isn't in their DNS records
- TLS certificates are handled by Cloudflare
- The website container doesn't even publish a port on its host

### 2. Dynamic DNS + Caddy: everything else

Some services go direct instead:

1. `favonia/cloudflare-ddns` checks my public IP every 5 minutes and updates a few **DNS-only** (not proxied) Cloudflare records.
2. The router forwards ports 80 and 443 to CT 104.
3. **Caddy** gets Let's Encrypt certificates automatically and reverse-proxies each hostname to the right container. The whole config is a few lines per site:

```caddy
service.dillypuu.com {
    reverse_proxy <container-ip>:<port>
}
```

I use this route for household media, photo and file services. Large uploads and long video streams are better kept off Cloudflare's proxy, which caps request sizes on the free plan.

The **Minecraft** server is its own case. Game traffic isn't HTTP, so it can't ride the tunnel's HTTP routing. The router forwards the game port straight to the server container, and dynamic DNS keeps `mc.dillypuu.com` pointed at home.

## Which one, when

| | Cloudflare Tunnel | DDNS + Caddy |
| --- | --- | --- |
| Inbound ports | None | 80/443 (plus the game port) |
| Home IP visible | No | Yes, in DNS |
| TLS | Cloudflare | Caddy + Let's Encrypt |
| Good for | Websites and APIs | Big uploads, streaming, non-HTTP traffic |

## Hardening notes

- The DDNS container uses a Cloudflare API token scoped to DNS edits only. It's mounted as a Docker secret, and the container runs read-only with every Linux capability dropped and `no-new-privileges` set.
- The tunnel token lives in an `.env` file on the server, never in Git.
- nginx sits behind the tunnel on plain HTTP, so its config sets `absolute_redirect off`. Otherwise a redirect would point visitors at `http://dillypuu.com:80/...`.
