# jianying-draft-collab · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/jianying-draft-collab/?lang=en) · [JSON](../agent.json)

A Small Clear Question comes from the public score. The exercise pairs its first four bars with synthetic tones and test patterns.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.11+

```sh
python tools/reuse.py list
python tools/reuse.py search score
python tools/reuse.py show score
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## score · Read the forty-second instrumental score

Inspect the public score, recompute the duration and identify the excerpt used by the exercise.

```sh
python tools/reuse.py show score
```

Twelve bars of 4/4 at 80 BPM, plus a four-second tail. [`tools/lesson.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/tools/lesson.py#L39)

Four tracks, twelve seconds in the opening four bars, forty seconds overall.

Verify at the root

```sh
python tools/lesson.py
```


## duck · Compare a brief pause with a long gap

Compare the three tone intervals and explain how the two pauses affect the backing track.

```sh
python tools/reuse.py show duck
```

The mixer joins short pauses, limits gain recovery and checks levels during activity. [`skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py#L116)

A 0.25-second gap keeps the music down. The 4.5-second gap allows recovery.


## captions · Check independent captions and timecodes

Check timecodes, sequence and text length for the three captions without editing the original.

```sh
python tools/reuse.py show captions
```

Titles and captions are checked separately. Each cue has one line of up to 14 code points. [`skills/jianying-draft-collab/assets/runtime/scripts/build_import_package.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/assets/runtime/scripts/build_import_package.py#L50)

Cues stay within twelve seconds without overlaps. Minutes and seconds are below 60.


## handoff · Hand off two clips and separate audio tracks

List relative paths and the edit point. Explain how to adjust only the music in a copy.

```sh
python tools/reuse.py show handoff
```

Ten files contain seven assets and three records. Avoid playing the mix and both stems at the same time. [`docs/lesson.md`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/docs/lesson.md#L20)

Cut at frame 180. Align both stems at zero and mute the reference mix while adjusting.


## manifest · Check the distribution inventories

Run the package check and report the counts and differences. Preserve the source files.

```sh
python tools/reuse.py show manifest
```

Skill and runtime checks compare the expected files, byte counts and digests. [`tools/check_package.py`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/tools/check_package.py#L23)

Current source contains 123 skill files and 105 runtime files.

Verify at the root

```sh
python -B tools/check_package.py --json
```


## archive · Separate file checks from editor acceptance

Use documentation only to distinguish recorded evidence from checks still needed on the target device.

```sh
python tools/reuse.py show archive
```

After file checks, verify the saved project and final export separately on the receiving device. [`skills/jianying-draft-collab/references/storage-and-handoff.md`](https://github.com/yuxuan6426/jianying-draft-collab/blob/main/skills/jianying-draft-collab/references/storage-and-handoff.md#L5)

Media checks leave editor playback and saving unverified.

## Scope and maintenance

Work only with the public exercise. Preserve personal media, drafts, tools and credentials. Leave the editor and cloud services closed. The mix and file checks are reproducible. Validate editor import, save, reopen, cloud services and listening quality separately.

Regenerate runtime and skill manifests after editing packaged sources. Repeat the distribution and offline checks.

The project’s code and own examples use MIT. Sample recordings retain CC0. Third-party tools and Jianying retain their own terms.
