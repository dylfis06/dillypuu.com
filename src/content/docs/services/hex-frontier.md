---
title: Hex Frontier
description: A hex-board strategy game with one Swift rules engine shared by an iPhone app and a multiplayer server.
order: 10
---

[Play it at hex.dillypuu.com](https://hex.dillypuu.com) or read the [source on GitHub](https://github.com/dylfis06/Catan-IOS-Game).

## What it is

A settlement-building strategy game on a hex board: collect resources, trade and build (think Catan). It began as a native, offline iPhone and iPad game with AI opponents. It's growing a browser version so friends can play together without installing anything.

## How it's built

- **Rules engine:** a platform-independent Swift package. It holds the board geometry, rules, AI and save format, with no UI code.
- **iOS app:** SwiftUI and SpriteKit on top of the engine. Fully offline, no account or server needed.
- **Multiplayer server:** Swift on [Vapor](https://vapor.codes). It's authoritative, so the server runs the real rules and clients can't cheat. It reuses the same engine and AI as the app.
- **Browser client:** React and PixiJS.
- **Storage:** PostgreSQL 16 keeps browser games, so a match survives a server restart.

Sharing one engine means a rule only gets written once, and the iPhone and the browser can't disagree about it.

## How it's deployed

CT 110 runs three containers with Docker Compose: nginx serving the web client, the Vapor server (bound to localhost and reached only through nginx), and Postgres. `hex.dillypuu.com` is a hostname on the [Cloudflare Tunnel](/docs/tunnel-and-caddy/). Database dumps are taken before upgrades.

## Testing

- 78 Swift tests on the engine and server, plus web unit tests
- Browser tests that play eight multiplayer scenarios, a full match through to victory, and recovery after a server restart mid-game
- A simulator that plays 1,000 AI-vs-AI games and fails if any game stalls or attempts an illegal move. It's the best bug-finder I have.

## Status

Playable and in active development. The browser version is the newest part and still being hardened.
