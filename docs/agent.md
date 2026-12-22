# jianying-draft-collab · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/jianying-draft-collab/) · [JSON](../agent.json)

《A Small Clear Question》来自仓库公开乐谱。12 秒练习取开头四小节，用合成测试音代替旁白，用测试图案代替拍摄素材。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.11+

```sh
python tools/reuse.py list
python tools/reuse.py search score
python tools/reuse.py show score
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## score · 读 40 秒的原创器乐乐谱

只读取公开乐谱，复算小节、尾音和总时长，指出练习用到哪一段。

```sh
python tools/reuse.py show score
```

十二小节四四拍，每分钟 80 拍，尾音 4 秒。 [`tools/lesson.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/tools/lesson.py#L39)

四条轨道，开头四小节共 12 秒，整首 40 秒。

在根目录复核

```sh
python tools/lesson.py
```


## duck · 听短暂停顿与长间隔

对照公开样例的三个测试音区间，解释两次停顿中配乐的不同处理。

```sh
python tools/reuse.py show duck
```

混音器合并短停顿，限制增益恢复速度，在活动窗口复核音量差。 [`skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py#L116)

0.25 秒停顿合并处理，4.5 秒空档可恢复配乐。


## captions · 检查独立字幕和时间码

按时间码、先后顺序、文字长度复核样例的三条字幕，不修改原件。

```sh
python tools/reuse.py show captions
```

标题与字幕独立校验，每条单行，最多 14 个码点。 [`skills/jianying-draft-collab/assets/runtime/scripts/build_import_package.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/assets/runtime/scripts/build_import_package.py#L50)

每条都在 12 秒内，互不重叠，分秒必须小于 60。


## handoff · 交接两段画面与独立音轨

列出相对路径与剪接点，说明如何在不覆盖原件的情况下单独调整配乐。

```sh
python tools/reuse.py show handoff
```

十个文件包括七份素材和三份清单，播放完整混音时要避免同时叠加分轨。 [`docs/lesson.md`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/docs/lesson.md#L20)

第 180 帧切换。两条分轨从零开始，调整期间静音参考混音。


## manifest · 核对分发清单

运行打包检查，报告清单数量与差异，保留原文件。

```sh
python tools/reuse.py show manifest
```

分发清单与运行时清单分别核对文件、字节与摘要。 [`tools/check_package.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/tools/check_package.py#L23)

当前源码含 123 个技能文件和 105 个运行时文件。

在根目录复核

```sh
python -B tools/check_package.py --json
```


## archive · 区分文件检查和接收端验收

只用文档说明交接时哪些已有证据，哪些仍要在目标设备上验证。

```sh
python tools/reuse.py show archive
```

文件可回读后，还需在目标设备单独核对保存版和导出结果。 [`skills/jianying-draft-collab/references/storage-and-handoff.md`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/references/storage-and-handoff.md#L5)

本地清单与素材回读不能证明编辑器播放和保存。

## 使用范围与维护

只使用仓库公开样例。保留用户素材、草稿、工具与凭据，不启动编辑器或云服务。 音频与文件检查可复做。剪映导入、保存、重开、云端服务和真实听感需要分别验证。

修改技能源码后重建运行时和技能清单，再执行打包与离线回归。

项目自有代码和样例按 MIT 许可发布，采样录音沿用 CC0。第三方工具与剪映保留各自条款。
