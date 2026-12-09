const MODEL_NAME = 'gemini-3.5-flash-lite';

// Đủ 46 chữ Hiragana cơ bản
const ALL_HIRAGANA = [
  // Nhóm 1 (5 chữ)
  { char: 'あ', romaji: 'a', tip: 'Đọc rõ /a/. 3 nét: ngang trên, dọc cong cắt xuống, vòng lớn bên phải.' },
  { char: 'い', romaji: 'i', tip: 'Đọc /i/. 2 nét đứng gần nhau, nét trái hơi dài hơn.' },
  { char: 'う', romaji: 'u', tip: 'Đọc /u/ thả lỏng môi. Nét nhỏ trên + nét cong lớn bên dưới.' },
  { char: 'え', romaji: 'e', tip: 'Đọc /e/. Nét nhỏ trên + nét uốn zíc-zắc bên dưới.' },
  { char: 'お', romaji: 'o', tip: 'Đọc /o/ tròn môi. Giống あ nhưng có nét chấm tách rời bên phải.' },

  // Nhóm 2 (5 chữ)
  { char: 'か', romaji: 'ka', tip: 'Đọc /ka/. Nét cong móc + nét dọc cắt + dấu phẩy nhỏ bên phải.' },
  { char: 'き', romaji: 'ki', tip: 'Đọc /ki/. Hai nét ngang + nét dọc cắt + nét móc cong ở dưới (dạng viết tay tách nét).' },
  { char: 'く', romaji: 'ku', tip: 'Đọc /ku/ (môi ít chu). 1 nét gập góc nhọn như chiếc mỏ chim.' },
  { char: 'け', romaji: 'ke', tip: 'Đọc /ke/. Nét dọc cong + nét ngang + nét dọc kéo xuống.' },
  { char: 'こ', romaji: 'ko', tip: 'Đọc /ko/. Hai nét hơi cong xếp trên và dưới.' },

  // Nhóm 3 (5 chữ)
  { char: 'さ', romaji: 'sa', tip: 'Đọc /sa/. Nét ngang + nét dọc cắt + nét uốn móc ở dưới.' },
  { char: 'し', romaji: 'shi', tip: 'Đọc /shi/ (nhẹ giữa "si" và "sì"). 1 nét cong dài uốn sang phải.' },
  { char: 'す', romaji: 'su', tip: 'Đọc /su/. Nét ngang + nét dọc kéo xuống tạo vòng nhỏ rồi hất sang trái.' },
  { char: 'せ', romaji: 'se', tip: 'Đọc /se/. Nét ngang + nét dọc + nét dọc cong móc ở dưới.' },
  { char: 'そ', romaji: 'so', tip: 'Đọc /so/. 1 nét lượn zíc-zắc liền mạch.' },

  // Nhóm 4 (5 chữ)
  { char: 'た', romaji: 'ta', tip: 'Đọc /ta/. Giống か nhưng phần bên phải là hai nét nhỏ thay vì dấu phẩy.' },
  { char: 'ち', romaji: 'chi', tip: 'Đọc /chi/ (nhẹ như "chi"). Nét ngang trên + nét kéo xuống cong sang trái.' },
  { char: 'つ', romaji: 'tsu', tip: 'Đọc /tsu/. 1 nét cong uốn từ trái sang phải (dạng nhỏ っ là âm ngắt).' },
  { char: 'て', romaji: 'te', tip: 'Đọc /te/. 1 nét ngang hơi lượn rồi cong xuống.' },
  { char: 'と', romaji: 'to', tip: 'Đọc /to/. Nét dọc ngắn + nét uốn cong ôm sang phải.' },

  // Nhóm 5 (5 chữ)
  { char: 'な', romaji: 'na', tip: 'Đọc /na/. Nét ngang + nét dọc cắt + phần đuôi uốn móc bên phải.' },
  { char: 'に', romaji: 'ni', tip: 'Đọc /ni/. Nét dọc bên trái + hai nét ngang nối sang bên phải.' },
  { char: 'ぬ', romaji: 'nu', tip: 'Đọc /nu/. Nét chéo cắt xuống + vòng cuộn và móc đuôi.' },
  { char: 'ね', romaji: 'ne', tip: 'Đọc /ne/. Nét dọc + đường lượn vòng sang phải rồi cuộn móc.' },
  { char: 'の', romaji: 'no', tip: 'Đọc /no/. 1 nét cong vòng mềm mại như dải ruy-băng.' },

  // Nhóm 6 (5 chữ)
  { char: 'は', romaji: 'ha', tip: 'Đọc /ha/. Nét dọc bên trái + nét ngang + vòng cong bên phải.' },
  { char: 'ひ', romaji: 'hi', tip: 'Đọc /hi/. 1 nét cong mở rộng sang phải rồi uốn xuống.' },
  { char: 'ふ', romaji: 'fu', tip: 'Đọc /fu/ (thổi nhẹ hơi giữa f và h, không cắn môi mạnh). 4 nét nhỏ.' },
  { char: 'へ', romaji: 'he', tip: 'Đọc /he/. 1 nét gập góc lên rồi xuống như mái nhà.' },
  { char: 'ほ', romaji: 'ho', tip: 'Đọc /ho/. Giống は nhưng có thêm một nét ngang ngắn ở trên.' },

  // Nhóm 7 (5 chữ)
  { char: 'ま', romaji: 'ma', tip: 'Đọc /ma/. Hai nét ngang + nét dọc cắt rồi uốn vòng ở dưới.' },
  { char: 'み', romaji: 'mi', tip: 'Đọc /mi/. Nét trên lượn xuống + nét dưới uốn cong vòng lên.' },
  { char: 'む', romaji: 'mu', tip: 'Đọc /mu/. Nét ngang + vòng cuộn dưới + nét chấm nhỏ bên phải.' },
  { char: 'め', romaji: 'me', tip: 'Đọc /me/. Nét chéo cắt xuống + vòng cong vắt chéo đuôi.' },
  { char: 'も', romaji: 'mo', tip: 'Đọc /mo/. Nét cong dọc + hai nét ngang cắt qua.' },

  // Nhóm 8 (3 chữ)
  { char: 'や', romaji: 'ya', tip: 'Đọc /ya/. Nét cong uốn sang phải + nét chéo + nét dọc cắt xuống.' },
  { char: 'ゆ', romaji: 'yu', tip: 'Đọc /yu/. Nét cong uốn vào trong + nét dọc kéo xuống.' },
  { char: 'よ', romaji: 'yo', tip: 'Đọc /yo/. Nét dọc + nét ngang + vòng cong khép bên dưới.' },

  // Nhóm 9 (5 chữ)
  { char: 'ら', romaji: 'ra', tip: 'Đọc /ra/ (lưỡi chạm nhẹ vòm trên, gần âm r/l nhẹ). Nét nhỏ trên + vòng cong dưới.' },
  { char: 'り', romaji: 'ri', tip: 'Đọc /ri/. Hai nét dọc, nét bên phải kéo dài và uốn móc.' },
  { char: 'る', romaji: 'ru', tip: 'Đọc /ru/. 1 nét uốn cong rồi cuộn vòng tròn ở cuối.' },
  { char: 'れ', romaji: 're', tip: 'Đọc /re/. Nét dọc + nét lượn uốn lên và hất nhẹ ở cuối.' },
  { char: 'ろ', romaji: 'ro', tip: 'Đọc /ro/. Giống る nhưng dừng lại ở cuối, không cuộn vòng tròn.' },

  // Nhóm 10 (3 chữ cuối: わ, を, ん)
  { char: 'わ', romaji: 'wa', tip: 'Đọc /wa/. Nét dọc + đường cong rộng sang phải.' },
  { char: 'を', romaji: 'wo (o)', tip: 'Đọc /o/ (thường dùng làm trợ từ). Nét ngang + nét dọc + nét vòng cong.' },
  { char: 'ん', romaji: 'n', tip: 'Đọc /n/ (âm mũi khép miệng/ngân nhẹ, không đứng đầu từ). 1 nét lượn mềm.' }
];

// Kho từ vựng mẫu (cùng nút AI sinh thêm từ từ đúng nhóm chữ bạn đang chọn)
let WORDS = [
  { jp: 'あい', romaji: 'ai', meaning: 'tình yêu' },
  { jp: 'いい', romaji: 'ii', meaning: 'tốt / ổn' },
  { jp: 'うえ', romaji: 'ue', meaning: 'phía trên' },
  { jp: 'あお', romaji: 'ao', meaning: 'màu xanh' },
  { jp: 'えき', romaji: 'eki', meaning: 'nhà ga' },
  { jp: 'かい', romaji: 'kai', meaning: 'vỏ sò / lần' },
  { jp: 'きく', romaji: 'kiku', meaning: 'nghe / hoa cúc' },
  { jp: 'ここ', romaji: 'koko', meaning: 'chỗ này' },
  { jp: 'すき', romaji: 'suki', meaning: 'thích' },
  { jp: 'sushi', romaji: 'sushi', meaning: 'sushi (viết すし)' },
  { jp: 'すし', romaji: 'sushi', meaning: 'sushi' },
  { jp: 'つき', romaji: 'tsuki', meaning: 'mặt trăng' },
  { jp: 'てき', romaji: 'teki', meaning: 'đối thủ' },
  { jp: 'なに', romaji: 'nani', meaning: 'cái gì' },
  { jp: 'ねこ', romaji: 'neko', meaning: 'mèo' },
  { jp: 'はな', romaji: 'hana', meaning: 'hoa / mũi' },
  { jp: 'ひと', romaji: 'hito', meaning: 'người' },
  { jp: 'ほし', romaji: 'hoshi', meaning: 'ngôi sao' },
  { jp: 'まち', romaji: 'machi', meaning: 'thị trấn / phố' },
  { jp: 'みみ', romaji: 'mimi', meaning: 'tai' },
  { jp: 'やま', romaji: 'yama', meaning: 'núi' },
  { jp: 'ゆき', romaji: 'yuki', meaning: 'tuyết' },
  { jp: 'よる', romaji: 'yoru', meaning: 'ban đêm' },
  { jp: 'そら', romaji: 'sora', meaning: 'bầu trời' },
  { jp: 'うみ', romaji: 'umi', meaning: 'biển' },
  { jp: 'いぬ', romaji: 'inu', meaning: 'chó' },
  { jp: 'ほん', romaji: 'hon', meaning: 'sách' },
  { jp: 'ぱん', romaji: 'pan', meaning: 'bánh mì' },
  { jp: 'さくら', romaji: 'sakura', meaning: 'hoa anh đào' },
  { jp: 'りんご', romaji: 'ringo', meaning: 'táo' }
];

// Chia 46 chữ thành các gói 5 chữ/ngày + gói "Tất cả"
const GROUP_SIZE = 5;
const GROUPS = [];
for (let i = 0; i < ALL_HIRAGANA.length; i += GROUP_SIZE) {
  const slice = ALL_HIRAGANA.slice(i, i + GROUP_SIZE);
  const dayNum = GROUPS.length + 1;
  GROUPS.push({
    id: `day-${dayNum}`,
    label: `Ngày ${dayNum} (${slice.map((x) => x.char).join('')})`,
    chars: slice
  });
}
GROUPS.push({
  id: 'all',
  label: `Tất cả (${ALL_HIRAGANA.length} chữ)`,
  chars: ALL_HIRAGANA
});

const state = {
  groupIndex: 0,
  charIndex: 0,
  isFlipped: false,
  gameLevel: 1,
  score: 0,
  showGuide: true,
  apiKey: '',
  timerId: null,
  seenChars: new Set()
};

function getActiveChars() {
  return GROUPS[state.groupIndex].chars;
}

function getCurrentCharObj() {
  const list = getActiveChars();
  if (state.charIndex >= list.length) state.charIndex = 0;
  return list[state.charIndex];
}

function saveProgress() {
  try {
    localStorage.setItem('jp_46_seen', JSON.stringify(Array.from(state.seenChars)));
    localStorage.setItem('jp_46_group', String(state.groupIndex));
  } catch (e) {}
}

function loadProgress() {
  try {
    const seen = JSON.parse(localStorage.getItem('jp_46_seen') || '[]');
    state.seenChars = new Set(seen);
    const grp = Number(localStorage.getItem('jp_46_group') || '0');
    if (grp >= 0 && grp < GROUPS.length) state.groupIndex = grp;
  } catch (e) {}
}

function markSeen(ch) {
  state.seenChars.add(ch);
  saveProgress();
  updateProgressBadge();
}

function updateProgressBadge() {
  document.getElementById('progressBadge').textContent =
    `Đã xem: ${state.seenChars.size} / ${ALL_HIRAGANA.length} chữ`;
}

function showToast(msg) {
  const el = document.getElementById('toastBanner');
  document.getElementById('toastMessage').textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2800);
}

function speakJP(text, rate = 0.9) {
  if (!text || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = rate;
  window.speechSynthesis.speak(u);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// --- NHÓM NGÀY & DANH SÁCH CHỮ ---
function renderGroups() {
  const wrap = document.getElementById('groupSelector');
  wrap.innerHTML = '';

  GROUPS.forEach((g, idx) => {
    const active = idx === state.groupIndex;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
      active
        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
        : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700'
    }`;
    btn.textContent = g.label;
    btn.onclick = () => {
      state.groupIndex = idx;
      state.charIndex = 0;
      state.isFlipped = false;
      saveProgress();
      renderGroups();
      renderCharList();
      renderFlashcard();
      renderGame();
      redrawCanvas();
    };
    wrap.appendChild(btn);
  });
}

function renderCharList() {
  const wrap = document.getElementById('charList');
  wrap.innerHTML = '';
  const list = getActiveChars();

  list.forEach((item, idx) => {
    const active = idx === state.charIndex;
    const seen = state.seenChars.has(item.char);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `relative flex flex-col items-center justify-center rounded-xl border py-2.5 transition ${
      active
        ? 'border-amber-400 bg-amber-500/15 text-amber-300'
        : 'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-slate-700'
    }`;
    btn.innerHTML = `
      ${seen ? '<span class="absolute right-1.5 top-1 text-[10px] text-emerald-400">✓</span>' : ''}
      <span class="jp-char text-2xl font-bold">${item.char}</span>
      <span class="font-mono text-[11px] text-slate-400">${item.romaji}</span>
    `;
    btn.onclick = () => {
      state.charIndex = idx;
      state.isFlipped = false;
      markSeen(item.char);
      renderCharList();
      renderFlashcard();
      redrawCanvas();
    };
    wrap.appendChild(btn);
  });
}

function renderFlashcard() {
  const c = getCurrentCharObj();
  markSeen(c.char);
  document.getElementById('fcFrontChar').textContent = c.char;
  document.getElementById('fcBackRomaji').textContent = `/${c.romaji}/ — ${c.char}`;
  document.getElementById('fcBackTip').textContent = c.tip;
  document.getElementById('flashcardInner').classList.toggle('is-flipped', state.isFlipped);
}

// --- TRÒ CHƠI 4 CẤP ĐỘ ---
const GAME_HEADINGS = {
  1: 'Lv.1: Lật thẻ nối cặp chữ cái — cách đọc',
  2: 'Lv.2: Nghe âm / nhìn cách đọc chọn chữ cái',
  3: 'Lv.3: Ghép chữ cái thành từ vựng',
  4: 'Lv.4: Phản xạ nhanh (6 giây)'
};

function addScore(pts) {
  state.score = Math.max(0, state.score + pts);
  document.getElementById('scoreBadge').textContent = `Điểm: ${state.score}`;
}

function clearTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function setGameFeedback(msg, type = 'neutral') {
  const el = document.getElementById('gameFeedback');
  el.textContent = msg;
  el.className = 'text-xs leading-relaxed ' + (
    type === 'ok' ? 'text-emerald-300 font-medium' :
    type === 'err' ? 'text-rose-300 font-medium' :
    'text-slate-300'
  );
}

function renderGame() {
  clearTimer();
  document.getElementById('gameLevelHeading').textContent = GAME_HEADINGS[state.gameLevel];
  setGameFeedback('Bắt đầu lượt chơi.');

  const arena = document.getElementById('gameArena');
  arena.innerHTML = '';

  const activeChars = getActiveChars();
  // Pool lựa chọn trắc nghiệm/phản xạ: lấy trong nhóm hiện tại, nếu ít hơn 5 chữ thì bù thêm từ toàn bảng cho đủ 5 ô
  const choicePool = activeChars.length >= 5
    ? shuffle(activeChars).slice(0, 5)
    : shuffle([...activeChars, ...shuffle(ALL_HIRAGANA.filter((x) => !activeChars.some((a) => a.char === x.char))).slice(0, 5 - activeChars.length)]);

  // Lv.1: Lật thẻ nối cặp
  if (state.gameLevel === 1) {
    const pick = shuffle(activeChars).slice(0, Math.min(4, activeChars.length));
    const cards = shuffle(
      pick.flatMap((c, i) => [
        { pairId: i, label: c.char, isJp: true, speak: c.char },
        { pairId: i, label: `/${c.romaji}/`, isJp: false, speak: c.char }
      ])
    );

    let firstIdx = null;
    let locked = false;
    let matchedCount = 0;

    arena.innerHTML = `<div id="pairGrid" class="grid grid-cols-4 gap-2.5"></div>`;
    const grid = document.getElementById('pairGrid');

    cards.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.revealed = '0';
      btn.dataset.matched = '0';
      btn.className = 'flex h-20 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 font-mono text-sm font-bold text-slate-400 transition hover:border-amber-400/60';
      btn.textContent = '?';

      const reveal = (show) => {
        btn.dataset.revealed = show ? '1' : '0';
        btn.textContent = show ? card.label : '?';
        btn.className = show
          ? `${card.isJp ? 'jp-char text-2xl' : 'font-mono text-base'} flex h-20 items-center justify-center rounded-xl border border-amber-400 bg-amber-500/15 font-bold text-amber-200 transition`
          : 'flex h-20 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 font-mono text-sm font-bold text-slate-400 transition hover:border-amber-400/60';
      };

      btn.onclick = () => {
        if (locked || btn.dataset.matched === '1' || btn.dataset.revealed === '1') return;
        reveal(true);
        speakJP(card.speak, 0.9);

        if (firstIdx === null) {
          firstIdx = idx;
        } else {
          const prevBtn = grid.children[firstIdx];
          const prevCard = cards[firstIdx];
          if (prevCard.pairId === card.pairId) {
            prevBtn.dataset.matched = '1';
            btn.dataset.matched = '1';
            prevBtn.className = prevBtn.className.replace('border-amber-400 bg-amber-500/15 text-amber-200', 'border-emerald-400 bg-emerald-500/15 text-emerald-300');
            btn.className = btn.className.replace('border-amber-400 bg-amber-500/15 text-amber-200', 'border-emerald-400 bg-emerald-500/15 text-emerald-300');
            matchedCount++;
            addScore(10);
            setGameFeedback(`Khớp cặp ${prevCard.label} — ${card.label}!`, 'ok');
            firstIdx = null;
            if (matchedCount === pick.length) {
              setGameFeedback('Hoàn thành nối hết các cặp! Bấm "Lượt mới" để chơi tiếp.', 'ok');
            }
          } else {
            locked = true;
            setGameFeedback('Chưa khớp cặp, thử lại nhé.', 'err');
            setTimeout(() => {
              reveal(false);
              prevBtn.dataset.revealed = '0';
              prevBtn.textContent = '?';
              prevBtn.className = 'flex h-20 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 font-mono text-sm font-bold text-slate-400 transition hover:border-amber-400/60';
              firstIdx = null;
              locked = false;
            }, 650);
          }
        }
      };

      grid.appendChild(btn);
    });
    return;
  }

  // Lv.2: Chọn chữ cái đúng
  if (state.gameLevel === 2) {
    const target = choicePool[Math.floor(Math.random() * choicePool.length)];
    speakJP(target.char, 0.9);

    arena.innerHTML = `
      <div class="flex items-center justify-between">
        <p class="text-xs text-slate-300">Cách đọc: <strong class="font-mono text-base text-amber-300">/${target.romaji}/</strong></p>
        <button id="replayLv2" type="button" class="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-sky-300">🔊 Nghe lại</button>
      </div>
      <div id="lv2Grid" class="mt-4 grid grid-cols-5 gap-2.5"></div>
    `;
    document.getElementById('replayLv2').onclick = () => speakJP(target.char, 0.9);

    const grid = document.getElementById('lv2Grid');
    choicePool.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jp-char rounded-xl border border-slate-700 bg-slate-900 py-4 text-3xl font-bold text-slate-100 hover:border-amber-400';
      btn.textContent = opt.char;
      btn.onclick = () => {
        if (opt.char === target.char) {
          btn.className = 'jp-char rounded-xl border-2 border-emerald-400 bg-emerald-500/15 py-4 text-3xl font-bold text-emerald-300';
          addScore(10);
          setGameFeedback(`Chính xác! ${opt.char} = /${opt.romaji}/.`, 'ok');
        } else {
          btn.className = 'jp-char rounded-xl border-2 border-rose-400 bg-rose-500/15 py-4 text-3xl font-bold text-rose-300';
          setGameFeedback(`Chưa đúng — ${opt.char} là /${opt.romaji}/, cần chọn /${target.romaji}/.`, 'err');
        }
      };
      grid.appendChild(btn);
    });
    return;
  }

  // Lv.3: Ghép chữ cái thành từ vựng
  if (state.gameLevel === 3) {
    const allowedSet = new Set(activeChars.map((x) => x.char));
    const matchingWords = WORDS.filter((w) =>
      Array.from(w.jp).every((ch) => allowedSet.has(ch) || ch === 'っ')
    );
    const wordPool = matchingWords.length ? matchingWords : WORDS;
    const word = wordPool[Math.floor(Math.random() * wordPool.length)];
    let current = '';

    arena.innerHTML = `
      <p class="text-xs text-slate-300">Ghép từ có nghĩa: <strong class="text-amber-300">${word.meaning}</strong> <span class="font-mono text-sky-300">(${word.romaji})</span></p>
      <div id="lv3Display" class="jp-char mt-3 min-h-[3.25rem] rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-center text-3xl font-bold text-amber-300">...</div>
      <div id="lv3Pool" class="mt-3 flex flex-wrap justify-center gap-2"></div>
      <div class="mt-3 flex gap-2">
        <button id="checkLv3" type="button" class="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950">Kiểm tra</button>
        <button id="clearLv3" type="button" class="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-300">Xóa</button>
        <button id="speakLv3" type="button" class="ml-auto rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-sky-300">🔊 Nghe từ</button>
      </div>
    `;

    const disp = document.getElementById('lv3Display');
    const poolEl = document.getElementById('lv3Pool');
    const neededChars = Array.from(word.jp);
    const extraChars = shuffle(activeChars.map((c) => c.char)).slice(0, 4);
    const pool = shuffle([...new Set([...neededChars, ...extraChars])]);

    pool.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jp-char rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xl font-bold text-slate-100 hover:border-sky-400';
      btn.textContent = ch;
      btn.onclick = () => {
        current += ch;
        disp.textContent = current;
      };
      poolEl.appendChild(btn);
    });

    document.getElementById('clearLv3').onclick = () => {
      current = '';
      disp.textContent = '...';
    };

    document.getElementById('speakLv3').onclick = () => speakJP(word.jp, 0.85);

    document.getElementById('checkLv3').onclick = () => {
      if (current === word.jp) {
        addScore(15);
        speakJP(word.jp, 0.9);
        setGameFeedback(`Đúng rồi! ${word.jp} (${word.romaji}) = ${word.meaning}.`, 'ok');
      } else {
        setGameFeedback(`Bạn ghép "${current || '...'}". Đáp án là ${word.jp} (${word.romaji}).`, 'err');
      }
    };
    return;
  }

  // Lv.4: Phản xạ nhanh 6 giây
  if (state.gameLevel === 4) {
    const target = choicePool[Math.floor(Math.random() * choicePool.length)];
    let left = 6;
    let done = false;

    arena.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="text-xs text-slate-300">Bấm nhanh chữ: <strong class="font-mono text-base text-amber-300">/${target.romaji}/</strong></span>
        <span id="lv4Timer" class="rounded-full bg-rose-500/20 px-3 py-0.5 font-mono text-xs font-bold text-rose-300">⏱️ ${left}s</span>
      </div>
      <div id="lv4Grid" class="mt-4 grid grid-cols-5 gap-2.5"></div>
    `;

    const timerEl = document.getElementById('lv4Timer');
    state.timerId = setInterval(() => {
      left--;
      timerEl.textContent = `⏱️ ${left}s`;
      if (left <= 0) {
        clearTimer();
        done = true;
        setGameFeedback(`Hết giờ! Đáp án là ${target.char} (/${target.romaji}/).`, 'err');
      }
    }, 1000);

    const grid = document.getElementById('lv4Grid');
    choicePool.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jp-char rounded-xl border border-slate-700 bg-slate-900 py-4 text-3xl font-bold text-slate-100 hover:border-amber-400';
      btn.textContent = opt.char;
      btn.onclick = () => {
        if (done) return;
        clearTimer();
        done = true;
        if (opt.char === target.char) {
          addScore(20);
          speakJP(opt.char, 1.0);
          setGameFeedback(`Chuẩn! +20 điểm (${opt.char} = /${opt.romaji}/).`, 'ok');
        } else {
          setGameFeedback(`Sai rồi! Đúng là ${target.char} (/${target.romaji}/).`, 'err');
        }
      };
      grid.appendChild(btn);
    });
  }
}

// --- CANVAS ĐỒ NÉT ---
let drawing = false;
let lastPt = null;

function getPt(e) {
  const canvas = document.getElementById('traceCanvas');
  const rect = canvas.getBoundingClientRect();
  const cx = e.touches ? e.touches[0].clientX : e.clientX;
  const cy = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: cx - rect.left, y: cy - rect.top };
}

function redrawCanvas() {
  const canvas = document.getElementById('traceCanvas');
  const parent = canvas.parentElement;
  const dpr = window.devicePixelRatio || 1;
  const w = parent.clientWidth;
  const h = 192;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.style.height = `${h}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (state.showGuide) {
    const ch = getCurrentCharObj().char;
    ctx.save();
    ctx.font = '900 116px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(245, 158, 11, 0.12)';
    ctx.fillText(ch, w / 2, h / 2 + 4);
    ctx.restore();
  }
}

function initCanvas() {
  const canvas = document.getElementById('traceCanvas');
  const ctx = canvas.getContext('2d');

  const down = (e) => {
    e.preventDefault();
    drawing = true;
    lastPt = getPt(e);
  };
  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pt = getPt(e);
    const dpr = window.devicePixelRatio || 1;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPt.x, lastPt.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();
    lastPt = pt;
  };
  const up = () => {
    drawing = false;
    lastPt = null;
  };

  canvas.addEventListener('mousedown', down);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', up);
  canvas.addEventListener('touchstart', down, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  window.addEventListener('touchend', up);
  window.addEventListener('resize', redrawCanvas);
}

// --- TRỢ LÝ ẢO (GEMINI) ---
async function callGemini(prompt, asJson = false) {
  const key = (document.getElementById('apiKeyInput').value || state.apiKey || '').trim();
  if (!key) {
    showToast('Nhập Gemini API Key ở góc trên để dùng Trợ lý.');
    return null;
  }
  const body = { contents: [{ parts: [{ text: prompt }] }] };
  if (asJson) body.generationConfig = { responseMimeType: 'application/json' };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${encodeURIComponent(key)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }
  );
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.candidates[0].content.parts[0].text;
}

function appendChat(who, text) {
  const box = document.getElementById('chatBox');
  const div = document.createElement('div');
  div.className = who === 'user'
    ? 'ml-8 rounded-lg border border-sky-500/30 bg-sky-500/15 p-2.5 text-sky-100'
    : 'mr-4 rounded-lg border border-slate-700 bg-slate-800/80 p-2.5 text-slate-200 whitespace-pre-line';
  div.innerHTML = `<strong>${who === 'user' ? 'Bạn' : 'Trợ lý'}:</strong> ${text}`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

async function handleChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  appendChat('user', text);

  const active = getActiveChars().map((c) => `${c.char}(${c.romaji})`).join(', ');
  try {
    const reply = await callGemini(
      `Bạn là trợ lý học tiếng Nhật căn bản ngắn gọn, dễ hiểu. Nhóm chữ đang học: [${active}]. Câu hỏi: "${text}".`
    );
    if (reply) appendChat('bot', reply);
  } catch (err) {
    showToast('Lỗi Trợ lý: ' + err.message);
  }
}

async function handleAiWords() {
  const active = getActiveChars().map((c) => c.char).join('');
  try {
    const raw = await callGemini(
      `Tạo 4 từ tiếng Nhật ngắn (2-4 chữ Hiragana) dùng các chữ trong [${active}] để luyện ghép từ. Trả về JSON array: [{"jp":"","romaji":"","meaning":""}]`,
      true
    );
    if (!raw) return;
    const list = JSON.parse(raw);
    if (Array.isArray(list) && list.length) {
      WORDS = WORDS.concat(list);
      showToast(`Đã thêm ${list.length} từ mới vào Lv.3!`);
      if (state.gameLevel === 3) renderGame();
    }
  } catch (err) {
    showToast('Lỗi sinh từ mới: ' + err.message);
  }
}

// --- KHỞI TẠO ---
window.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  state.apiKey = localStorage.getItem('basic_jp_api_key') || '';
  document.getElementById('apiKeyInput').value = state.apiKey;
  document.getElementById('scoreBadge').textContent = `Điểm: ${state.score}`;
  updateProgressBadge();

  document.getElementById('saveKeyBtn').onclick = () => {
    state.apiKey = document.getElementById('apiKeyInput').value.trim();
    localStorage.setItem('basic_jp_api_key', state.apiKey);
    showToast('Đã lưu API Key.');
  };

  document.getElementById('flashcardScene').onclick = (e) => {
    if (e.target.id === 'fcSpeakBtn') return;
    state.isFlipped = !state.isFlipped;
    renderFlashcard();
  };

  document.getElementById('fcSpeakBtn').onclick = () => {
    speakJP(getCurrentCharObj().char, 0.9);
  };

  document.getElementById('prevCardBtn').onclick = () => {
    const len = getActiveChars().length;
    state.charIndex = (state.charIndex - 1 + len) % len;
    state.isFlipped = false;
    renderCharList();
    renderFlashcard();
    redrawCanvas();
  };

  document.getElementById('nextCardBtn').onclick = () => {
    const len = getActiveChars().length;
    state.charIndex = (state.charIndex + 1) % len;
    state.isFlipped = false;
    renderCharList();
    renderFlashcard();
    redrawCanvas();
  };

  document.getElementById('toggleGuideBtn').onclick = () => {
    state.showGuide = !state.showGuide;
    redrawCanvas();
  };

  document.getElementById('clearCanvasBtn').onclick = redrawCanvas;

  document.querySelectorAll('.game-lv-btn').forEach((btn) => {
    btn.onclick = () => {
      state.gameLevel = Number(btn.dataset.gameLv);
      document.querySelectorAll('.game-lv-btn').forEach((b) => {
        const act = Number(b.dataset.gameLv) === state.gameLevel;
        b.className = act
          ? 'game-lv-btn rounded-xl border border-amber-400 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-300'
          : 'game-lv-btn rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-slate-300 hover:border-slate-600';
      });
      renderGame();
    };
  });

  document.getElementById('nextRoundBtn').onclick = renderGame;
  document.getElementById('sendChatBtn').onclick = handleChat;
  document.getElementById('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleChat();
  });
  document.getElementById('aiGenWordsBtn').onclick = handleAiWords;

  renderGroups();
  renderCharList();
  renderFlashcard();
  renderGame();
  initCanvas();
  redrawCanvas();
});