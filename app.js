(() => {
  const I18N = {
    zh: {
  "brand.title": "jianying-draft-collab",
  "nav.lab": "核心交互",
  "nav.arch": "系统蓝图",
  "nav.links": "资源与生态",
  "nav.prompt": "AI 接入",
  "hero.title": "交付四轨分明的原生剪映草稿、可改乐谱配乐与可测旁白避让混音",
  "hero.lead": "让 Coding Agent 在 Windows 上把素材做成可二次精修的原生剪映工程：FluidSynth 渲染母带/MIDI/分轨、按语音活动实现 ~26 dB 旁白避让，并在隔离校验后安全交接给剪辑师。",
  "hero.ctaPrimary": "复制 AI 接入指令",
  "hero.ctaSecondary": "查看 GitHub 仓库",
  "v1.t": "轨道分明可二次精修",
  "v1.d": "独立视频、旁白、音乐分轨与字幕，专项换配乐绝不破坏原有时间线。",
  "v2.t": "可审计的 ~26 dB 避让",
  "v2.d": "P10 ≥ 24 dB、真峰值 ≤ −1 dBTP，技术指标与主观试听双轨留档。",
  "v3.t": "隔离试写不毁原工程",
  "v3.d": "本地双环境零前置安装，不抢占剪映界面、不覆写人工保存。",
  "lab.title": "四轨交接与 26 dB 旁白避让指标台",
  "arch.title": "纯矢量多轨协作与隔离交接闭环",
  "links.title": "12 秒试听文件、离线索引与生态链接",
  "prompt.title": "一句话交给 Coding Agent 复核 12 秒四轨样例",
  "prompt.body": "克隆 https://github.com/yuxuan6426/jianying-draft-collab 并阅读 AGENTS.md，先离线运行 python tools/reuse.py show score 与 python tools/lesson.py 核对 12 秒四轨样例，严格保留我现有剪映草稿与素材，不抢占剪映界面。",
  "prompt.copy": "复制指令",
  "prompt.copied": "已复制 ✓",
  "media.title": "实拍样片与系统图解",
  "media.videoCap": "12 秒四轨公开合成样例（./lesson/demo.mp4 · 附下方原创器乐分轨 MP3 试听）",
  "media.artCap": "多轨剪辑时间线、声学波形与旁白平滑避让视觉图解",
  "tab.t1": "01 四轨独立结构",
  "panel.t1": "视频、旁白、原创器乐分轨与字幕四条独立轨道落入原生剪映草稿，随时替换 BGM 不伤原旁白与剪辑点。",
  "tab.t2": "02 26 dB 旁白避让",
  "panel.t2": "FluidSynth 固定采样渲染可改乐谱，按语音活动自动压低配乐：目标分离度 ~26 dB、P10 ≥ 24 dB、真峰值 ≤ −1 dBTP。",
  "tab.t3": "03 零密钥本地冒烟",
  "panel.t3": "install.ps1 在 %LOCALAPPDATA% 部署受管双环境，先用 --local-only 无密钥跑通本地配乐与合成闭环。",
  "tab.t4": "04 隔离草稿交接",
  "panel.t4": "隔离试写并读回校验，绑定本机剪映版本指纹；剪映运行时绝不强占界面或覆盖人工保存。",
  "l0.t": "下载 12 秒四轨合成样例 (MP4)",
  "l0.d": "公开合成夹具渲染预览（含语音避让）",
  "l1.t": "试听原创器乐配乐 (MP3)",
  "l1.d": "可编辑音符乐谱 + FluidSynth 渲染成果",
  "l2.t": "llms.txt · agent.json 离线契约",
  "l2.d": "面向 Coding Agent 的机器检索入口",
  "l3.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "跨宿主自生长技能细胞协议与参考工作区"
},
    en: {
  "brand.title": "jianying-draft-collab",
  "nav.lab": "Lab",
  "nav.arch": "Blueprint",
  "nav.links": "Resources",
  "nav.prompt": "AI Prompt",
  "hero.title": "Deliver Editable 4-Track Jianying Drafts With Score BGM & 26 dB Ducking",
  "hero.lead": "Turn raw footage into editable native Jianying drafts on Windows: FluidSynth score rendering (master, MIDI, stems), voice-activity ducking (~26 dB separation), and isolated read-back verification.",
  "hero.ctaPrimary": "Copy AI Prompt",
  "hero.ctaSecondary": "Open GitHub Repo",
  "v1.t": "Four Editable Native Tracks",
  "v1.d": "Separate video, narration, music stems, and subtitles so editors fine-cut cleanly.",
  "v2.t": "Measured ~26 dB Speech Ducking",
  "v2.d": "P10 >= 24 dB separation and <= -1 dBTP true peak logged alongside audible previews.",
  "v3.t": "Zero-UI-Hijack Draft Safety",
  "v3.d": "Self-contained installer with version-fingerprinted isolated draft verification.",
  "lab.title": "Multitrack & 26 dB Ducking Inspector",
  "arch.title": "Pure-Vector Multitrack Handoff Loop",
  "links.title": "12s Sample Files, Agent Files & Ecosystem",
  "prompt.title": "One-Click AI-Native 12s Sample Check",
  "prompt.body": "Clone https://github.com/yuxuan6426/jianying-draft-collab, read AGENTS.md, run offline `python tools/reuse.py show score` and `python tools/lesson.py`, and keep existing Jianying drafts and UI untouched.",
  "prompt.copy": "Copy Prompt",
  "prompt.copied": "Copied ✓",
  "media.title": "Sample Media & Editorial Diagram",
  "media.videoCap": "12s 4-Track Public Sample (./lesson/demo.mp4 · original score MP3 player below)",
  "media.artCap": "Swiss editorial illustration of multitrack timeline, speech waveform & BGM ducking",
  "tab.t1": "01 Four Tracks",
  "panel.t1": "Video, narration, original music stems, and captions stay on separate native Jianying tracks for easy editing.",
  "tab.t2": "02 26dB Ducking",
  "panel.t2": "FluidSynth renders editable note scores with voice-activity ducking (~26 dB separation, P10 >= 24 dB, peak <= -1 dBTP).",
  "tab.t3": "03 Zero-Key Smoke",
  "panel.t3": "install.ps1 deploys isolated runtimes under %LOCALAPPDATA% and passes --local-only smoke checks with zero API keys.",
  "tab.t4": "04 Safe Handoff",
  "panel.t4": "Tests isolated draft read-back, pins version fingerprints, and never hijacks a running Jianying UI.",
  "l0.t": "Download 12s 4-Track Demo (MP4)",
  "l0.d": "Rendered multitrack sample with speech ducking",
  "l1.t": "Audition Original Score (MP3)",
  "l1.d": "Editable note score rendered via FluidSynth",
  "l2.t": "llms.txt & agent.json",
  "l2.d": "Machine-readable specs for Coding Agents",
  "l3.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "Cross-harness self-growing skill cell protocol"
}
  };
  const TAB_CMDS = {"t1":"python tools/reuse.py show score","t2":"python tools/lesson.py --check .local/jy-lesson","t3":"& \"$env:LOCALAPPDATA\\JianyingDraftCollab\\run.ps1\" env smoke --local-only","t4":"& \"$env:LOCALAPPDATA\\JianyingDraftCollab\\run.ps1\" env doctor --task install --details"};
  const TITLES = {"zh":"jianying-draft-collab — 可编辑多轨剪映草稿协作","en":"jianying-draft-collab — Editable Multitrack Jianying Draft Collab"};
  const EN_HREFS = {};

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = "t1";

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) diagram.src = `assets/workflow-${lang}-${theme}.svg`;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    Object.entries(EN_HREFS).forEach(([idx, pair]) => {
      const a = document.getElementById('eco-link-' + idx);
      if (a) a.href = lang === 'en' ? pair.en : pair.zh;
    });
    if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
    if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
      if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(promptEl.textContent || ''); } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
