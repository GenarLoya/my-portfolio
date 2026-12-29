---
title: Claude UI — Native Desktop GUI for Claude Code
description: Personal native desktop GUI for Claude Code, built with Rust and GPUI over the Agent Client Protocol.
repo_url: https://github.com/GenarLoya/claude-ui-acp
date: 2026-12-20
tags:
  - desktop
  - ai-agents
  - acp
  - developer-tools
  - gui
technologies:
  - Rust
  - GPUI
  - Agent Client Protocol
  - Tree-sitter
  - Git
cover: ./images/cover.png
---

A personal, native desktop GUI for **Claude Code**, built with Rust and [GPUI](https://gpui.rs/). It starts Claude Code sessions through its **Agent Client Protocol (ACP)** adapter and puts chats, files and Git in one window.

## Features

- **Agent chats** — streamed Markdown, collapsed thinking blocks, tool calls with file diffs, plans and inline permission prompts.
- **Session management** — resume, rename, fork and delete sessions, grouped by project.
- **Bots** — agents with their own folder, role prompt and model, each with a primary chat.
- **Subagents** — create and edit definitions, and follow running subagents as nested blocks in the chat.
- **Files** — a live project tree, a fuzzy finder and an editor with syntax highlighting.
- **Git panel** — stage, unstage, discard, view diffs and commit.
- **Notifications** — a desktop alert when a session needs you, finishes or fails.
- **Usage limits** — each limit window in the status bar, with the time until it resets.

## Architecture

| Crate    | Responsibility                                                     |
|----------|--------------------------------------------------------------------|
| `domain` | App rules and state, with fast tests that don't need the interface |
| `app`    | The GPUI interface and the adapters for ACP, files, Git and notifications |

The interface and adapter tests run **without opening windows or using quota**. ACP messages saved as fixtures stand in for a real agent.
