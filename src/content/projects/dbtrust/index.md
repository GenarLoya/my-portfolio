---
title: dbtrust — Database Connections without Secrets
description: Rust CLI for named database connections you can commit without secrets, with read-only querying.
date: 2026-12-23
tags:
  - cli
  - databases
  - security
  - sql
  - developer-tools
technologies:
  - Rust
  - PostgreSQL
  - MySQL
  - SQL Server
  - Oracle
  - SQLite
  - libSQL
cover: ./images/cover.png
---

A CLI for **named database connections** declared in a `dbtrust.yaml` that is safe to commit. Think of a `package.json` for connections: the file says **which environment variable** feeds each field, never its value.

```yaml
version: 1
connections:
  prod-pg:
    type: postgres
    env_file: .env.prod
    host: { env: PG_HOST }
    port: { value: 5432 }
    database: { env: PG_DB }
    user: { env: PG_USER }
    password: { env: PG_PASSWORD }
```

## Commands

| Command          | What it does                                                    |
|------------------|-----------------------------------------------------------------|
| `dbtrust init`   | Creates the file with an interactive wizard                     |
| `dbtrust update` | Edits, renames, removes or adds connections                     |
| `dbtrust query`  | Runs one read-only query and prints it as TOON or JSON          |

## Secrets stay out

- The wizard shows only the **names** of the variables, never their values.
- Passwords, URLs and tokens **only accept a variable**. A literal value makes the file fail to load, and the error doesn't repeat it.
- Connection URLs and driver errors are printed with passwords and tokens **masked**.

## Read-only in two layers

What can't be verified is rejected:

1. **Parser, before connecting.** The query is parsed with the engine's own dialect, and only a single `SELECT` or `WITH` statement is accepted.
2. **Engine session.** PostgreSQL, MySQL and Oracle use a read-only transaction, and SQLite opens the file as read-only. Everything ends in a rollback.

SQL Server has no read-only session, so dbtrust checks the login's database permissions first and **refuses to run if it can write**, unless you allow it explicitly. libSQL relies on the parser and the rollback.
