<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="剪映草稿协作 · Jianying Draft Collaboration — 可编辑多轨时间线、原创器乐配乐与旁白避让 Agent Skill" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/jianying-draft-collab/">在线试听与产品页</a> · <a href="docs/INSTALL.md">安装与配置</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Release v0.1.0" src="https://img.shields.io/badge/Release-v0.1.0-C2410C?style=flat-square" />
  <img alt="Windows 11 x64" src="https://img.shields.io/badge/Platform-Windows%2011%20x64-1E3A5F?style=flat-square" />
  <img alt="48kHz Multi-Track" src="https://img.shields.io/badge/Audio-48kHz%20Stems%20%2B%20Ducking-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「把配乐、旁白、字幕和画面分轨交给下一位剪辑师，而不是丢给他一条改不动的死成片。」**
>
> **真实视频协作里，AI 负责快速完成结构初剪、原创配乐渲染与精准字幕对齐，人类剪辑师负责节奏精修——两者的交接界面必须是一份轨道干净、保留原版、随时可二次编辑的原生剪映工程。**

**剪映草稿协作（`jianying-draft-collab`）** 让 Coding Agent 在 Windows 上将实拍素材制作为**可编辑剪映专业版草稿、导入包与完整预览**：配乐由可修改的音符乐谱与固定采样音源渲染（输出母带、MIDI 与分轨），结合语音活动自动避让旁白，并在不抢占剪映界面、不覆写人工保存的前提下安全交接。

<p align="center">
  <img alt="多轨视频时间线、声学波形与旁白自动避让混音技术插画" src="docs/assets/editorial.webp" width="88%" />
</p>

## 为什么要用它？你能直接获得的 5 个好处

- **1. 一键导出死成片，进剪映没法微调 → 人机接力无缝精修**
  生成完整多轨原生剪映草稿与便携导入包，视频、旁白、配乐分轨与字幕独立落轨，随时只换 BGM 不伤原旁白与剪辑点。
- **2. BGM 压过人声，或停顿处突兀断音 → 听感克制且指标可审计**
  可编辑乐谱 + FluidSynth 固定采样渲染分轨，按语音活动自动压低配乐（目标分离度 ~26 dB、P10 ≥ 24 dB、峰值 ≤ −1 dBTP），技术指标与听感双轨留档。
- **3. 装 Python / FFmpeg / 音源折腾半天 → 零前置开箱即跑**
  `install.ps1` 在 `%LOCALAPPDATA%\JianyingDraftCollab` 自动部署独立双环境与采样音源，首次安装即跑无密钥 `smoke` 样例。
- **4. 剪映升级导致脚本破坏原工程 → 隔离试写不毁人工编辑**
  优先复用已验证本机安装，遇协议变化先在隔离草稿上收敛适配并绑定指纹缓存，剪映运行中不抢占 UI。
- **5. 难验证到底能不能稳定复现 → 先听后装、证据透明**
  随仓附带 12 秒四轨公开合成样例（`tools/lesson.py`、`demo.mp4`、`music.mp3`），30 秒在线或本地听完避让效果再决定接入。

## AI-Native 一键接入（复制给任意 Coding Agent）

```text
请使用 jianying-draft-collab 帮我体验公开 12 秒四轨练习，或基于我的素材目录生成可编辑的剪映专业版草稿与预览。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/jianying-draft-collab
- 安装配置：https://github.com/yuxuan6426/jianying-draft-collab/blob/main/docs/INSTALL.md
- 配乐与避让规范：https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/references/bgm.md
- 代理约定：https://github.com/yuxuan6426/jianying-draft-collab/blob/main/AGENTS.md

【执行步骤】
1. 克隆仓库并阅读 AGENTS.md（严格保留我的原始素材、现有剪映草稿与本机凭据；未经授权不启动云服务或抢占剪映界面）。
2. 如先做离线体验：在仓库根目录运行 python tools/reuse.py show score 与 python tools/lesson.py，汇报四条轨道与 12 秒练习片段复算结果。
3. 如进入正式安装与制作（Windows 11 x64）：执行 powershell -NoProfile -File .\install.ps1，运行 env doctor --task install --details 与无密钥 env smoke --local-only，再基于我的素材生成可编辑草稿、配乐分轨与预览。
4. 完成后汇报检查回执、BGM 响度分离指标与草稿导入包路径，提醒我在剪映中复核播放与保存。
```

## 它是怎么运转的？（纯矢量多轨协作与隔离交接蓝图）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="从实拍素材预检、可改乐谱渲染与 26 dB 旁白避让到隔离原生剪映草稿交接闭环" src="docs/assets/workflow-zh-light.svg" width="92%" />
  </picture>
</p>

1. **能力分级按需启用**：本地媒体处理、原创 BGM 与混音仅需受管 Python / FFmpeg / FluidSynth，零 API Key 即跑；普通 `doctor` 绝不发起云请求。
2. **音乐可编辑且避让可测**：乐谱作为可修改音符工程交付母带、MIDI、分轨与实测响度分离指标。
3. **原生草稿隔离试写**：对本机剪映版本先做隔离读写与重读校验并绑定设备指纹，保护用户原有工程。

## 真实渲染样例与 12 秒互动试听

- **在线试听与体验**：[在线四轨试听与指标台](https://yuxuan6426.github.io/jianying-draft-collab/) · [复算与导入说明](docs/lesson.md)
- **直接查看公开合成产物**：[公开完整样例 (MP4)](docs/media/demo.mp4) · [原创器乐样例 (MP3)](docs/media/music.mp3) · [素材来源说明](docs/media/README.md)

## 3 分钟亲自上手（Windows 11 x64）

```powershell
git clone https://github.com/yuxuan6426/jianying-draft-collab.git
cd jianying-draft-collab
powershell -NoProfile -File .\install.ps1

$runtime = Join-Path $env:LOCALAPPDATA 'JianyingDraftCollab'
& "$runtime\run.ps1" env doctor --task install --details
& "$runtime\run.ps1" env smoke --local-only --output "$runtime\checks\first-smoke"

# 可选：离线复核 12 秒四轨公开样例（Python 3.11+）
python tools/lesson.py --fetch .local/jy-lesson
python tools/lesson.py --check .local/jy-lesson
```

## 文档导航

- **[docs/INSTALL.md](docs/INSTALL.md)** — 独立环境部署、离线缓存、恢复与常见诊断
- **[skills/jianying-draft-collab/references/bgm.md](skills/jianying-draft-collab/references/bgm.md)** — 原创乐谱渲染、分轨交付与旁白避让验收指标
- **[skills/jianying-draft-collab/references/compatibility.md](skills/jianying-draft-collab/references/compatibility.md)** — 本机剪映版本适配与指纹绑定机制
- **[docs/VALIDATION.md](docs/VALIDATION.md)** · **[docs/windows-vm-test.md](docs/windows-vm-test.md)** — 本机、CI 与独立接收端虚拟机验收清单
- **[docs/agent.md](docs/agent.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — 面向 Coding Agent 的离线检索与结构化索引

## 开源协议与生态联动

- **许可协议**：自有代码采用 **[MIT License](LICENSE)**，第三方声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；剪映专业版由接收者自行安装授权。
- **生态联动**：教学全链路案例见 [`teaching-experiment-video`](https://github.com/yuxuan6426/teaching-experiment-video)，新一代 9 技能模块化剪映套件见 [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite)，跨宿主细胞协议见 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**。
