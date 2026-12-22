# 把 12 秒的声音拆开听

[English](lesson.en.md) · [试听、改字幕](https://yuxuan6426.github.io/jianying-draft-collab/) · [回到首页](../README.md)

这个练习适合第一次交接剪辑工程的制作者。用合成测试音代替人声，先听配乐在短停顿和长间隔时如何变化。可以直接在浏览器修改三条字幕并另存 SRT。页面不会打开或登记剪映草稿。

## 拿到一份可以换目录的工程

需要当前源码与 Python 3.11 或更高版本。以下命令在仓库根目录运行。第一条从项目的 GitHub Pages 下载十个文件，先按[发布清单](media/lesson-files.json)核对 6,138,194 字节，再创建新目录。第二条可离线重复执行。

```powershell
python tools/lesson.py --fetch .local/jy-lesson
python tools/lesson.py --check .local/jy-lesson
```

结果中的 `public_files` 为 10，`assets` 为 7，`duration_us` 为 12000000。保留一份原件，复制到新的工作目录继续剪。检查命令针对未改动的公开原件，改字幕或替换音频后应另存版本。下载中断时重新执行，目标已存在时请换一个新目录。

| 文件 | 怎样使用 |
| --- | --- |
| `video/01-picture.mp4`、`video/02-picture.mp4` | 两个 6 秒静音测试片段，按顺序放在 30 fps 轨道上，第 180 帧切换。 |
| `mix.wav` | 合成测试音与配乐的完整参考混音。 |
| `stems/dialogue.wav`、`stems/bgm.wav` | 单独调整时把两条分轨的起点都设为 0，并静音参考混音，避免重复叠加。 |
| `text/zh/title.srt`、`text/zh/captions.srt` | 独立导入标题与字幕。把网页导出的副本放到新轨或另存目录。 |
| `timeline.csv`、`import-plan.json`、`validation.json` | 分别记录微秒时间线、相对路径与各文件的 SHA-256。 |

这是导入素材练习。编辑器的导入、保存、重开和导出需要在目标设备检查。若教学机器上没有剪映，也可以用播放器听混音，通过时间线和字幕文件复核时点。

## 为什么第二次停顿能听到配乐起来

[原曲](media/music.mp3)来自[四轨乐谱](../skills/jianying-draft-collab/assets/runtime/examples/music-demo-score.json)《A Small Clear Question》。12 小节，每分钟 80 拍，四四拍，另有 4 秒尾音。练习明确取开头四小节。测试音出现于 0.75–2.25、2.50–3.50 和 8.00–9.50 秒。前两段间隔 0.25 秒，避让合并到同一区间。后面的 4.5 秒空档给配乐留出恢复时间。

活动窗口以 500 ms 为单位。重建样例中，测试音与配乐电平差的第 10 百分位约为 25.99 dB，混音真峰值为 −17.66 dBTP。淡出设为 800 ms，其他参数沿用[混音器](../skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py)默认值。这些数值描述本次测试，完整听感请另行评审。

## 用本机受管工具复算

以下示例假设已按[安装说明](INSTALL.md)部署受管环境，且使用默认目录。先核对本机配置与任务授权。演练读取仓库里的音频和乐谱，生成测试图案，写入新目录。无需登录、云端合成、原生编辑器或私有素材。

```powershell
$rt = Join-Path $env:LOCALAPPDATA 'JianyingDraftCollab'
$python = Join-Path $rt 'envs/core/Scripts/python.exe'
$bin = Join-Path $rt 'tools/ffmpeg/bin'
& $python tools/lesson.py --render .local/new-rehearsal --media-bin $bin
```

使用自定义路径时替换解释器和媒体目录。运行器检查 FFmpeg 与 ffprobe 的版本摘要。输出包含 `import/`、活动音、开头四小节、增益包络和测量数据。项目的 `run.ps1 import-package` 子命令可从已审核的 `import-plan.json` 工程另建导入包。源视频需要静音、预剪、1 倍速且具有正确摘要，字幕每条单行，最多 14 个 Unicode 码点。审核计划里的自定义字段和所有素材权利后再共享。

[媒体来源](media/README.md) · [第三方声明](../THIRD_PARTY_NOTICES.md)
