import { QUESTION_BANK } from '../data/questions';

export function buildSingleFileHtml(): string {
  const serializedQuestions = JSON.stringify(QUESTION_BANK);

  return `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Little Panda Explorer — เกมผจญภัยภาษาจีนกับแพนด้าน้อย</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;700&family=Noto+Sans+Thai:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap');
    :root {
      --bg-top: #E3F5FF;
      --bg-bottom: #DCF5E4;
      --card: #FFFFFF;
      --text: #1B3328;
      --muted: #4D6B5D;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: 'Noto Sans Thai', 'Outfit', sans-serif;
      color: var(--text);
      background: linear-gradient(180deg, var(--bg-top) 0%, #EEFBF3 50%, var(--bg-bottom) 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 16px;
    }
    .font-zh { font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif; }
    .container { width: 100%; max-width: 980px; }
    .hud {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 12px; background: rgba(255,255,255,0.92); border: 2px solid #CBE5D2;
      border-radius: 20px; padding: 12px 20px; margin-bottom: 18px;
      box-shadow: 0 6px 18px rgba(27,51,40,0.06);
    }
    .hud-group { display: flex; align-items: center; gap: 14px; font-weight: 700; }
    .star-score { color: #B45309; font-size: 1.15rem; font-variant-numeric: tabular-nums; }
    .hearts { display: flex; gap: 4px; font-size: 1.25rem; }
    .heart-lost { opacity: 0.24; filter: grayscale(1); }
    .stage-grid {
      display: grid; grid-template-columns: 280px 1fr; gap: 20px; align-items: start;
    }
    @media (max-width: 820px) { .stage-grid { grid-template-columns: 1fr; } }
    .card {
      background: var(--card); border: 2px solid #CBE5D2; border-radius: 26px;
      padding: 24px; box-shadow: 0 10px 28px rgba(27,51,40,0.07);
    }
    .panda-box { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px; }
    .bubble {
      background: #FFFFFF; border: 2px solid #CBE5D2; border-radius: 18px;
      padding: 12px 16px; font-size: 0.95rem; font-weight: 600; line-height: 1.45;
      width: 100%;
    }
    .bubble.happy { background: #ECFDF5; border-color: #6EE7B7; color: #065F46; }
    .bubble.sad { background: #FFF1F2; border-color: #FDA4AF; color: #9F1239; }
    .sentence-box {
      background: #F4FBF6; border: 2px solid #CBE5D2; border-radius: 20px;
      padding: 20px; text-align: center; margin: 14px 0 18px;
    }
    .sentence-zh {
      font-size: clamp(1.45rem, 2.8vw, 2.05rem); font-weight: 700; line-height: 1.65;
      color: #132A1F;
    }
    .blank-slot {
      display: inline-block; min-width: 84px; padding: 2px 14px; margin: 0 4px;
      border-radius: 12px; border: 2px dashed #10B981; background: #FFFFFF; color: #059669;
    }
    .blank-slot.filled { border-style: solid; background: #D1FAE5; color: #065F46; }
    .pinyin-line { margin-top: 8px; color: var(--muted); font-size: 0.95rem; font-weight: 500; }
    .audio-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 14px; }
    .btn {
      cursor: pointer; border: none; border-radius: 14px; padding: 10px 18px;
      font-family: inherit; font-weight: 700; font-size: 0.95rem; transition: transform 0.12s ease;
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: #10B981; color: #FFFFFF; border-bottom: 4px solid #059669; }
    .btn-soft { background: #E0F2FE; color: #0369A1; border-bottom: 3px solid #7DD3FC; }
    .options-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    @media (max-width: 560px) { .options-grid { grid-template-columns: 1fr; } }
    .opt-wrap {
      display: flex; align-items: stretch; border-radius: 18px; overflow: hidden;
      border: 2px solid; border-bottom-width: 5px; transition: transform 0.12s ease, opacity 0.15s ease;
    }
    .opt-wrap:hover:not(.disabled) { transform: translateY(-2px); }
    .opt-wrap.disabled { opacity: 0.45; }
    .opt-A { background: #DCFCE7; border-color: #22C55E; color: #14532D; }
    .opt-B { background: #FFEDD5; border-color: #F97316; color: #7C2D12; }
    .opt-C { background: #E0F2FE; border-color: #0EA5E9; color: #0C4A6E; }
    .opt-D { background: #F3E8FF; border-color: #A855F7; color: #581C87; }
    .opt-main {
      flex: 1; background: transparent; border: none; color: inherit; cursor: pointer;
      display: flex; align-items: center; gap: 12px; padding: 14px 14px; text-align: left;
      font-family: inherit;
    }
    .opt-letter {
      width: 34px; height: 34px; border-radius: 10px; background: rgba(255,255,255,0.85);
      display: grid; place-items: center; font-weight: 800; flex-shrink: 0;
    }
    .opt-text { font-size: 1.15rem; font-weight: 700; }
    .opt-pinyin { font-size: 0.9rem; font-weight: 600; opacity: 0.88; }
    .opt-speak {
      background: rgba(255,255,255,0.65); border: none; border-left: 1px solid rgba(0,0,0,0.08);
      padding: 0 12px; cursor: pointer; font-size: 1.1rem;
    }
    .feedback {
      margin-top: 18px; border-radius: 18px; padding: 16px 20px; border: 2px solid;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
    }
    .feedback.ok { background: #ECFDF5; border-color: #34D399; color: #065F46; }
    .feedback.err { background: #FFF1F2; border-color: #FB7185; color: #9F1239; }
    .center-card { text-align: center; max-width: 680px; margin: 24px auto; }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <div class="container">
    <div id="hud" class="hud hidden">
      <div class="hud-group">
        <span id="hud-level">Level 1-1</span>
        <span>·</span>
        <span id="hud-progress">ข้อ 1/12</span>
      </div>
      <div class="hud-group">
        <span class="star-score">★ <span id="hud-score">0</span></span>
        <div id="hud-hearts" class="hearts" aria-label="พลังชีวิต 4 ดวง"></div>
      </div>
    </div>

    <div id="screen-title" class="card center-card">
      <div id="title-panda"></div>
      <h1 style="margin:8px 0 6px;font-size:1.9rem;">Little Panda Explorer</h1>
      <p style="margin:0 0 18px;color:#4D6B5D;font-weight:500;">การผจญภัยของแพนด้าน้อยนักสำรวจ · ภาษาจีนประถม (YCT 1-2)</p>
      <button class="btn btn-primary" style="font-size:1.15rem;padding:14px 32px;" onclick="startGame()">เริ่มผจญภัย</button>
    </div>

    <div id="screen-play" class="stage-grid hidden">
      <div class="card panda-box">
        <div id="play-bubble" class="bubble">มาช่วยกันเติมคำในช่องว่างให้ถูกต้องกันเถอะ!</div>
        <div id="play-panda"></div>
      </div>
      <div class="card">
        <div id="q-meta" style="font-size:0.88rem;font-weight:700;color:#4D6B5D;"></div>
        <div class="sentence-box">
          <div id="q-sentence" class="sentence-zh font-zh"></div>
          <div id="q-pinyin" class="pinyin-line"></div>
          <div class="audio-row">
            <button class="btn btn-soft" onclick="speakCurrentSentence()">🔊 ฟังเสียงประโยค</button>
            <button class="btn btn-soft" onclick="toggleHint()">💡 คำใบ้</button>
          </div>
          <div id="q-hint" class="hidden" style="margin-top:10px;font-size:0.9rem;color:#0369A1;font-weight:600;"></div>
        </div>
        <div id="options-grid" class="options-grid"></div>
        <div id="feedback-box" class="feedback hidden"></div>
      </div>
    </div>

    <div id="screen-end" class="card center-card hidden">
      <div id="end-panda"></div>
      <h2 id="end-title" style="margin:10px 0 8px;font-size:1.75rem;"></h2>
      <p id="end-desc" style="margin:0 0 18px;color:#4D6B5D;font-size:1.05rem;"></p>
      <div style="font-size:1.3rem;font-weight:800;color:#B45309;margin-bottom:20px;">คะแนนสะสม: ★ <span id="end-score">0</span></div>
      <button class="btn btn-primary" style="font-size:1.1rem;padding:12px 28px;" onclick="startGame()">เล่นใหม่อีกครั้ง</button>
    </div>
  </div>

  <script>
    const QUESTIONS = ${serializedQuestions};
    const ICON_MAP = {
      walk: '🚶', sleep: '😴', write: '✍️', bath: '🛁', backpack: '🎒', milk: '🥛',
      apple: '🍎', chair: '🪑', cooking: '🍳', swim: '🏊', sing: '🎵', soccer: '⚽',
      hospital: '🏥', shop: '🏪', school: '🏫', zoo: '🦁', dog: '🐶', fish: '🐟',
      cat: '🐱', bird: '🐦', grass: '🌿', bamboo: '🎍', carrot: '🥕', fly: '🕊️',
      run: '🏃', book: '📖', bread: '🍞', watermelon: '🍉', egg: '🥚', rice: '🍚',
      tea: '🍵', pencil: '✏️', eat: '🍽️', market: '🛒', flower: '🌸', shirt: '👕',
      sun: '☀️', water: '💧', stars: '🌟', sunbathe: '🌞', breakfast: '🍳'
    };
    let idx = 0, score = 0, hearts = 4, solved = false, triedWrong = new Set();

    function pandaSvg(mood) {
      const eyes = (mood === 'happy' || mood === 'victory')
        ? '<path d="M80 92 Q87 83 94 92" stroke="#FFF" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M126 92 Q133 83 140 92" stroke="#FFF" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
        : (mood === 'sad')
        ? '<path d="M80 86 L93 96 M93 86 L80 96 M127 86 L140 96 M140 86 L127 96" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>'
        : '<circle cx="88" cy="91" r="6" fill="#FFF"/><circle cx="90" cy="89" r="3" fill="#1E293B"/><circle cx="132" cy="91" r="6" fill="#FFF"/><circle cx="130" cy="89" r="3" fill="#1E293B"/>';
      const mouth = (mood === 'happy' || mood === 'victory')
        ? '<path d="M99 112 Q110 126 121 112 Z" fill="#FB7185" stroke="#1E293B" stroke-width="2.5"/>'
        : (mood === 'sad')
        ? '<path d="M100 120 Q110 112 120 120" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>'
        : '<path d="M101 113 Q105.5 118 110 113 Q114.5 118 119 113" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>';
      return '<svg viewBox="0 0 220 220" width="160" height="160">'
        + '<ellipse cx="110" cy="200" rx="50" ry="9" fill="#A7D7B8" opacity="0.55"/>'
        + '<ellipse cx="110" cy="158" rx="46" ry="40" fill="#FFF" stroke="#1E293B" stroke-width="3.5"/>'
        + '<path d="M84 134 Q110 148 136 134 L126 152 Q110 158 94 152 Z" fill="#F97316" stroke="#1E293B" stroke-width="2.5"/>'
        + '<circle cx="64" cy="64" r="19" fill="#27303F" stroke="#1E293B" stroke-width="3"/>'
        + '<circle cx="156" cy="64" r="19" fill="#27303F" stroke="#1E293B" stroke-width="3"/>'
        + '<ellipse cx="110" cy="96" rx="52" ry="44" fill="#FFF" stroke="#1E293B" stroke-width="3.5"/>'
        + '<ellipse cx="75" cy="110" rx="9" ry="5" fill="#FDA4AF" opacity="0.75"/>'
        + '<ellipse cx="145" cy="110" rx="9" ry="5" fill="#FDA4AF" opacity="0.75"/>'
        + '<ellipse cx="87" cy="92" rx="15" ry="18" transform="rotate(-14 87 92)" fill="#27303F"/>'
        + '<ellipse cx="133" cy="92" rx="15" ry="18" transform="rotate(14 133 92)" fill="#27303F"/>'
        + eyes + '<ellipse cx="110" cy="104" rx="7" ry="4.8" fill="#1E293B"/>' + mouth
        + '<path d="M72 56 C74 30, 146 30, 148 56 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>'
        + '<ellipse cx="110" cy="58" rx="52" ry="10" fill="#FCD34D" stroke="#1E293B" stroke-width="3"/>'
        + '</svg>';
    }

    document.getElementById('title-panda').innerHTML = pandaSvg('idle');

    function speakText(text) {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }

    function speakCurrentSentence() {
      const q = QUESTIONS[idx];
      const correctOpt = q.options.find(o => o.isCorrect);
      const text = solved && correctOpt
        ? q.beforeBlank + correctOpt.hanzi + q.afterBlank
        : q.beforeBlank + ' ... ' + q.afterBlank;
      speakText(text);
    }

    function toggleHint() {
      document.getElementById('q-hint').classList.toggle('hidden');
    }

    function renderHud() {
      const q = QUESTIONS[idx];
      document.getElementById('hud-level').textContent = q.levelCode + ' · ' + q.stageTitle;
      document.getElementById('hud-progress').textContent = 'ข้อ ' + (idx + 1) + '/' + QUESTIONS.length;
      document.getElementById('hud-score').textContent = String(score);
      let h = '';
      for (let i = 0; i < 4; i++) {
        h += '<span class="' + (i < hearts ? '' : 'heart-lost') + '">❤️</span>';
      }
      document.getElementById('hud-hearts').innerHTML = h;
    }

    function startGame() {
      idx = 0; score = 0; hearts = 4; solved = false; triedWrong = new Set();
      document.getElementById('screen-title').classList.add('hidden');
      document.getElementById('screen-end').classList.add('hidden');
      document.getElementById('hud').classList.remove('hidden');
      document.getElementById('screen-play').classList.remove('hidden');
      renderQuestion();
    }

    function renderQuestion() {
      const q = QUESTIONS[idx];
      solved = false;
      triedWrong = new Set();
      renderHud();
      document.getElementById('play-panda').innerHTML = pandaSvg('idle');
      const bubble = document.getElementById('play-bubble');
      bubble.className = 'bubble';
      bubble.textContent = 'มาช่วยกันเลือกคำศัพท์เติมในช่องว่างกันเถอะ!';
      document.getElementById('q-meta').textContent = q.levelCode + ' · หมวด ' + q.category;

      const correctOpt = q.options.find(o => o.isCorrect);
      document.getElementById('q-sentence').innerHTML =
        q.beforeBlank + '<span id="blank-span" class="blank-slot">[ ? ]</span>' + q.afterBlank;
      document.getElementById('q-pinyin').textContent = q.blankedPinyin;
      const hintEl = document.getElementById('q-hint');
      hintEl.textContent = q.hintThai;
      hintEl.classList.add('hidden');

      const fb = document.getElementById('feedback-box');
      fb.className = 'feedback hidden';
      fb.innerHTML = '';

      const grid = document.getElementById('options-grid');
      grid.innerHTML = '';
      q.options.forEach((opt) => {
        const wrap = document.createElement('div');
        wrap.className = 'opt-wrap opt-' + opt.letter;
        wrap.id = 'opt-' + opt.letter;

        const mainBtn = document.createElement('button');
        mainBtn.className = 'opt-main';
        mainBtn.innerHTML = '<span class="opt-letter">' + opt.letter + '</span>'
          + '<span style="font-size:1.65rem;line-height:1;">' + (ICON_MAP[opt.icon] || '🌿') + '</span>'
          + '<div><div class="opt-text font-zh">' + opt.hanzi + '</div>'
          + '<div class="opt-pinyin">(' + opt.pinyin + ')</div></div>';
        mainBtn.onclick = () => chooseOption(opt);

        const speakBtn = document.createElement('button');
        speakBtn.className = 'opt-speak';
        speakBtn.title = 'ฟังเสียงคำศัพท์';
        speakBtn.textContent = '🔊';
        speakBtn.onclick = (e) => { e.stopPropagation(); speakText(opt.hanzi); };

        wrap.appendChild(mainBtn);
        wrap.appendChild(speakBtn);
        grid.appendChild(wrap);
      });
    }

    function chooseOption(opt) {
      if (solved || triedWrong.has(opt.letter)) return;
      const q = QUESTIONS[idx];
      const fb = document.getElementById('feedback-box');
      const bubble = document.getElementById('play-bubble');

      if (opt.isCorrect) {
        solved = true;
        score += triedWrong.size === 0 ? 15 : 10;
        renderHud();
        const blank = document.getElementById('blank-span');
        blank.textContent = opt.hanzi;
        blank.classList.add('filled');
        document.getElementById('q-pinyin').textContent = q.sentencePinyin;
        document.getElementById('play-panda').innerHTML = pandaSvg('happy');
        bubble.className = 'bubble happy';
        bubble.textContent = 'เย้! เก่งมากเลย! ถูกต้องแล้ว!';
        fb.className = 'feedback ok';
        fb.innerHTML = '<div><strong>เก่งมาก! ถูกต้อง!</strong><br/>ความหมาย: ' + q.thaiMeaning + '</div>'
          + '<button class="btn btn-primary" onclick="nextQuestion()">'
          + (idx + 1 < QUESTIONS.length ? 'ข้อถัดไป →' : 'ดูสรุปผลคะแนน') + '</button>';
        speakText(q.beforeBlank + opt.hanzi + q.afterBlank);
      } else {
        triedWrong.add(opt.letter);
        hearts = Math.max(0, hearts - 1);
        renderHud();
        document.getElementById('opt-' + opt.letter).classList.add('disabled');
        document.getElementById('play-panda').innerHTML = pandaSvg('sad');
        bubble.className = 'bubble sad';
        bubble.textContent = 'อุ๊ย! ลองดูใหม่อีกทีนะ แพนด้าน้อยเอาใจช่วยอยู่!';
        fb.className = 'feedback err';
        fb.innerHTML = '<div><strong>ยังไม่ถูกนะ (-1 หัวใจ)</strong><br/>' + (opt.wrongReason || '') + '</div>';
        if (hearts === 0) {
          setTimeout(() => showEnd(false), 900);
        }
      }
    }

    function nextQuestion() {
      if (idx + 1 < QUESTIONS.length) {
        idx++;
        renderQuestion();
      } else {
        showEnd(true);
      }
    }

    function showEnd(won) {
      document.getElementById('hud').classList.add('hidden');
      document.getElementById('screen-play').classList.add('hidden');
      document.getElementById('screen-end').classList.remove('hidden');
      document.getElementById('end-panda').innerHTML = pandaSvg(won ? 'victory' : 'sad');
      document.getElementById('end-title').textContent = won
        ? 'ภารกิจสำเร็จ! เยี่ยมยอดมาก!'
        : 'หมดพลังใจแล้ว มาลองใหม่กันนะ!';
      document.getElementById('end-desc').textContent = won
        ? 'เธอช่วยแพนด้าน้อยนักสำรวจผ่านครบทั้ง 12 ด่านแล้ว'
        : 'ไม่เป็นไรนะ ลองฟังเสียงอ่านและคำใบ้แล้วเริ่มใหม่อีกครั้ง';
      document.getElementById('end-score').textContent = String(score);
    }
  </script>
</body>
</html>`;
}

export function downloadSingleFileHtml() {
  const html = buildSingleFileHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'little-panda-explorer.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
