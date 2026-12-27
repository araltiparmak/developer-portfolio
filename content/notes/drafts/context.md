---
title: Every turn sends the whole context again, so keep it small
date: 2026-12-23
tags: Claude Code, tokens
---

A long session does not only fill up. Each new message carries everything before it, so an old detour is paid for again on every turn.

## How I use it

1. Start in the repo you work on.
2. Finish the task, then `/clear`.
3. Prefer a CLI to an MCP server.
4. Keep every `CLAUDE.md` short.

> Run `/context` before and after a change. A rule that saves nothing can go.

The rest of the setup is on the [Claude Harness](/harness) page.
