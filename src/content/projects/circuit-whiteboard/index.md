---
title: Circuit Whiteboard — Circuits with your AI Agent
description: Shared, real-time whiteboard for microcontroller circuits that you and your AI agent edit together over MCP.
repo_url: https://github.com/GenarLoya/circuit-whiteboard
date: 2026-12-05
tags:
  - electronics
  - mcp
  - real-time
  - esp32
  - ai-agents
technologies:
  - Go
  - htmx
  - Server-Sent Events
  - SQLite
  - Model Context Protocol
  - rough.js
  - Docker
cover: ./images/cover.png
gallery:
  - ./images/screenshot-0.png
  - ./images/screenshot-1.png
  - ./images/screenshot-2.png
---

A shared, real-time whiteboard for microcontroller circuits that **you and your AI agent edit together**, drawn in a hand-sketched style. It ships as a single Go binary with SQLite storage.

## Two ways to work

- **You draw, the agent codes.** Place an ESP32, sensors and LEDs in the browser, wire them, then hand the whiteboard link to your agent. Over MCP it reads the netlist, so it knows which GPIO goes to which part and writes firmware with the right pins.
- **The agent models, you wire.** Ask your agent to design a circuit. It appears live in your browser with a step-by-step wiring guide.

## Features

- **Live collaboration** — edits from people and agents appear for everyone at once, with presence in the top bar.
- **Netlist** — every connected microcontroller pin and what it reaches, including through series resistors.
- **Wiring guide** — breadboard steps in order: ground, then power, then signals.
- **Electrical checks** — shorts, 5 V driving 3.3 V pins and missing connections.
- **Component library** — built-in boards, sensors, displays and actuators, plus custom parts from a form, a JSON import, the REST API or the agent itself.
- **Light and dark themes** — wire colors adjust on screen so they stay visible on either background.

## Stack

| Layer     | Choice                                        |
|-----------|-----------------------------------------------|
| Server    | Go, compiled to one binary                    |
| UI        | htmx, a JavaScript canvas and rough.js        |
| Real time | Server-Sent Events                            |
| Agents    | MCP server over HTTP, with a stdio mode       |
| Storage   | SQLite, with goose migrations                 |

## How it works

Every edit goes through a **single write path** that validates it and assigns a revision, whether it comes from the browser, the REST API or an agent. Agents can also send an **atomic batch**: a whole circuit lands as one revision, or not at all.
