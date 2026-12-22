# Listen to a twelve-second edit in layers

[中文](lesson.md) · [Listen and edit cues](https://yuxuan6426.github.io/jianying-draft-collab/?lang=en) · [README](../README.en.md)

Use a short, reproducible exercise to hand off an edit. Synthetic tones stand in for narration. Compare the music across a brief pause and a longer gap, edit three captions and save an SRT copy. The page never opens or registers an editor project.

## Get the editable media

From the current repository root with Python 3.11+, run the first command online. It checks all ten files against the [published inventory](media/lesson-files.json) before creating a new folder. The second command works offline.

```powershell
python tools/lesson.py --fetch .local/jy-lesson
python tools/lesson.py --check .local/jy-lesson
```

Expect 6,138,194 bytes, 10 public files, 7 media assets and 12,000,000 microseconds. Keep an unchanged copy. The check compares the original bytes, so work on a copy and make a new inventory for any edits. Retry an interrupted transfer with an unused destination.

| Files | Editing choice |
| --- | --- |
| `video/01-picture.mp4` and `video/02-picture.mp4` | Arrange two silent six-second patterns in order at 30 fps. Cut at frame 180. |
| `mix.wav` | Use the complete reference mix for comparison. |
| `stems/dialogue.wav` and `stems/bgm.wav` | Align both at zero. Mute the reference mix while working with separate tracks to avoid duplication. |
| `text/zh/title.srt` and `text/zh/captions.srt` | Import the title and captions separately. Save your revised subtitles on a separate track or in a new folder. |
| `timeline.csv`, `import-plan.json` and `validation.json` | Read edit points in microseconds, relative media paths and file digests. |

This is an import exercise. Check actual import, save, reopen and export on the target editor. The media and timing files can also be inspected without Jianying.

## Hear the recovery

The [four-track score](../skills/jianying-draft-collab/assets/runtime/examples/music-demo-score.json) for [A Small Clear Question](media/music.mp3) has twelve bars of 4/4 at 80 BPM and a four-second tail. The exercise selects its opening four bars. Three tones play at 0.75–2.25, 2.50–3.50 and 8.00–9.50 seconds. The 0.25-second pause keeps the music down. The following 4.5-second gap lets it recover.

The regenerated mix recorded a P10 tone-to-music difference of 25.99 dB over active 500 ms windows and a true peak of −17.66 dBTP. The fade-out is 800 ms. Other settings follow the [mixer defaults](../skills/jianying-draft-collab/assets/runtime/scripts/music_v2.py). Measurements cover this fixture. Audition the sound before approving a real project.

## Rebuild in a new folder

After [installing](INSTALL.en.md) the managed tools, review the paths and adjust them if needed. This example uses the default runtime. It reads the public score and music, generates test patterns, checks the pinned FFmpeg and ffprobe hashes and writes new outputs. It needs no editor, personal assets, sign-in or cloud call.

```powershell
$rt = Join-Path $env:LOCALAPPDATA 'JianyingDraftCollab'
$python = Join-Path $rt 'envs/core/Scripts/python.exe'
$bin = Join-Path $rt 'tools/ffmpeg/bin'
& $python tools/lesson.py --render .local/new-rehearsal --media-bin $bin
```

The output includes `import/`, the tone, the four-bar excerpt, the gain envelope and measurements. The source runtime adds `run.ps1 import-package` for approved projects with an `import-plan.json` file. Provide pretrimmed 1× silent video with matching digests and captions of up to 14 Unicode code points on one line. Review any custom metadata and rights to all media before sharing.

[Media provenance](media/README.md) · [Notices](../THIRD_PARTY_NOTICES.md)
