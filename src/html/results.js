export function resultsPage() {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pollwave – Ergebnisse</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>
:root{--bg:#08081a;--surface:#101028;--border:#1e1e40;--text:#eaeaf5;--text-2:#7878a0;--bar-track:#18183a}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);
  min-height:100vh;display:flex;align-items:center;justify-content:center;padding:32px;overflow:hidden}

/* Main layout: QR on left, results on right */
.main-layout{display:flex;align-items:flex-start;gap:48px;width:100%;max-width:1100px}

/* QR Panel */
.qr-panel{flex-shrink:0;display:flex;flex-direction:column;align-items:center;gap:16px;
  background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:28px 24px;
  min-width:220px;max-width:260px}
.qr-panel-title{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;
  color:var(--text-2);text-align:center}
.qr-img-wrap{background:#fff;border-radius:14px;padding:14px;display:inline-block;
  box-shadow:0 0 40px rgba(99,102,241,.12)}
.qr-img-wrap img{width:180px;height:180px;display:block}
.qr-vote-url{font-family:'JetBrains Mono',monospace;font-size:11px;color:#6366f1;
  text-align:center;word-break:break-all;line-height:1.5;opacity:.85}
.qr-cta{font-size:13px;font-weight:600;color:var(--text);text-align:center;line-height:1.4}
.qr-cta span{display:block;font-size:11px;color:var(--text-2);font-weight:400;margin-top:2px}
.qr-panel.hidden{display:none}

/* Results panel */
.results-panel{flex:1;min-width:0}

/* Top bar */
.topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
.poll-title{font-size:13px;color:var(--text-2);font-weight:500}
.live-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(52,211,153,.1);
  border:1px solid rgba(52,211,153,.2);padding:5px 12px;border-radius:100px;font-size:11px;
  font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#34d399}
.live-dot{width:7px;height:7px;background:#34d399;border-radius:50%;animation:blink 1.5s ease infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

/* Question nav */
.q-nav{display:flex;gap:6px;margin-bottom:28px;flex-wrap:wrap}
.q-nav-btn{padding:8px 16px;background:var(--surface);border:1.5px solid var(--border);
  border-radius:8px;color:var(--text-2);font-family:inherit;font-size:13px;font-weight:600;
  cursor:pointer}
.q-nav-btn.active{background:rgba(99,102,241,.15);border-color:#6366f1;color:#818cf8}
.q-nav-btn:hover{border-color:#6366f1}

/* Header */
.header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:36px}
.question{font-size:26px;font-weight:800;line-height:1.25;letter-spacing:-.5px;max-width:78%}
.vote-counter{text-align:right;flex-shrink:0}
.vote-num{font-family:'JetBrains Mono',monospace;font-size:34px;font-weight:500;line-height:1}
.vote-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--text-2);margin-top:4px}

/* Bars */
.options{display:flex;flex-direction:column;gap:18px}
.option-header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.option-label{font-size:16px;font-weight:600}
.option-stats{display:flex;align-items:baseline;gap:10px}
.option-pct{font-family:'JetBrains Mono',monospace;font-size:19px;font-weight:500}
.option-votes{font-size:12px;color:var(--text-2)}
.bar-track{width:100%;height:34px;background:var(--bar-track);border-radius:9px;overflow:hidden}
.bar-fill{height:100%;border-radius:9px;transition:width .6s cubic-bezier(.22,1,.36,1);min-width:0;
  position:relative}
.bar-fill::after{content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.08));border-radius:9px}

/* Colors */
.opt-0 .bar-fill{background:#6366f1} .opt-0 .option-pct{color:#818cf8}
.opt-1 .bar-fill{background:#f472b6} .opt-1 .option-pct{color:#f9a8d4}
.opt-2 .bar-fill{background:#34d399} .opt-2 .option-pct{color:#6ee7b7}
.opt-3 .bar-fill{background:#fbbf24} .opt-3 .option-pct{color:#fcd34d}
.opt-4 .bar-fill{background:#f87171} .opt-4 .option-pct{color:#fca5a5}
.opt-5 .bar-fill{background:#38bdf8} .opt-5 .option-pct{color:#7dd3fc}
.opt-6 .bar-fill{background:#a78bfa} .opt-6 .option-pct{color:#c4b5fd}
.opt-7 .bar-fill{background:#fb923c} .opt-7 .option-pct{color:#fdba74}

@keyframes pulse{0%{transform:scale(1)}50%{transform:scale(1.015)}100%{transform:scale(1)}}
.pulse{animation:pulse .3s ease}

.loading{text-align:center;color:var(--text-2);font-size:15px;padding:80px 0}
.error{text-align:center;color:#f87171;font-size:15px;padding:80px 0}

/* QR shimmer animation */
@keyframes qr-shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
.qr-loading{width:180px;height:180px;border-radius:10px;
  background:linear-gradient(90deg,var(--surface) 25%,var(--border) 50%,var(--surface) 75%);
  background-size:200% 100%;animation:qr-shimmer 1.5s ease infinite}

/* Responsive */
@media(max-width:768px){
  .main-layout{flex-direction:column;align-items:center;gap:24px}
  .qr-panel{max-width:100%;min-width:0;width:100%;flex-direction:row;padding:16px 20px}
  .qr-img-wrap img{width:100px;height:100px}
  .results-panel{width:100%}
}
</style>
</head>
<body>
<div class="main-layout" id="root">
  <!-- QR Panel (left) -->
  <div class="qr-panel hidden" id="qrPanel">
    <div class="qr-panel-title">Jetzt abstimmen</div>
    <div class="qr-img-wrap"><div class="qr-loading" id="qrLoading"></div><img id="qrImg" src="" alt="QR Code" style="display:none"></div>
    <div class="qr-cta">Scanne den Code<span>oder öffne den Link</span></div>
    <div class="qr-vote-url" id="qrUrl"></div>
  </div>

  <!-- Results Panel (right) -->
  <div class="results-panel" id="app"><div class="loading">Wird geladen…</div></div>
</div>

<script type="module">
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const params = new URLSearchParams(location.search);
const pollId = params.get('id');
if (!pollId) { document.getElementById('app').innerHTML = '<div class="error">Keine Poll-ID (?id=…)</div>'; throw ''; }

// ─── Load QR code ───
(async () => {
  try {
    const qrRes = await fetch('/api/qr/' + pollId);
    if (qrRes.ok) {
      const qrData = await qrRes.json();
      const qrImg = document.getElementById('qrImg');
      const qrLoading = document.getElementById('qrLoading');
      const qrUrl = document.getElementById('qrUrl');
      const qrPanel = document.getElementById('qrPanel');

      qrImg.src = qrData.qr;
      qrImg.style.display = 'block';
      qrLoading.style.display = 'none';
      qrUrl.textContent = qrData.vote_url;
      qrPanel.classList.remove('hidden');
    }
  } catch(e) { /* QR optional, don't break results */ }
})();

// ─── Load results ───
const dataRes = await fetch('/api/data/' + pollId);
if (!dataRes.ok) { document.getElementById('app').innerHTML = '<div class="error">Umfrage nicht gefunden.</div>'; throw ''; }

const poll = await dataRes.json();
let questions = poll.questions;
let activeIdx = 0;

// Fetch Supabase config
let supabase = null;
try {
  const cfgRes = await fetch('/api/config');
  if (cfgRes.ok) {
    const cfg = await cfgRes.json();
    if (cfg.supabaseUrl && cfg.supabaseAnonKey) {
      supabase = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    }
  }
} catch(e) {}

function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

function render() {
  const q = questions[activeIdx];
  const navBtns = questions.length > 1
    ? '<div class="q-nav">' + questions.map((qq, i) =>
        '<button class="q-nav-btn' + (i === activeIdx ? ' active' : '') + '" data-idx="' + i + '">Frage ' + (i+1) + '</button>'
      ).join('') + '</div>'
    : '';

  document.getElementById('app').innerHTML =
    '<div class="topbar">'
    + '<span class="poll-title">' + esc(poll.title) + '</span>'
    + '<span class="live-badge"><span class="live-dot"></span> Live</span>'
    + '</div>'
    + navBtns
    + '<div class="header">'
    + '<h1 class="question">' + esc(q.question_text) + '</h1>'
    + '<div class="vote-counter"><div class="vote-num" id="total">' + q.total_votes + '</div>'
    + '<div class="vote-label">Stimmen</div></div></div>'
    + '<div class="options" id="opts">' + q.results.map((r, i) =>
        '<div class="option opt-' + i + '" id="opt-' + i + '">'
        + '<div class="option-header"><span class="option-label">' + esc(r.label) + '</span>'
        + '<div class="option-stats"><span class="option-pct" id="pct-' + i + '">' + r.percentage + '%</span>'
        + '<span class="option-votes" id="cnt-' + i + '">' + r.votes + '</span></div></div>'
        + '<div class="bar-track"><div class="bar-fill" id="bar-' + i + '" style="width:' + r.percentage + '%"></div></div></div>'
      ).join('') + '</div>';

  document.querySelectorAll('.q-nav-btn').forEach(btn => {
    btn.onclick = () => { activeIdx = parseInt(btn.dataset.idx); render(); };
  });
}

function updateBars() {
  const q = questions[activeIdx];
  const totalEl = document.getElementById('total');
  if (totalEl) totalEl.textContent = q.total_votes;

  q.results.forEach((r, i) => {
    const bar = document.getElementById('bar-' + i);
    const pct = document.getElementById('pct-' + i);
    const cnt = document.getElementById('cnt-' + i);
    const opt = document.getElementById('opt-' + i);
    if (bar) bar.style.width = r.percentage + '%';
    if (pct) pct.textContent = r.percentage + '%';
    if (cnt) cnt.textContent = r.votes;
    if (opt) { opt.classList.remove('pulse'); void opt.offsetWidth; opt.classList.add('pulse'); }
  });
}

function recalc(qIdx, voteCounts) {
  const q = questions[qIdx];
  const total = voteCounts.reduce((a, b) => a + b, 0);
  q.total_votes = total;
  q.results = q.results.map((r, i) => ({
    ...r,
    votes: voteCounts[i],
    percentage: total > 0 ? Math.round((voteCounts[i] / total) * 1000) / 10 : 0
  }));
}

render();

// ─── Realtime ───
if (supabase) {
  const questionIds = questions.map(q => q.id);
  const voteCounts = questions.map(q => q.results.map(r => r.votes));

  supabase
    .channel('poll-' + pollId)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'votes' }, (payload) => {
      const qId = payload.new.question_id;
      const optIdx = payload.new.option_index;
      const qIdx = questionIds.indexOf(qId);
      if (qIdx === -1) return;
      if (optIdx >= 0 && optIdx < voteCounts[qIdx].length) {
        voteCounts[qIdx][optIdx]++;
        recalc(qIdx, voteCounts[qIdx]);
        if (qIdx === activeIdx) updateBars();
      }
    })
    .subscribe();
} else {
  // Polling fallback
  setInterval(async () => {
    try {
      const res = await fetch('/api/data/' + pollId);
      if (!res.ok) return;
      const d = await res.json();
      questions = d.questions;
      if (document.getElementById('total')) updateBars();
    } catch(e) {}
  }, 3000);
}
</script>
</body>
</html>`;
}
