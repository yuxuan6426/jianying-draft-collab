# Maintenance

The source skill is `skills/jianying-draft-collab`; `assets/runtime` is the
runtime source. Installed runtimes are deployments.

- Resolve tools from configuration and preserve existing working installations.
- Keep doctor read-only and offline; require task-specific preflight.
- Native compatibility uses isolated read/write/reopen evidence and local file fingerprints.
- Edit independent draft copies; preserve user edits, unknown fields and originals.
- Do not update, downgrade, start, stop or focus the user's editor as a workaround.
- New presentation images use host Chrome ChatGPT Create image. Label numerical test fixtures.
- Keep private experiments in `.local/`. Publish purpose-made samples and sanitized evidence.
- Never publish secrets, personal drafts, browser conversations, app binaries or Windows fonts.
- Run affected tests, package checks and regenerate managed manifests after source changes.
- Preserve third-party licenses. Deliver ordinary directories by default.

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/jianying-draft-collab/)

在 Windows 上用 Codex 做可继续编辑的剪映工程。先听一段配乐怎样给旁白让位，改三条字幕，再把视频、分轨和时间线交给下一位剪辑师。 只使用仓库公开样例。保留用户素材、草稿、工具与凭据，不启动编辑器或云服务。

- Work from the repository root. Use `python tools/reuse.py list` or `python tools/reuse.py search score`. Lookup requires Python 3.11+ only.
- Run `python tools/reuse.py show score` for the task “Read the forty-second instrumental score”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Work only with the public exercise. Preserve personal media, drafts, tools and credentials. Leave the editor and cloud services closed. The mix and file checks are reproducible. Validate editor import, save, reopen, cloud services and listening quality separately.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Regenerate runtime and skill manifests after editing packaged sources. Repeat the distribution and offline checks.

The project’s code and own examples use MIT. Sample recordings retain CC0. Third-party tools and Jianying retain their own terms.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/jianying-draft-collab/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
