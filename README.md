<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/reuse/cover-zh-light.svg" />
    <img alt="剪映草稿协作 · Jianying Draft Collaboration — 可编辑多轨时间线、原创器乐配乐与旁白避让 Agent Skill" src="docs/reuse/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/jianying-draft-collab/">在线试听与产品页</a> · <a href="docs/INSTALL.md">安装与配置</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0)</a>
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
> **用 AI 做完初剪最尴尬的瞬间，是打开剪映却发现音轨混成一坨、配乐盖过人声、或者重新生成一次就把自己刚微调完的时间线全部覆盖。**

真实视频协作里，AI 负责快速完成结构初剪、原创配乐渲染与精准字幕对齐，人类剪辑师负责最后临门一脚的节奏精修——两者的交接界面必须是一份**轨道干净、保留原版、随时可二次编辑的原生剪映工程**。

**剪映草稿协作（`jianying-draft-collab`）** 让 Coding Agent 在 Windows 上将实拍素材直接制作为**可编辑剪映专业版草稿、导入包与完整预览**：配乐由可修改的音符乐谱与固定采样音源渲染（输出母带、MIDI 与分轨），结合字幕与语音活动自动避让旁白，并在不抢占剪映界面、不覆写人工保存的前提下安全交接。

## 为什么要用它？你能直接获得的 5 个好处

| 你正在被折磨的问题 | `jianying-draft-collab` 怎么解决 | 用了之后带来的实际好处 |
| :--- | :--- | :--- |
| **1. 一键导出死成片，进剪映没法微调** | 生成完整多轨原生剪映草稿与便携导入包，保留独立视频、旁白、配乐分轨与字幕 | **人机接力无缝精修**：打开剪映即可拖轨改字换镜头，随时只换 BGM 不伤原旁白与时间线 |
| **2. BGM 压过人声，或者停顿处突兀断音** | 用可编辑乐谱 + FluidSynth 固定采样渲染分轨，按语音活动自动压低配乐（目标分离度 ~26 dB，P10 ≥ 24 dB，峰值 ≤ −1 dBTP） | **听感克制且可审计**：旁白期间轻铺、长观察空隙平滑抬升，技术指标与听感分开留档 |
| **3. 装 Python / FFmpeg / 音源折腾半天** | `install.ps1` 自动在 `%LOCALAPPDATA%\JianyingDraftCollab` 部署独立视频/音乐双环境与采样音源（不要求预装 Conda/Git/D 盘） | **零前置开箱即跑**：首次安装后先跑无密钥 `smoke` 样例，不碰云额度就能验通本地链路 |
| **4. 剪映一升级，第三方草稿脚本就报废** | 优先复用已验证本机安装，不强行升降级；遇协议变化先在隔离草稿上收敛适配并绑定指纹缓存 | **不毁现有工程**：剪映运行时不抢占 UI，注册草稿等待应用自然退出，旧版本与人工编辑全保留 |
| **5. 难验证到底是不是真能复现** | 随仓附带 12 秒四轨公开合成样例（`tools/lesson.py`、`demo.mp4`、`music.mp3`）与虚拟机验收清单 | **先听后装、证据透明**：30 秒在网页或本地听完四轨旁白避让效果，再决定是否接入实际项目 |

## AI-Native 一键接入（复制给任意 Coding Agent）

把下面的 Prompt 直接贴给 **Codex / Antigravity / Claude Code**，即可离线复核公开乐谱或接手你的素材目录生成可编辑剪映草稿：

```text
请使用 jianying-draft-collab 帮我体验公开 12 秒四轨练习，或基于我的素材目录生成可编辑的剪映专业版草稿与预览。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/jianying-draft-collab
- 安装配置：https://github.com/yuxuan6426/jianying-draft-collab/blob/main/docs/INSTALL.md
- 配乐与避让规范：https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/references/bgm.md
- 代理约定：https://github.com/yuxuan6426/jianying-draft-collab/blob/main/AGENTS.md

【执行步骤】
1. 克隆仓库并阅读 AGENTS.md（严格保留我的原始素材、现有剪映草稿与本机凭据；未经授权不启动云服务或抢占剪映界面）。
2. 如先做离线体验：在仓库根目录运行 `python tools/reuse.py show score` 与 `python tools/lesson.py`，汇报四条轨道与 12 秒练习片段复算结果。
3. 如进入正式安装与制作（Windows 11 x64）：
   - 执行 `powershell -NoProfile -File .\install.ps1` 部署独立运行环境；
   - 运行 `env doctor --task install --details` 与无密钥 `env smoke --local-only`；
   - 读取我的素材目录，先核对本次任务所需环境与本机剪映隔离读写能力，再生成可编辑草稿、配乐分轨与预览。
4. 完成后汇报检查回执、BGM 响度分离指标与草稿导入包路径，提醒我在剪映中复核播放与保存。
```

<details>
<summary><strong>AI-Native Prompt：专项更换现有草稿的原创 BGM（不动原旁白与剪辑）</strong></summary>

```text
请使用 $jianying-draft-collab 读取我指定的剪映草稿副本，仅执行专项配乐重做：
1. 严格保留原有旁白字节、字幕时间轴与全部视频剪辑点。
2. 编写克制的原创器乐乐谱，经固定采样渲染母带、MIDI 与分轨。
3. 按旁白语音活动执行自动避让（目标 ~26 dB 分离度、P10 >= 24 dB、真峰值 <= -1 dBTP），输出试听预览与更新后的隔离草稿供我核对。
```

</details>

## 它是怎么运转的？（流程与边界蓝图）

<p align="center">
  <img src="docs/media/hero-zh.webp" alt="实拍、原创器乐与可编辑时间线概念图" width="88%" />
</p>

```mermaid
flowchart LR
  A[实拍与任务目标] --> B[任务级预检]
  B --> C[Agent 策划与证据]
  C --> D[语音识别与视觉分析]
  C --> E[讲解图页制作]
  C --> F[本地乐谱与采样乐器]
  D --> G[媒体合成与旁白避让]
  E --> G
  F --> G
  G --> H[预览与隔离原生草稿]
  H --> I[素材校验与归档]
```

核心工作逻辑只有三句话：
1. **能力分级按需启用**：本地媒体处理、原创 BGM 与混音仅需受管 Python / FFmpeg / FluidSynth，零 API Key 即可跑通；新旁白/视觉分析按需读取 `.env` 中用户自有凭据，普通 `doctor` 绝不发起云请求。
2. **音乐可编辑且避让可测**：乐谱不是黑盒音频生成，而是可修改的音符工程，同步交付母带、MIDI、分轨与实测响度分离指标。
3. **原生草稿隔离试写**：对本机已安装的剪映版本先做隔离读写与重读校验并绑定设备指纹，剪映运行中绝不强占界面，保护用户原有工程。

## 真实渲染样例与 12 秒互动练习

<p align="center">
  <img src="docs/media/demo.gif" alt="公开合成夹具的真实渲染预览，含活动区间与旁白避让" width="76%" />
</p>

- **在线体验 12 秒四轨练习**：[听四条音轨](https://yuxuan6426.github.io/jianying-draft-collab/#listen) · [改字幕并保存 SRT](https://yuxuan6426.github.io/jianying-draft-collab/#edit) · [复算与导入说明](docs/lesson.md)
- **直接试听公开合成产物**：[播放完整公开样例 (MP4)](docs/media/demo.mp4) · [试听原创器乐样例 (MP3)](docs/media/music.mp3) · [素材来源说明](docs/media/README.md)

## 3 分钟亲自上手（Windows 11 x64）

```powershell
# 1. 克隆并一键安装独立双环境（无需预装 Python / Conda / FFmpeg）
git clone https://github.com/yuxuan6426/jianying-draft-collab.git
cd jianying-draft-collab
powershell -NoProfile -File .\install.ps1

# 2. 运行本机体检与零密钥合成样例
$runtime = Join-Path $env:LOCALAPPDATA 'JianyingDraftCollab'
& "$runtime\run.ps1" env doctor --task install --details
& "$runtime\run.ps1" env smoke --local-only --output "$runtime\checks\first-smoke"

# 3. 可选：体验仓库内置 12 秒四轨离线复核（Python 3.11+）
python tools/lesson.py --fetch .local/jy-lesson
python tools/lesson.py --check .local/jy-lesson
```

## 文档导航

| 文档 | 内容 |
| :--- | :--- |
| [docs/INSTALL.md](docs/INSTALL.md) | 独立环境部署、离线缓存、恢复与常见诊断 |
| [skills/jianying-draft-collab/references/bgm.md](skills/jianying-draft-collab/references/bgm.md) | 原创乐谱渲染、分轨交付与旁白避让验收指标 |
| [skills/jianying-draft-collab/references/compatibility.md](skills/jianying-draft-collab/references/compatibility.md) | 本机剪映版本适配与指纹绑定机制 |
| [docs/VALIDATION.md](docs/VALIDATION.md) · [docs/windows-vm-test.md](docs/windows-vm-test.md) | 本机、CI 与独立接收端虚拟机验收清单 |
| [docs/agent.md](docs/agent.md) · [agent.json](agent.json) · [llms.txt](llms.txt) | 面向 Coding Agent 的离线检索与结构化索引 |

## 开源协议与生态联动

- **许可协议**：自有代码采用 **[MIT License](LICENSE)**，第三方声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；剪映专业版由接收者自行安装授权，本项目与剪映官方无隶属关系。
- **生态联动**：本项目同时作为 **[生生 · Eve of RSI (ASC 2.0)](https://github.com/yuxuan6426/eve-of-rsi)** 复杂多模态产线实践参考；教学全链路案例见 [`teaching-experiment-video`](https://github.com/yuxuan6426/teaching-experiment-video)，新一代 9 技能模块化剪映套件见 [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite)。
