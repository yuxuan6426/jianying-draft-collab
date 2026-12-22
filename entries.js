window.ENTRIES = [
  {
    "id": "score",
    "title": "读 40 秒的原创器乐乐谱",
    "en": "Read the forty-second instrumental score",
    "path": "tools/lesson.py",
    "anchor": "def score_info",
    "tags": [
      "score",
      "tracks",
      "乐谱",
      "钢琴",
      "木琴",
      "配乐",
      "80 BPM"
    ],
    "evidence": [
      "十二小节四四拍，每分钟 80 拍，尾音 4 秒。",
      "Twelve bars of 4/4 at 80 BPM, plus a four-second tail."
    ],
    "request": [
      "只读取公开乐谱，复算小节、尾音和总时长，指出练习用到哪一段。",
      "Inspect the public score, recompute the duration and identify the excerpt used by the exercise."
    ],
    "expected": [
      "四条轨道，开头四小节共 12 秒，整首 40 秒。",
      "Four tracks, twelve seconds in the opening four bars, forty seconds overall."
    ],
    "command": "python tools/lesson.py",
    "url": "https://github.com/yuxuan6426/jianying-draft-collab/blob/main/tools/lesson.py#L39",
    "lookup": "python tools/reuse.py show score"
  },
  {
    "id": "duck",
    "title": "听短暂停顿与长间隔",
    "en": "Compare a brief pause with a long gap",
    "path": "skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py",
    "anchor": "def mix_arrays",
    "tags": [
      "ducking",
      "mix",
      "BGM",
      "旁白",
      "避让",
      "gain",
      "间隔"
    ],
    "evidence": [
      "混音器合并短停顿，限制增益恢复速度，在活动窗口复核音量差。",
      "The mixer joins short pauses, limits gain recovery and checks levels during activity."
    ],
    "request": [
      "对照公开样例的三个测试音区间，解释两次停顿中配乐的不同处理。",
      "Compare the three tone intervals and explain how the two pauses affect the backing track."
    ],
    "expected": [
      "0.25 秒停顿合并处理，4.5 秒空档可恢复配乐。",
      "A 0.25-second gap keeps the music down. The 4.5-second gap allows recovery."
    ],
    "url": "https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py#L116",
    "lookup": "python tools/reuse.py show duck",
    "command": "python tools/reuse.py show duck"
  },
  {
    "id": "captions",
    "title": "检查独立字幕和时间码",
    "en": "Check independent captions and timecodes",
    "path": "skills/jianying-draft-collab/assets/runtime/scripts/build_import_package.py",
    "anchor": "def cues(",
    "tags": [
      "SRT",
      "subtitles",
      "字幕",
      "时间码",
      "单行"
    ],
    "evidence": [
      "标题与字幕独立校验，每条单行，最多 14 个码点。",
      "Titles and captions are checked separately. Each cue has one line of up to 14 code points."
    ],
    "request": [
      "按时间码、先后顺序、文字长度复核样例的三条字幕，不修改原件。",
      "Check timecodes, sequence and text length for the three captions without editing the original."
    ],
    "expected": [
      "每条都在 12 秒内，互不重叠，分秒必须小于 60。",
      "Cues stay within twelve seconds without overlaps. Minutes and seconds are below 60."
    ],
    "url": "https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/assets/runtime/scripts/build_import_package.py#L50",
    "lookup": "python tools/reuse.py show captions",
    "command": "python tools/reuse.py show captions"
  },
  {
    "id": "handoff",
    "title": "交接两段画面与独立音轨",
    "en": "Hand off two clips and separate audio tracks",
    "path": "docs/lesson.md",
    "anchor": "| `video/01-picture.mp4`",
    "tags": [
      "导入",
      "轨道",
      "交接",
      "副本",
      "stems",
      "handoff",
      "mix"
    ],
    "evidence": [
      "十个文件包括七份素材和三份清单，播放完整混音时要避免同时叠加分轨。",
      "Ten files contain seven assets and three records. Avoid playing the mix and both stems at the same time."
    ],
    "request": [
      "列出相对路径与剪接点，说明如何在不覆盖原件的情况下单独调整配乐。",
      "List relative paths and the edit point. Explain how to adjust only the music in a copy."
    ],
    "expected": [
      "第 180 帧切换。两条分轨从零开始，调整期间静音参考混音。",
      "Cut at frame 180. Align both stems at zero and mute the reference mix while adjusting."
    ],
    "url": "https://github.com/yuxuan6426/jianying-draft-collab/blob/main/docs/lesson.md#L20",
    "lookup": "python tools/reuse.py show handoff",
    "command": "python tools/reuse.py show handoff"
  },
  {
    "id": "manifest",
    "title": "核对分发清单",
    "en": "Check the distribution inventories",
    "path": "tools/check_package.py",
    "anchor": "Delivery inventory mismatch",
    "tags": [
      "skill-manifest",
      "package",
      "distribution",
      "清单",
      "打包",
      "完整性"
    ],
    "evidence": [
      "分发清单与运行时清单分别核对文件、字节与摘要。",
      "Skill and runtime checks compare the expected files, byte counts and digests."
    ],
    "request": [
      "运行打包检查，报告清单数量与差异，保留原文件。",
      "Run the package check and report the counts and differences. Preserve the source files."
    ],
    "expected": [
      "当前源码含 123 个技能文件和 105 个运行时文件。",
      "Current source contains 123 skill files and 105 runtime files."
    ],
    "command": "python -B tools/check_package.py --json",
    "url": "https://github.com/yuxuan6426/jianying-draft-collab/blob/main/tools/check_package.py#L23",
    "lookup": "python tools/reuse.py show manifest"
  },
  {
    "id": "archive",
    "title": "区分文件检查和接收端验收",
    "en": "Separate file checks from editor acceptance",
    "path": "skills/jianying-draft-collab/references/storage-and-handoff.md",
    "anchor": "## 归档",
    "tags": [
      "归档",
      "原件",
      "工程",
      "archive",
      "editor",
      "closeout"
    ],
    "evidence": [
      "文件可回读后，还需在目标设备单独核对保存版和导出结果。",
      "After file checks, verify the saved project and final export separately on the receiving device."
    ],
    "request": [
      "只用文档说明交接时哪些已有证据，哪些仍要在目标设备上验证。",
      "Use documentation only to distinguish recorded evidence from checks still needed on the target device."
    ],
    "expected": [
      "本地清单与素材回读不能证明编辑器播放和保存。",
      "Media checks leave editor playback and saving unverified."
    ],
    "url": "https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/references/storage-and-handoff.md#L5",
    "lookup": "python tools/reuse.py show archive",
    "command": "python tools/reuse.py show archive"
  }
];
