[简体中文](README.md) | [English](README_en.md)

# WhoBot AI Phone Agent Skill

Synced from [`whobot-phonecall-skill`](https://github.com/whobot-ai/skills/tree/main/skills/whobot-phonecall-skill). Skill version **2.2.5**, CLI protocol **2**.

📖 **Full documentation (Chinese): <https://www.whobot.com/skills/docs/>** — per-platform setup, usage guides, protocol reference, [llms.txt](https://www.whobot.com/skills/docs/llms.txt).

Discover agents by industry and task, view agent intros (intro video, sample recordings and transcripts, no login needed), try browser voice or real phone calls, dial the public demo number of inbound agents, let the personal agent make calls for you (e.g. restaurant booking or reminder calls) and check or top up its minutes in chat, create and tune agents, configure their voice, speaking speed and business attributes, change agent status (go live, start, rest, retrain, dismiss), upload leads, check outbound progress, export the results for a specified lead batch, and manage account access. If your host can schedule tasks where the CLI is signed in, you can opt in to a notification when an eligible lead batch finishes processing. Available operations and pricing depend on product references and system responses. Follow the skill confirmation flow for real calls and paid actions.

## Install

**One-sentence install (recommended)**: send this to your AI agent (WorkBuddy, Claude Code, Codex, OpenClaw, Cursor, etc.), then start a new conversation.

```text
Please install the WhoBot phone skill: https://github.com/whobot-com/openclaw-whobot-skill
```

**For agents installing this skill**: the repository root is the skill. Copy `SKILL.md`, `release.json` and `references/` into a `whobot-phonecall-skill/` folder under the host's skills directory (e.g. `~/.workbuddy/skills/`, `~/.claude/skills/`, `~/.agents/skills/`, `~/.openclaw/skills/`). Do not copy `docs/`, `mcp-server/` or `scripts/`. Then ask the user to start a new conversation.

Command-line install:

Requires Node.js 20+ with npm and npx; the `npx skills` installer requires Node.js 22.20+. See the [platform overview](https://www.whobot.com/skills/docs/install/) for Claude Code, Codex, OpenClaw, WorkBuddy, Cursor and more.

```bash
npx skills add whobot-com/openclaw-whobot-skill -g -y
```

Manual OpenClaw installation:

```bash
git clone https://github.com/whobot-com/openclaw-whobot-skill.git
mkdir -p ~/.openclaw/skills/whobot-phonecall-skill
cp openclaw-whobot-skill/SKILL.md openclaw-whobot-skill/release.json ~/.openclaw/skills/whobot-phonecall-skill/
cp -R openclaw-whobot-skill/references ~/.openclaw/skills/whobot-phonecall-skill/
```

Restart or reload your host. Disable an existing legacy `openclaw-whobot` installation to avoid duplicate triggers.

`openclaw-whobot.skill` is the updated ZIP package containing `whobot-phonecall-skill/`. ClawHub releases are maintained separately; this repository sync does not update ClawHub.

Follow [SKILL.md](SKILL.md) and [setup](references/setup.md) to install or check the official CLI:

```bash
npx --yes @whobot/cli@latest install
whobot status --skill 2.2.5
```

This repository stores the skill at its root. References to `skills/whobot-phonecall-skill` refer to the upstream multi-skill repository layout.

## Contents

- `SKILL.md`, `release.json`, and reference documents: the phone agent skill.
- `openclaw-whobot.skill`: packaged upstream skill files.
- `docs/`: documentation site source (GitHub Pages), which also publishes `llms.txt` and `llms-full.txt`.
- `mcp-server/`, `references/knowledge.md`, and `scripts/sync-knowledge.sh`: preserved legacy knowledge MCP integration, independent of the new CLI workflow.

## Optional legacy knowledge MCP

```bash
claude mcp add whobot-knowledge python3 /path/to/openclaw-whobot-skill/mcp-server/server.py
```

Run `./scripts/sync-knowledge.sh` to update the legacy knowledge document from `whobot-ai/whobot-ai`. This script does not sync the new phone agent skill.

[WhoBot](https://whobot.com) · [Console](https://work.whobot.com/) · [ModelScope](https://modelscope.cn/skills/WhoBot/whobot-phonecall-skill) · [Upstream](https://github.com/whobot-ai/skills)

## License

[MIT](LICENSE)
