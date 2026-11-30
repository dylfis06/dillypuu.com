---
title: Minecraft server
description: A Java Edition server for friends, run through Pelican Panel.
order: 12
---

## What it is

A Minecraft Java Edition server for me and my friends, at `mc.dillypuu.com`. The [status panel](/#status) on the home page shows whether it's up and how many people are on.

## How it's run

[Pelican Panel](https://pelican.dev) is an open-source game-server manager. It runs in CT 108 with Docker Compose. The panel starts each game server in its own Docker container from a prebuilt image, so this one runs on a Java 21 image. Through the panel I can start and stop the server, change its settings, read the console and manage files without SSHing in.

The panel itself is private and only reachable from the LAN or over [WireGuard](/docs/services/wireguard/).

## How players connect

Minecraft traffic isn't HTTP, so it can't use the Cloudflare Tunnel. Instead:

1. Dynamic DNS keeps `mc.dillypuu.com` pointed at my home IP.
2. The router forwards the game port straight to the server's container.

Details in [Cloudflare Tunnel + Caddy](/docs/tunnel-and-caddy/).
