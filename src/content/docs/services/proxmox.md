---
title: Proxmox VE
description: The hypervisor under everything, and why I mostly use containers instead of VMs.
order: 13
---

## What it is

[Proxmox VE](https://www.proxmox.com/en/proxmox-virtual-environment) is an open-source virtualization platform built on Debian. It runs both full virtual machines (KVM) and lightweight Linux containers (LXC), with a web UI for both. Mine is version 9.2 on a 12-thread machine with 32 GB of RAM.

## Containers first

Most of my workloads are LXC containers rather than VMs:

- They share the host kernel, so they start in seconds and use a fraction of the memory.
- With nesting enabled they can run Docker, so each project gets a container with its own Compose stack inside.
- One project per container means a snapshot or restore affects only that project.

I use a full VM when I need a separate kernel or a normal desktop-style OS, like the Ubuntu machine I use for coursework.

The full list of containers is in the [homelab overview](/docs/homelab/).

## Access

The Proxmox web UI isn't exposed to the internet. I reach it on the LAN, or remotely through [WireGuard](/docs/services/wireguard/).
