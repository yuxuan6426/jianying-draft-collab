"""Public timeline and media checks. All tests use disposable local files."""
from contextlib import redirect_stdout
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import wave

import build_import_package as pack
import runtime_env

CUE = "1\n00:00:00,200 --> 00:00:00,900\n合成字幕\n"
METADATA = {'streams': [{'codec_type': 'video', 'width': 320, 'height': 180,
                         'r_frame_rate': '30/1', 'duration': '1.0'}]}


class ImportPackageTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory(prefix='导入 package ')
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.source = self.root / 'source'
        self.out = self.root / 'output'
        for folder in ['stems', 'text/zh']:
            (self.source / folder).mkdir(parents=True)
        for name in ['stems/dialogue.wav', 'stems/bgm.wav', 'mix.wav']:
            with wave.open(str(self.source / name), 'wb') as stream:
                stream.setparams((1, 2, 48000, 0, 'NONE', 'fixture'))
                stream.writeframes(bytes(96000))
        for name in ['title.srt', 'captions.srt']:
            (self.source / 'text/zh' / name).write_text(CUE, encoding='utf-8-sig')
        video = self.source / 'source.mp4'
        video.write_bytes(b'fixture for metadata double')
        self.plan = {
            'source_edl': str(self.source / 'cuts.csv'), 'source_plan': str(self.source),
            'width': 320, 'height': 180, 'fps': 30, 'duration_us': 1_000_000,
            'video': [{'file': str(video), 'sha256': pack.sha(video), 'number': 1,
                       'speed': 1, 'start_us': 0, 'end_us': 1_000_000}],
            'audio': 'mix.wav', 'editable_title': 'text/zh/title.srt',
            'editable_subtitles': 'text/zh/captions.srt',
        }

    def build(self):
        (self.source / 'import-plan.json').write_text(json.dumps(self.plan), encoding='utf-8')
        with patch.object(pack, 'media_probe', return_value='metadata-fixture'), \
             patch.object(pack.subprocess, 'check_output', return_value=json.dumps(METADATA)), \
             redirect_stdout(io.StringIO()):
            return pack.build(self.source, self.out)

    def test_config_relative_probe_and_media_pin(self):
        binary = self.root / 'media tools' / 'ffprobe.exe'
        binary.parent.mkdir()
        binary.write_bytes(b'fixture, never executed')
        lock = {'files': {binary.name: pack.sha(binary)}}
        (self.root / 'media-toolchain.json').write_text(json.dumps(lock))
        config = {'media': {'ffprobe': 'media tools/ffprobe.exe'}}
        with patch.object(runtime_env, 'ROOT', self.root), patch.object(runtime_env, 'configuration', return_value=config):
            self.assertEqual(pack.media_probe(), binary.resolve())
            binary.write_bytes(b'changed')
            with self.assertRaisesRegex(ValueError, 'differs'):
                pack.media_probe()

    def test_cues_validate_clock_fields_and_caption_limit(self):
        path = self.source / 'temp.srt'
        for text in [CUE.replace('00:00:00', '00:00:60'), CUE.replace('00:00:00', '00:60:00'),
                     CUE.replace('合成字幕', 'x'*15), CUE.replace('合成字幕', ' ')]:
            path.write_text(text, encoding='utf-8')
            with self.assertRaises(ValueError):
                pack.cues(path, 4000_000_000)
        path.write_text(CUE.replace('合成字幕', '好'*14), encoding='utf-8')
        self.assertEqual(pack.cues(path, 1_000_000), 1)

    def test_nested_text_assets_survive_move_without_source_paths(self):
        report = self.build()
        moved = self.root / '可编辑 副本'
        self.out.rename(moved)
        raw = (moved / 'import-plan.json').read_text(encoding='utf-8')
        plan = json.loads(raw)
        self.assertNotIn(str(self.root), raw)
        self.assertNotIn('source_plan', plan)
        self.assertNotIn('source_edl', plan)
        self.assertEqual(plan['source_plan_sha256'], pack.sha(self.source / 'import-plan.json'))
        self.assertEqual(len(report['sha256']), 6)
        for rel, digest in report['sha256'].items():
            self.assertEqual(pack.sha(moved / rel), digest)
        self.assertEqual(pack.cues(moved / plan['editable_subtitles'], 1_000_000), 1)
        self.assertFalse(report['native_draft_registered'])

    def test_reject_duplicate_and_nonportable_assets_before_writing(self):
        for name in ['text/zh/title.srt', '../captions.srt', str(self.source / 'text/zh/captions.srt')]:
            self.plan['editable_subtitles'] = name
            with self.assertRaises(ValueError):
                self.build()
            self.assertFalse(self.out.exists())

    def test_reject_empty_or_fractional_sequence_before_writing(self):
        self.plan['video'][0]['end_us'] = 1_000_000.0
        with self.assertRaisesRegex(ValueError, 'integer'):
            self.build()
        self.plan['video'].clear()
        with self.assertRaisesRegex(ValueError, 'video segment'):
            self.build()
        self.assertFalse(self.out.exists())

    def test_existing_outputs_are_never_overwritten(self):
        self.out.mkdir()
        old = self.out / 'notes.txt'
        old.write_bytes(b'user notes')
        with self.assertRaisesRegex(ValueError, 'new output'):
            self.build()
        self.assertEqual(old.read_bytes(), b'user notes')
