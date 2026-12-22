"""Rebuild or check the public, synthetic 12 s import exercise. No editor or cloud calls."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import wave

ROOT = Path(__file__).resolve().parents[1]
RUNTIME = ROOT / 'skills/jianying-draft-collab/assets/runtime'
sys.path.insert(0, str(RUNTIME / 'scripts'))
import build_import_package as package  # noqa: E402

RATE = 48_000
TOTAL = 12_000_000
CUES = [(750, 2250, '第一段测试音'), (2500, 3500, '短停顿后继续'), (8000, 9500, '长间隔后恢复')]
FILES = {'video/01-picture.mp4', 'video/02-picture.mp4', 'mix.wav', 'stems/dialogue.wav',
         'stems/bgm.wav', 'text/zh/captions.srt', 'text/zh/title.srt'}


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def write(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False) + '\n', encoding='utf-8')


def srt(rows):
    def time(ms):
        return f'00:00:{ms // 1000:02d},{ms % 1000:03d}'
    return '\n\n'.join(f'{i}\n{time(a)} --> {time(b)}\n{line}'
                       for i, (a, b, line) in enumerate(rows, 1)) + '\n'


def score_info():
    score = read(RUNTIME / 'examples/music-demo-score.json')
    clock = score['clock']
    bpm = clock['tempo'][0][1]
    seconds = clock['bars'] * clock['meter'][0] * 60 / bpm + clock['tail_seconds']
    return {'title': score['title'], 'bpm': bpm, 'bars': clock['bars'], 'seconds': seconds,
            'tracks': len(score['tracks']), 'sections': [s['id'] for s in score['sections']],
            'public_mp3_sha256': package.sha(ROOT / 'docs/media/music.mp3')}


def check(folder):
    # Only fixed fixture filenames are read. A new edit needs a new validation report.
    report = read(folder / 'validation.json')
    plan = read(folder / 'import-plan.json')
    package.require(set(report['sha256']) == FILES, 'Unexpected exercise inventory')
    for name in FILES:
        path = folder / name
        package.require(path.resolve().is_relative_to(folder.resolve())
                        and package.sha(path) == report['sha256'][name], 'Asset differs: ' + name)
    package.require(plan['duration_us'] == TOTAL and len(plan['video']) == 2, 'Unexpected timeline')
    for i, row in enumerate(plan['video'], 1):
        filename = f'video/{i:02d}-picture.mp4'
        package.require(row['file'] == filename and row['sha256'] == report['sha256'][filename]
                        and row['start_us'] == (i-1)*TOTAL//2 and row['end_us'] == i*TOTAL//2,
                        'Unresolved picture edit')
    for key, name in [('editable_title', 'text/zh/title.srt'), ('editable_subtitles', 'text/zh/captions.srt'),
                      ('audio', 'mix.wav')]:
        package.require(plan[key] == name, 'Unexpected edit reference')
    for name in ('mix.wav', 'stems/dialogue.wav', 'stems/bgm.wav'):
        with wave.open(str(folder / name), 'rb') as wav:
            package.require(wav.getframerate() == RATE and wav.getnframes() == 12*RATE, 'WAV length changed')
    subtitles = package.cues(folder / plan['editable_subtitles'], TOTAL)
    title = package.cues(folder / plan['editable_title'], TOTAL)
    package.require(subtitles == 3 and title == 1, 'Unexpected text count')
    return {'assets': len(FILES), 'duration_us': TOTAL, 'subtitles': subtitles, 'titles': title,
            'video_segments': 2, 'editor_checked': False}


def manifest():
    files = read(ROOT / 'docs/media/lesson-files.json')['files']
    package.require(set(files) == FILES | {'validation.json', 'import-plan.json', 'timeline.csv'},
                    'Check the public inventory')
    package.require(all(type(r['bytes']) is int and 0 < r['bytes'] <= 4_000_000 for r in files.values()),
                    'Review unexpected file size')
    return files


def original(folder):
    for name, expected in manifest().items():
        path = folder / name
        package.require(path.resolve().is_relative_to(folder.resolve()) and
                        path.stat().st_size == expected['bytes'] and package.sha(path) == expected['sha256'],
                        'This file differs from the published exercise: ' + name)
    return {**check(folder), 'public_files': 10}


def fetch(folder):
    from urllib.request import urlopen

    package.require(not folder.exists(), 'Choose a new destination')
    base = 'https://yuxuan6426.github.io/jianying-draft-collab/lesson/import/'
    received = {}
    # Verify all ten public files in memory before creating the destination.
    for name, expected in manifest().items():
        with urlopen(base + name, timeout=30) as response:
            package.require(response.status == 200 and response.url == base + name, 'Unexpected response')
            payload = response.read(expected['bytes'] + 1)
        package.require(len(payload) == expected['bytes'] and
                        hashlib.sha256(payload).hexdigest() == expected['sha256'],
                        'Check the Pages version and local checkout: ' + name)
        received[name] = payload
    folder.mkdir(parents=True, exist_ok=False)
    for name, payload in received.items():
        path = folder / name
        path.parent.mkdir(parents=True, exist_ok=True)
        package.require(path.resolve().is_relative_to(folder.resolve()), 'Check destination')
        with path.open('xb') as out:
            out.write(payload)
    return original(folder)


def render(work, media_bin):
    # Use the public program and the repository's pinned tool hashes, never an active installation.
    os.environ['JY_RUNTIME_ROOT'] = str(RUNTIME)
    import numpy as np
    from music_fixtures import activity_fixture
    from music_v2 import create

    work = work.resolve()
    package.require(not work.exists(), 'Choose a new output directory')
    ffmpeg = media_bin.resolve() / 'ffmpeg.exe'
    lock = read(RUNTIME / 'media-toolchain.json')
    package.require(package.sha(ffmpeg) == lock['files']['ffmpeg.exe'], 'Check the FFmpeg build')
    package.media_probe(media_bin)
    project = work / 'inputs'
    text = project / 'text/zh'
    text.mkdir(parents=True)

    def run(*args):
        subprocess.run([str(ffmpeg), '-nostdin', '-v', 'error', '-n', *map(str, args)],
                       timeout=120, check=True,
                       creationflags=subprocess.CREATE_NO_WINDOW if os.name == 'nt' else 0)

    # Explicitly extract four 3-second bars from this repository's own score.
    run('-i', ROOT / 'docs/media/music.mp3', '-t', '12', '-ar', RATE, '-ac', 2,
        '-c:a', 'pcm_s16le', '-map_metadata', '-1', work / 'opening.wav')
    voice = work / 'activity.wav'
    cues = activity_fixture(voice)
    package.require([(c['start_ms'], c['end_ms']) for c in cues] == [(a,b) for a,b,_ in CUES],
                    'Activity fixture changed')
    options = {'mode': 'file', 'file': str(work / 'opening.wav'), 'mix': {'fade_out_ms': 800}}
    mix = create(voice, cues, work / 'audio', options, ffmpeg=ffmpeg)
    package.require(mix['voice_bytes_preserved'], 'Original activity track changed')
    (project / 'stems').mkdir()
    for name in ('dialogue.wav', 'bgm.wav'):
        shutil.copyfile(work / 'audio' / name, project / 'stems' / name)
    shutil.copyfile(work / 'audio/mix.wav', project / 'mix.wav')
    (text / 'captions.srt').write_text(srt(CUES), encoding='utf-8-sig')
    (text / 'title.srt').write_text(srt([(0, 3000, '合成音轨演练')]), encoding='utf-8-sig')
    segments = []
    for i in range(2):
        video = project / f'picture-{i+1}.mp4'
        run('-f', 'lavfi', '-i', 'testsrc2=size=320x180:rate=30:duration=12',
            '-ss', str(i*6), '-t', '6', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
            '-threads', '2', '-map_metadata', '-1', video)
        segments.append({'number': i+1, 'file': video.name, 'start_us': i*6_000_000,
                         'end_us': (i+1)*6_000_000, 'speed': 1, 'sha256': package.sha(video)})
    write(project / 'import-plan.json', {
        'label': 'Synthetic tone and test pattern. No speech or editor UI.',
        'duration_us': TOTAL, 'fps': 30, 'width': 320, 'height': 180,
        'video': segments, 'audio': 'mix.wav', 'editable_title': 'text/zh/title.srt',
        'editable_subtitles': 'text/zh/captions.srt'})
    package.build(project, work / 'import', media_bin=media_bin)

    def peaks(file):
        with wave.open(str(file), 'rb') as audio:
            package.require(audio.getsampwidth() == 2, 'Expected 16-bit PCM')
            samples = np.frombuffer(audio.readframes(12*RATE), dtype='<i2').astype(np.float64)
            windows = samples.reshape(240, -1)
            return np.round(np.max(np.abs(windows), axis=1) / 32768, 6).tolist()

    report = {
        'fixture': 'Synthetic tones, test pattern and first four bars of the public score',
        'score': score_info(), 'plan': check(work / 'import'),
        'sample_rate': RATE, 'samples': mix['samples'], 'voice_bytes_preserved': mix['voice_bytes_preserved'],
        'intervals': mix['active_intervals'], 'fade_out_ms': options['mix']['fade_out_ms'],
        'voice_minus_music_db': mix['voice_minus_music_500ms_db_percentiles_10_50_90'],
        'true_peak_dbtp': float(mix['mix_measurement']['input_tp']),
        'cues': CUES, 'window_ms': 50, 'peak_amplitude': {
            'original': peaks(work / 'opening.wav'), 'activity': peaks(voice),
            'bgm': peaks(work / 'import/stems/bgm.wav'), 'mix': peaks(work / 'import/mix.wav')},
    }
    write(work / 'lesson.json', report)
    return {k:v for k,v in report.items() if k != 'peak_amplitude'}


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    op = cli.add_mutually_exclusive_group()
    op.add_argument('--fetch', type=Path, help='Download the ten published exercise files into a new folder')
    op.add_argument('--check', type=Path, help='Check a copy of the original public import exercise')
    op.add_argument('--render', type=Path, help='Rebuild the exercise in a new directory')
    cli.add_argument('--media-bin', type=Path, help='Directory containing the pinned FFmpeg and ffprobe')
    args = cli.parse_args()
    if bool(args.render) != bool(args.media_bin):
        cli.error('--render and --media-bin must be used together')
    if args.render:
        result = render(args.render, args.media_bin)
    elif args.fetch:
        result = fetch(args.fetch)
    else:
        result = original(args.check) if args.check else score_info()
    print(json.dumps(result, ensure_ascii=False, indent=2))
