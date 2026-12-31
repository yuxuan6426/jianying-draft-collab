<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="Jianying Draft Collaboration — Editable Multitrack Timeline, Score-Rendered BGM & Speech Ducking Skill" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/jianying-draft-collab/?lang=en">Interactive Audio &amp; Site</a> · <a href="docs/INSTALL.md">Install Guide</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Release v0.1.0" src="https://img.shields.io/badge/Release-v0.1.0-C2410C?style=flat-square" />
  <img alt="Windows 11 x64" src="https://img.shields.io/badge/Platform-Windows%2011%20x64-1E3A5F?style=flat-square" />
  <img alt="48kHz Multi-Track" src="https://img.shields.io/badge/Audio-48kHz%20Stems%20%2B%20Ducking-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Hand the next editor separate video, voice, music stems, and captions—not a flattened final render they cannot touch."**
>
> **Real human-agent video editing works best when the agent builds structured rough cuts, editable score-rendered music, and synced captions inside a clean native Jianying draft ready for human finishing.**

**`jianying-draft-collab`** lets Coding Agents on Windows turn raw footage into **editable Jianying Pro drafts, portable import bundles, and audible previews**—rendering music from editable note scores with fixed FluidSynth soundfonts, ducking BGM around narration (~26 dB target separation), and keeping user drafts and Jianying's live UI untouched.

<p align="center">
  <img alt="Swiss architectural technical illustration of a multitrack editing timeline with speech waveforms and smooth music ducking" src="docs/assets/editorial.webp" width="88%" />
</p>

## Why Use It? Five Concrete Benefits

- **1. Flattened exports block fine edits → Clean multitrack handoff**
  Outputs native editable drafts with separate video, narration, music stems, and captions so editors can swap BGM without disturbing voice or cuts.
- **2. Music buries speech or pumps awkwardly → Measured ~26 dB speech ducking**
  Renders editable scores via FluidSynth stems with voice-activity ducking (target ~26 dB separation, P10 ≥ 24 dB, true peak ≤ −1 dBTP) and logged audio receipts.
- **3. Painful Python / FFmpeg / SoundFont setup → Zero-prereq installer**
  `install.ps1` provisions isolated video/music runtimes under `%LOCALAPPDATA%\JianyingDraftCollab` and validates offline with a zero-key `smoke` fixture.
- **4. Jianying updates break fragile scripts → Isolated read-back & fingerprint cache**
  Validates draft I/O in an isolated sandbox first, binds version fingerprints, and never hijacks a running Jianying UI.
- **5. Hard to evaluate before installing → Built-in 12s 4-track public sample**
  Audition the 4-track ducking demo online or replay `tools/lesson.py` locally in 30 seconds before touching your own footage.

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Use jianying-draft-collab to verify the public 12s 4-track sample or build an editable Jianying Pro draft from my media directory.

[Reference Paths]
- Repository: https://github.com/yuxuan6426/jianying-draft-collab
- Install Guide: https://github.com/yuxuan6426/jianying-draft-collab/blob/main/docs/INSTALL.md
- BGM & Ducking Spec: https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/references/bgm.md
- Agent Rules: https://github.com/yuxuan6426/jianying-draft-collab/blob/main/AGENTS.md

[Steps]
1. Clone and read AGENTS.md (preserve raw footage, existing Jianying drafts, and local credentials; never call paid APIs or hijack the Jianying UI).
2. For an offline trial, run `python tools/reuse.py show score` and `python tools/lesson.py` and report the 4-track 12s lesson summary.
3. On Windows 11 x64, run `powershell -NoProfile -File .\install.ps1`, run `env doctor --task install --details` and `env smoke --local-only`, then build the editable draft, stems, and preview.
4. Report verification receipts, loudness separation metrics, and the draft import path for manual review in Jianying.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Isolated multitrack workflow from footage preflight and score-rendered ducking to native draft handoff" src="docs/assets/workflow-en-light.svg" width="92%" />
  </picture>
</p>

1. **Zero-Key Local Core**: Video processing, score rendering, and ducking run purely on managed Python, FFmpeg, and FluidSynth; `doctor` never issues cloud calls.
2. **Editable Music & Measurable Mix**: Delivers master audio, MIDI, separate stems, and quantitative separation metrics.
3. **Safe Native Draft Handoff**: Verifies isolated write/read-back against your installed Jianying version before handoff.

## 12-Second Public Sample & Audition

- **Interactive Audition**: [Live 4-Track Player & Metrics Desk](https://yuxuan6426.github.io/jianying-draft-collab/?lang=en) · [Lesson Guide](docs/lesson.md)
- **Public Artifacts**: [Rendered Sample (MP4)](docs/media/demo.mp4) · [Original Instrumental (MP3)](docs/media/music.mp3) · [Provenance](docs/media/README.md)

## 3-Minute Quickstart (Windows 11 x64)

```powershell
git clone https://github.com/yuxuan6426/jianying-draft-collab.git
cd jianying-draft-collab
powershell -NoProfile -File .\install.ps1

$runtime = Join-Path $env:LOCALAPPDATA 'JianyingDraftCollab'
& "$runtime\run.ps1" env doctor --task install --details
& "$runtime\run.ps1" env smoke --local-only --output "$runtime\checks\first-smoke"
```

## Documentation

- **[docs/INSTALL.md](docs/INSTALL.md)** — Managed runtime install, offline caches, recovery & diagnostics
- **[skills/jianying-draft-collab/references/bgm.md](skills/jianying-draft-collab/references/bgm.md)** — Score synthesis, stems & speech-ducking acceptance targets
- **[skills/jianying-draft-collab/references/compatibility.md](skills/jianying-draft-collab/references/compatibility.md)** — Local Jianying compatibility & version fingerprinting
- **[docs/VALIDATION.md](docs/VALIDATION.md)** · **[docs/windows-vm-test.md](docs/windows-vm-test.md)** — Local, CI & clean Windows VM validation checklists
- **[docs/agent.md](docs/agent.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — Structured offline lookup for Coding Agents

## License & Ecosystem

- **License**: **[MIT License](LICENSE)** for original code; third-party notices in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- **Ecosystem**: Paired with [`teaching-experiment-video`](https://github.com/yuxuan6426/teaching-experiment-video), [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite), and **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**.
