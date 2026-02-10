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
.wrap{width:100%;max-width:760px}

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
</style>
</head>
<body>
<div class="wrap" id="app"><div class="loading">Wird geladen…</div></div>

<script type="module">
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const params = new URLSearchParams(location.search);
const pollId = params.get('id');
if (!pollId) { document.getElementById('app').innerHTML = '<div class="error">Keine Poll-ID (?id=…)</div>'; throw ''; }

// Fetch initial data
const dataRes = await fetch('/api/data/' + pollId);
if (!dataRes.ok) { document.getElementById('app').innerHTML = '<div class="error">Umfrage nicht gefunden.</div>'; throw ''; }

const poll = await dataRes.json();
let questions = poll.questions; // [{id, question_text, total_votes, results:[{label,votes,percentage}]}]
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
