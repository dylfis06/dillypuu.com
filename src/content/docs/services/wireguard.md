---
title: WireGuard
description: A small VPN container that lets me reach private admin panels from anywhere.
order: 14
---

## What it is

[WireGuard](https://www.wireguard.com) is a modern, minimal VPN. It runs in its own tiny container (CT 102: one CPU core and 512 MB of RAM, which is plenty).

## Why

Several things in the lab should never face the internet: the Proxmox UI, Portainer, Pelican Panel, Uptime Kuma. WireGuard lets my laptop and phone join the home network from anywhere. The admin panels stay private and I can still manage everything remotely.

## Why WireGuard

- Small and fast: a single UDP port, and it stays silent to anyone without a valid key
- Key-based: each device gets its own key pair, so revoking one device doesn't affect the others
- Runs well on almost nothing, which is why its container is the smallest in the lab
