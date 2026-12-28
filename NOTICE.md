# Notices

This repository redistributes **impeccable 4.13.1** by Paul Bakaus (https://github.com/pbakaus/impeccable, npm package `impeccable`), licensed under the Apache License 2.0. See `LICENSE`.

## Changes from upstream

- `skills/impeccable/SKILL.md`: a section titled "Additions (not upstream)" is appended at the end. Its text is the same as `patch.md`.
- `patch.md`, `README.md`, `README.zh-CN.md`, `NOTICE.md`, `install.js`, `package.json`: new files.
- `agents/`: the 5 agent files the upstream installer writes to `~/.claude/agents/`, copied unchanged.
- `skills/impeccable/scripts/inspect-type.mjs` and `tests/type-layout.mjs` provide local browser checks for the additional typography and layout rules.
- No other upstream file is changed.

## Upstream third-party notices

This project includes content derived from third-party work, used under the terms of its original license.

## Platform Design Skills

The `skill/reference/ios.md` and `skill/reference/android.md` platform reference files are distilled from ehmo's `platform-design-skills` (Apple Human Interface Guidelines and Material Design 3 rules), rewritten in Impeccable's voice.

**Original work:** https://github.com/ehmo/platform-design-skills
**Original license:** MIT
**Author:** ehmo
