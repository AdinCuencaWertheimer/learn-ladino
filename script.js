// ─────────────────────────────────────────────
// DATA — Ladino (Judeo-Spanish)
// Spelling follows the common phonetic style (Aki Yerushalayim-style):
// k for c/qu, s for soft c/z, ny for ñ, ll → y, no stress accents.
// ─────────────────────────────────────────────
const vocab = {
  water: 'agua', apple: 'mansana', book: 'livro', tired: 'kansado',
  cat: 'gato', dog: 'perro', house: 'kaza', food: 'komida',
  happy: 'kontente', friend: 'amigo', school: 'eskola', car: 'araba',
  love: 'amor', moon: 'luna', sun: 'sol', music: 'muzika',
  fire: 'fuego', milk: 'leche', bread: 'pan', chair: 'siya',
  window: 'ventana', flower: 'flor', bird: 'pasharo', dream: 'sonyo'
};

const sentences = [
  { en: "I eat an apple",      es: ["Yo","komo","una","mansana"],       extra: ["bevo","el","gato","livro","so"] },
  { en: "She reads a book",    es: ["Eya","melda","un","livro"],        extra: ["yo","komen","agua","kaza","dos"] },
  { en: "We drink water",      es: ["Mozotros","bevemos","agua"],       extra: ["korro","mansana","eya","tu"] },
  { en: "He has a dog",        es: ["El","tiene","un","perro"],         extra: ["so","eya","livro","kome"] },
  { en: "I am happy today",    es: ["Yo","esto","kontente","oy"],       extra: ["eya","komer","triste","livro"] },
  { en: "The cat is at home",  es: ["El","gato","esta","en","kaza"],    extra: ["perro","yo","so","livro","eya"] },
  { en: "I love music",        es: ["Yo","amo","la","muzika"],          extra: ["luna","kome","eyos","livro"] },
  { en: "They eat bread",      es: ["Eyos","komen","pan"],              extra: ["yo","bevo","gato","kaza","siya"] },
];

const quizItems = [
  { es: "Estó kansado",              en: "I am tired",           opts: ["I am hungry","I am tired","I am happy","I am angry"] },
  { es: "Komo estas?",               en: "How are you?",         opts: ["How are you?","What is your name?","Where are you?","What do you want?"] },
  { es: "Me plaze la muzika",        en: "I like music",         opts: ["I hear music","I like music","I make music","I play music"] },
  { es: "Tengo fambre",              en: "I am hungry",          opts: ["I am tired","I am cold","I am hungry","I am bored"] },
  { es: "Vo a la eskola",            en: "I go to school",       opts: ["I go to school","I stay home","I like school","I hate school"] },
  { es: "El sielo es asul",          en: "The sky is blue",      opts: ["The sea is calm","The sky is blue","The day is long","The night is dark"] },
  { es: "Kero durmir",               en: "I want to sleep",      opts: ["I want to eat","I want to sleep","I want to run","I want to dance"] },
  { es: "Eya es muy intelijente",    en: "She is very smart",    opts: ["She is very kind","She is very smart","She is very tall","She is very fast"] },
  { es: "No entiendo nada",          en: "I don't understand anything", opts: ["I don't see anything","I don't feel anything","I don't understand anything","I don't know anything"] },
  { es: "Ande esta el banyo?",       en: "Where is the bathroom?", opts: ["What is the time?","Where is the bathroom?","How far is it?","Is there a store?"] },
];

const conversations = [
  {
    name: "Nona",
    roleIcon: "user",
    steps: [
      { msg: "Bendicho! Komo estas oy?", choices: [
        { text: "Muy bien, grasias!", next: 1 },
        { text: "No entiendo…", next: 1 },
        { text: "Ansina ansina.", next: 1 }
      ]},
      { msg: "Vas a la eskola oy?", choices: [
        { text: "Si, vo agora.", next: 2 },
        { text: "No, es shabat.", next: 2 },
        { text: "Talvez mas tadre.", next: 2 }
      ]},
      { msg: "Tienes fambre? Ize borekas.", choices: [
        { text: "Si, muchas grasias!", next: 3 },
        { text: "No, grasias. No tengo fambre.", next: 3 },
        { text: "Ke son borekas?", next: 3 }
      ]},
      { msg: "Ke bueno! Las borekas estan prontas. Buen apetito!", choices: [] }
    ]
  },
  {
    name: "Amiga Estreya",
    roleIcon: "user",
    steps: [
      { msg: "Oye, ke azes este fin de semana?", choices: [
        { text: "No se ainda.", next: 1 },
        { text: "Vo al mar.", next: 1 },
        { text: "Me kedo en kaza.", next: 1 }
      ]},
      { msg: "Ke bueno! Keres venir al sine kon mi?", choices: [
        { text: "Si, ke buena idea!", next: 2 },
        { text: "Ammm, talvez.", next: 2 },
        { text: "No puedo, me pena.", next: 2 }
      ]},
      { msg: "Ke pelikula keres ver?", choices: [
        { text: "Algo de aksion.", next: 3 },
        { text: "Una komedia.", next: 3 },
        { text: "Me es igual.", next: 3 }
      ]},
      { msg: "Muy bien! Mos vemos shabat a las siete. Bendicho vayas!", choices: [] }
    ]
  },
  {
    name: "Profesor Kohen",
    roleIcon: "book",
    steps: [
      { msg: "Buenos dias. Tienes la tarea de oy?", choices: [
        { text: "Si, aki esta.", next: 1 },
        { text: "Se me olvido…", next: 1 },
        { text: "Ke tarea?", next: 1 }
      ]},
      { msg: "Entendites la leksion de ayer?", choices: [
        { text: "Si, esto muy klara.", next: 2 },
        { text: "Ansina ansina.", next: 2 },
        { text: "No, tengo una pregunta.", next: 2 }
      ]},
      { msg: "El egzamen es el viernes. Estas pronto?", choices: [
        { text: "Si, vo estudiar muncho.", next: 3 },
        { text: "Esto nervyozo.", next: 3 },
        { text: "No esto pronto.", next: 3 }
      ]},
      { msg: "Muy bien! Estudia i vas a salir bueno. Buena semana i buena suerte!", choices: [] }
    ]
  }
];

// ─────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────
let score = 0, streak = 0, bestStreak = 0, level = 1;
let buildIdx = 0, selected = [];
let quizIdx = 0;
let chatConvIdx = 0, chatStep = 0;
let speedTimer = null, speedTime = 30, speedScore = 0, speedActive = false;
let currentScreen = 'home';

// ─────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────
function goTo(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('screen-' + screen).classList.add('active');
  const nb = document.getElementById('nav-' + screen);
  if (nb) nb.classList.add('active');
  currentScreen = screen;
  window.scrollTo(0, 0);

  if (screen === 'home') updateHomeStats();
  if (screen === 'build') initBuild();
  if (screen === 'quiz') initQuiz();
  if (screen === 'chat') startChat();
  if (screen === 'speed') initSpeedScreen();
}

// ─────────────────────────────────────────────
// SCORE / LEVEL
// ─────────────────────────────────────────────
function addScore(pts) {
  const old = level;
  score += pts;
  streak++;
  if (streak > bestStreak) bestStreak = streak;
  level = score < 10 ? 1 : score < 25 ? 2 : score < 50 ? 3 : 4;
  updateHUDs();
  if (level > old) showLevelUp();
}

function resetStreak() { streak = 0; updateHUDs(); }

function updateHUDs() {
  ['home','build','quiz'].forEach(id => {
    const s = document.getElementById(id + '-score');
    const st = document.getElementById(id + '-streak');
    if (s) s.textContent = score;
    if (st) st.textContent = streak;
  });
  const hl = document.getElementById('home-level');
  if (hl) hl.textContent = 'Lv.' + level;
  updateHomeStats();
}

function updateHomeStats() {
  document.getElementById('stat-score').textContent = score;
  document.getElementById('stat-streak').textContent = bestStreak;
  document.getElementById('stat-level').textContent = level;
}

function showLevelUp() {
  const toast = document.getElementById('levelUpToast');
  document.getElementById('levelUpText').textContent = 'Level ' + level + '!';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

// ─────────────────────────────────────────────
// MODE 1: BUILD
// ─────────────────────────────────────────────
function initBuild() {
  buildIdx = 0;
  selected = [];
  loadBuildQuestion();
}

function loadBuildQuestion() {
  const q = sentences[buildIdx % sentences.length];
  document.getElementById('build-prompt').textContent = q.en;
  document.getElementById('build-progress').style.width = ((buildIdx % sentences.length) / sentences.length * 100) + '%';
  selected = [];
  renderSentenceBar();
  renderWordBank(q);
  hideFeedback('build');
}

function renderWordBank(q) {
  const all = shuffle([...q.es, ...q.extra.slice(0, 4)]);
  const bank = document.getElementById('word-bank');
  bank.innerHTML = '';
  all.forEach((w, i) => {
    const btn = document.createElement('button');
    btn.className = 'word-chip bank';
    btn.textContent = w;
    btn.dataset.word = w;
    btn.dataset.idx = i;
    btn.onclick = () => selectWord(btn, w, i);
    bank.appendChild(btn);
  });
}

function selectWord(btn, word, idx) {
  if (btn.classList.contains('used')) return;
  btn.classList.add('used');
  selected.push({ word, bankIdx: idx });
  renderSentenceBar();
}

function renderSentenceBar() {
  const bar = document.getElementById('sentence-bar');
  if (selected.length === 0) {
    bar.innerHTML = '<span class="placeholder">Tap words to build your sentence…</span>';
    bar.classList.remove('has-words');
    return;
  }
  bar.classList.add('has-words');
  bar.innerHTML = '';
  selected.forEach((item, i) => {
    const chip = document.createElement('button');
    chip.className = 'word-chip';
    chip.textContent = item.word;
    chip.onclick = () => removeWord(i, item.bankIdx);
    bar.appendChild(chip);
  });
}

function removeWord(selIdx, bankIdx) {
  selected.splice(selIdx, 1);
  const bankBtns = document.querySelectorAll('#word-bank .word-chip.bank');
  bankBtns.forEach(b => { if (parseInt(b.dataset.idx) === bankIdx) b.classList.remove('used'); });
  renderSentenceBar();
}

function clearSentence() {
  selected = [];
  document.querySelectorAll('#word-bank .word-chip.bank').forEach(b => b.classList.remove('used'));
  renderSentenceBar();
}

function checkSentence() {
  const q = sentences[buildIdx % sentences.length];
  const answer = selected.map(s => s.word).join(' ');
  const correct = q.es.join(' ');
  if (answer === correct) {
    showFeedback('build', true, '✓ Bueno! +10 pts');
    addScore(10);
    spawnConfetti();
    setTimeout(() => {
      buildIdx++;
      loadBuildQuestion();
    }, 1400);
  } else {
    showFeedback('build', false, `✗ Correct: "${correct}"`);
    resetStreak();
    document.getElementById('sentence-bar').classList.add('shake');
    setTimeout(() => document.getElementById('sentence-bar').classList.remove('shake'), 400);
  }
}

// ─────────────────────────────────────────────
// MODE 2: QUIZ
// ─────────────────────────────────────────────
function initQuiz() {
  quizIdx = 0;
  loadQuizQuestion();
}

function loadQuizQuestion() {
  const q = quizItems[quizIdx % quizItems.length];
  document.getElementById('quiz-prompt').textContent = q.es;
  document.getElementById('quiz-progress').style.width = ((quizIdx % quizItems.length) / quizItems.length * 100) + '%';
  hideFeedback('quiz');
  document.getElementById('quiz-next').style.display = 'none';

  const choicesEl = document.getElementById('quiz-choices');
  choicesEl.innerHTML = '';
  shuffle([...q.opts]).forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-choice';
    btn.textContent = opt;
    btn.onclick = () => checkQuiz(btn, opt, q.en, q);
    choicesEl.appendChild(btn);
  });
}

function checkQuiz(btn, chosen, correct, q) {
  document.querySelectorAll('.quiz-choice').forEach(b => b.classList.add('disabled'));
  if (chosen === correct) {
    btn.classList.add('correct-ans');
    showFeedback('quiz', true, '✓ Bueno! +10 pts');
    addScore(10);
    spawnConfetti();
  } else {
    showFeedback('quiz', false, `✗ Answer: "${correct}"`);
    resetStreak();
    document.querySelectorAll('.quiz-choice').forEach(b => {
      if (b.textContent === correct) b.classList.add('correct-ans');
    });
  }
  document.getElementById('quiz-next').style.display = 'block';
}

function nextQuiz() {
  quizIdx++;
  loadQuizQuestion();
}

// ─────────────────────────────────────────────
// MODE 3: CHAT
// ─────────────────────────────────────────────
function startChat() {
  chatConvIdx = Math.floor(Math.random() * conversations.length);
  chatStep = 0;
  document.getElementById('chat-restart').style.display = 'none';
  document.getElementById('chat-window').innerHTML = '';
  document.getElementById('chat-choices').innerHTML = '';
  setTimeout(() => renderChatStep(), 300);
}

function renderChatStep() {
  const conv = conversations[chatConvIdx];
  const step = conv.steps[chatStep];
  const win = document.getElementById('chat-window');

  // NPC bubble
  const bWrap = document.createElement('div');
  bWrap.innerHTML = `<div class="bubble-sender">${conv.name}</div>
    <div class="bubble them">${step.msg}</div>`;
  win.appendChild(bWrap);
  win.scrollTop = win.scrollHeight;

  // choices
  const choicesEl = document.getElementById('chat-choices');
  choicesEl.innerHTML = '';
  if (step.choices.length === 0) {
    document.getElementById('chat-restart').style.display = 'block';
    return;
  }
  step.choices.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'chat-choice';
    btn.textContent = c.text;
    btn.onclick = () => pickChatChoice(btn, c, conv, choicesEl, win);
    choicesEl.appendChild(btn);
  });
}

function pickChatChoice(btn, choice, conv, choicesEl, win) {
  document.querySelectorAll('.chat-choice').forEach(b => b.classList.add('chosen'));
  const myBubble = document.createElement('div');
  myBubble.style.display = 'flex'; myBubble.style.justifyContent = 'flex-end';
  myBubble.innerHTML = `<div class="bubble me">${btn.textContent}</div>`;
  win.appendChild(myBubble);
  win.scrollTop = win.scrollHeight;
  choicesEl.innerHTML = '';
  chatStep = choice.next;
  setTimeout(() => renderChatStep(), 600);
}

// ─────────────────────────────────────────────
// MODE 4: SPEED
// ─────────────────────────────────────────────
function initSpeedScreen() {
  document.getElementById('speed-end').style.display = 'none';
  document.getElementById('speed-word').style.display = 'block';
  document.getElementById('speed-choices').style.display = 'grid';
  hideFeedback('speed');
  clearInterval(speedTimer);
  startSpeed();
}

function startSpeed() {
  speedTime = 30;
  speedScore = 0;
  speedActive = true;
  document.getElementById('speed-end').style.display = 'none';
  document.getElementById('speed-word').style.display = 'block';
  document.getElementById('speed-choices').style.display = 'grid';
  hideFeedback('speed');
  updateTimerRing(30);
  loadSpeedWord();
  clearInterval(speedTimer);
  speedTimer = setInterval(() => {
    speedTime--;
    updateTimerRing(speedTime);
    if (speedTime <= 0) endSpeed();
  }, 1000);
}

function endSpeed() {
  clearInterval(speedTimer);
  speedActive = false;
  document.getElementById('speed-word').style.display = 'none';
  document.getElementById('speed-choices').style.display = 'none';
  document.getElementById('speed-end').style.display = 'block';
  document.getElementById('speed-final-score').textContent = speedScore;
  if (speedScore > 0) { score += speedScore; updateHUDs(); }
}

function updateTimerRing(t) {
  document.getElementById('timer-num').textContent = t;
  const circ = 2 * Math.PI * 34;
  const offset = circ * (1 - t / 30);
  document.getElementById('timer-circle').style.strokeDashoffset = offset;
  document.getElementById('timer-circle').style.stroke = t > 10 ? 'var(--gold)' : 'var(--error)';
}

function loadSpeedWord() {
  const keys = Object.keys(vocab);
  const correct = keys[Math.floor(Math.random() * keys.length)];
  const correctEs = vocab[correct];
  document.getElementById('speed-word').textContent = correct;

  // wrong options
  const wrongs = Object.values(vocab).filter(v => v !== correctEs);
  shuffle(wrongs);
  const opts = shuffle([correctEs, wrongs[0], wrongs[1]]);
  const choicesEl = document.getElementById('speed-choices');
  choicesEl.innerHTML = '';
  opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'speed-choice';
    btn.textContent = opt;
    btn.onclick = () => checkSpeedAnswer(btn, opt, correctEs);
    choicesEl.appendChild(btn);
  });
}

function checkSpeedAnswer(btn, chosen, correct) {
  if (!speedActive) return;
  if (chosen === correct) {
    btn.classList.add('correct-flash');
    speedScore++;
    streak++;
    if (streak > bestStreak) bestStreak = streak;
  } else {
    btn.classList.add('wrong-flash');
    streak = 0;
  }
  updateHUDs();
  setTimeout(() => {
    if (speedActive) loadSpeedWord();
  }, 300);
}

// ─────────────────────────────────────────────
// FEEDBACK
// ─────────────────────────────────────────────
function showFeedback(id, ok, msg) {
  const el = document.getElementById(id + '-feedback');
  el.className = 'feedback show ' + (ok ? 'correct' : 'wrong');
  el.innerHTML = (ok ? '<svg class="icon" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '<svg class="icon" viewBox="0 0 24 24" fill="none"><path d="m7 7 10 10M17 7 7 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>') + msg;
}
function hideFeedback(id) {
  const el = document.getElementById(id + '-feedback');
  if (el) el.className = 'feedback';
}

// ─────────────────────────────────────────────
// CONFETTI
// ─────────────────────────────────────────────
function spawnConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const pieces = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: -10,
    r: Math.random() * 7 + 4,
    c: ['#A32F45','#1D7A76','#D79A2C','#3C8D52','#fff'][Math.floor(Math.random()*5)],
    s: Math.random() * 3 + 2,
    a: Math.random() * Math.PI * 2,
    rot: Math.random() * 0.3 - 0.15
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r);
      ctx.restore();
      p.y += p.s;
      p.x += Math.sin(p.a) * 1.5;
      p.a += p.rot;
    });
    frame++;
    if (frame < 70) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

// ─────────────────────────────────────────────
// UTIL
// ─────────────────────────────────────────────
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────
updateHUDs();
