---
title: DillySync
description: My own folder sync between computers, with a Windows tray app and a small Docker server.
order: 11
---

[Portal at sync.dillypuu.com](https://sync.dillypuu.com)

## What it is

DillySync keeps a folder in sync across multiple computers, using a small Docker service on my server as the hub. I wanted Dropbox-style sync where the files live on hardware I own.

- Each account has its own folders on the server, and the portal shows an overview of them.
- On any computer you can sync a server folder into **any local folder you pick**, or create a brand-new one.
- An owner can share a top-level folder with other accounts, and it's editable from every device it's mapped to.

## How syncing works

1. The Windows tray app watches each synced folder.
2. Once a folder has gone **quiet for a short time** with no new changes, the app syncs it. That way a file that's still being written doesn't get uploaded halfway.
3. Files move in verified 4 MiB chunks, so a big file that changes a little doesn't re-upload in full.
4. If two computers changed the same file, **the most recent change wins**. The other version isn't thrown away: it's kept in server history and in a local `.dillysync-backups` folder.

## How it's built

- **Client:** a .NET WinForms tray app with a per-user installer and auto-updater
- **Server:** a Python service that checks folder membership on every file, chunk and history request, plus the web portal
- **Build:** one multi-stage Dockerfile compiles the Windows client and installer, writes a checksum manifest for the release, and packages the server. The server then hosts the installer the auto-updater downloads.

## How it's deployed

Docker Compose in CT 109 (piProjects). `sync.dillypuu.com` is routed through the [Cloudflare Tunnel](/docs/tunnel-and-caddy/). The data volume is backed up before every upgrade, and the server migrates older data automatically on startup.

## Testing

An integration suite drives the real sync engine through account setup, permissions, folder sharing and revoking access, migration from older versions, backups and release checksums.

## Status

Version 1.3, in daily use on my own machines.
