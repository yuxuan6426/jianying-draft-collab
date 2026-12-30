<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/reuse/cover-en-light.svg" />
    <img alt="Jianying Draft Collaboration — Editable Multitrack Timelines, Original Instrumental BGM & Narration-Aware Mixing" src="docs/reuse/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/jianying-draft-collab/?lang=en">Interactive Track Demo</a> · <a href="docs/INSTALL.en.md">Setup Guide</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0)</a>
</p>

<p align="center">
  <img alt="Release v0.1.0" src="https://img.shields.io/badge/Release-v0.1.0-C2410C?style=flat-square" />
  <img alt="Windows 11 x64" src="https://img.shields.io/badge/Platform-Windows%2011%20x64-1E3A5F?style=flat-square" />
  <img alt="48kHz Multi-Track" src="https://img.shields.io/badge/Audio-48kHz%20Stems%20%2B%20Ducking-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Hand off music, narration, captions, and footage as editable tracks—never a flattened dead-end render."**
>
> **Nothing breaks human-AI video collaboration faster than opening an AI rough cut in Jianying Pro only to find music drowning out narration, merged audio stems, or your own timeline edits wiped on the next pass.**

In real editing workflows, the agent accelerates assembly, original instrumental scoring, and caption timing while the human editor refines pacing and polish. That handoff only works when the artifact is a **clean, multitrack, revision-safe native Jianying Pro draft**.

**Jianying Draft Collaboration (`jianying-draft-collab`)** turns real footage into **editable Jianying Pro drafts, portable import folders, and rendered previews on Windows 11 x64**—rendering BGM from editable note scores with sampled instruments (master + MIDI + stems), ducking automatically under narration, and validating native editor write safety before touching any user project.

## Why Use It? Five Concrete Benefits

| The Pain You Hit Today | How `jianying-draft-collab` Solves It | What You Gain Immediately |
| :--- | :--- | :--- |
| **1. AI exports a flat MP4 you cannot tweak** | Builds native multitrack Jianying drafts & import folders with separate video, voice, BGM stems, and captions | **Clean human handoff**: open in Jianying Pro to refine cuts—or replace BGM alone without touching narration bytes or timeline edits |
| **2. BGM overpowers voice or cuts abruptly** | Renders editable scores via FluidSynth and ducks music by speech & caption activity (~26 dB target separation, P10 ≥ 24 dB, ≤ −1 dBTP) | **Restrained, measurable mix**: stays quiet under narration and rises smoothly across longer observation gaps |
| **3. Fragile Python / FFmpeg / SoundFont setup** | `install.ps1` provisions isolated video & music runtimes under `%LOCALAPPDATA%\JianyingDraftCollab` (no preinstalled Python/Conda/FFmpeg needed) | **Zero-prereq local start**: validate the entire local pipeline via key-free `env smoke --local-only` before configuring any cloud API |
| **4. Editor updates break draft scripts** | Reuses your verified installed Jianying version; validates protocol adapters on isolated drafts and binds device fingerprints | **Protects existing projects**: never hijacks a running editor UI and waits for clean exit before registering drafts |
| **5. Hard to judge output before installing** | Ships a 12-second 4-track public fixture (`tools/lesson.py`, `demo.mp4`, `music.mp3`) plus VM verification checklists | **Hear before you install**: test narration-aware ducking and SRT editing online in 30 seconds |

## AI-Native One-Click Entry (Paste into Any Coding Agent)

Paste the prompt below into **Codex / Antigravity / Claude Code** to audit the public 12-second score offline or assemble an editable draft from your footage folder:

```text
Use jianying-draft-collab to audit the public 12-second four-track score offline (or build an editable Jianying Pro draft from my footage folder).

[Reference Paths]
- Repository: https://github.com/yuxuan6426/jianying-draft-collab
- Setup Guide: https://github.com/yuxuan6426/jianying-draft-collab/blob/main/docs/INSTALL.en.md
- BGM & Ducking Spec: https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/references/bgm.md
- Agent Conventions: https://github.com/yuxuan6426/jianying-draft-collab/blob/main/AGENTS.md

[Steps]
1. Clone and read AGENTS.md (preserve my source footage, existing drafts, and credentials; never trigger paid services or hijack an open Jianying window).
2. For offline review first: run `python tools/reuse.py show score` and `python tools/lesson.py` at repo root and report track count, excerpt duration (12s), and full score length (40s).
3. For full Windows 11 x64 production: run `install.ps1`, run `env doctor --task install --details` and key-free `env smoke --local-only`, verify native draft read/write compatibility in isolation, then assemble the editable draft, BGM stems, and preview.
4. Report verification receipts, audio separation metrics, and draft bundle paths for final playback review in Jianying Pro.
```

## How It Works (Pipeline & Boundaries)

<p align="center">
  <img src="docs/media/hero-en.webp" alt="Concept illustration of footage, original instruments and an editable timeline" width="88%" />
</p>

```mermaid
flowchart LR
  A[Footage and brief] --> B[Task preflight]
  B --> C[Agent planning and evidence]
  C --> D[Voice and vision analysis]
  C --> E[Explanatory image pages]
  C --> F[Local score and sampled instruments]
  D --> G[Media and narration-aware mix]
  E --> G
  F --> G
  G --> H[Preview and isolated native draft]
  H --> I[Reference checks and archive]
```

1. **Tiered Capabilities**: Local media processing, original instrumental BGM, and mixing run CPU-only with zero API keys; cloud narration/vision read user-provided `.env` keys strictly on demand.
2. **Editable Music, Measurable Mix**: Scores compile into master WAV, MIDI, and stems with documented narration separation (~26 dB target, P10 ≥ 24 dB, true peak ≤ −1 dBTP).
3. **Isolated Native Compatibility**: Tests draft read/write/reopen against your installed Jianying Pro in isolation first, preserving all originals and manual edits.

## Public Sample & 12-Second Interactive Exercise

<p align="center">
  <img src="docs/media/demo.gif" alt="Public synthetic test fixture preview with narration-aware music envelope" width="76%" />
</p>

- **Try online**: [Compare 4 tracks](https://yuxuan6426.github.io/jianying-draft-collab/?lang=en#listen) · [Edit & save SRT](https://yuxuan6426.github.io/jianying-draft-collab/?lang=en#edit) · [Rebuild & import guide](docs/lesson.en.md)
- **Play synthetic fixture**: [Watch sample MP4](docs/media/demo.mp4) · [Hear instrumental MP3](docs/media/music.mp3) · [Asset provenance](docs/media/README.md)

## 3-Minute Quickstart (Windows 11 x64)

```powershell
# 1. Clone and provision isolated runtimes (no preinstalled Python / Conda / FFmpeg needed)
git clone https://github.com/yuxuan6426/jianying-draft-collab.git
cd jianying-draft-collab
powershell -NoProfile -File .\install.ps1

# 2. Run local diagnostics and key-free smoke render
$runtime = Join-Path $env:LOCALAPPDATA 'JianyingDraftCollab'
& "$runtime\run.ps1" env doctor --task install --details
& "$runtime\run.ps1" env smoke --local-only --output "$runtime\checks\first-smoke"

# 3. Optional: offline 12-second 4-track verification (Python 3.11+)
python tools/lesson.py --fetch .local/jy-lesson
python tools/lesson.py --check .local/jy-lesson
```

## Documentation

| Document | Scope |
| :--- | :--- |
| [docs/INSTALL.en.md](docs/INSTALL.en.md) | Isolated runtime setup, offline cache, recovery & diagnostics |
| [skills/jianying-draft-collab/references/bgm.md](skills/jianying-draft-collab/references/bgm.md) | Score rendering, stem delivery & narration-ducking acceptance |
| [skills/jianying-draft-collab/references/compatibility.md](skills/jianying-draft-collab/references/compatibility.md) | Installed Jianying compatibility checks & device fingerprinting |
| [docs/VALIDATION.md](docs/VALIDATION.md) · [docs/windows-vm-test.md](docs/windows-vm-test.md) | Local, CI, and clean-VM recipient verification checklists |
| [docs/agent.en.md](docs/agent.en.md) · [agent.json](agent.json) · [llms.txt](llms.txt) | Offline source lookup and machine-readable indexes |

## License & Ecosystem

- **License**: Original code under **[MIT License](LICENSE)**; third-party notices in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Jianying Pro is separately installed and licensed; this project is not affiliated with its publisher.
- **Ecosystem**: Featured as a complex multimodal pipeline practice in **[ShengSheng · Eve of RSI (ASC 2.0)](https://github.com/yuxuan6426/eve-of-rsi)**, paired with [`teaching-experiment-video`](https://github.com/yuxuan6426/teaching-experiment-video) and the next-generation 9-skill suite [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite).
