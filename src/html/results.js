export function resultsPage() {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pollwave – Ergebnisse</title>
<link rel="icon" href="/assets/favicon.svg">
<style>
@font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO.TTF') format('truetype'); font-weight: 400; font-style: normal; }
@font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO-BOLD.TTF') format('truetype'); font-weight: 700; font-style: normal; }

:root {
  --bg:#F5F7FA; --surface:#FFFFFF; 
  --text:#075033; --text-2:#597D70; --text-3:#8FA39B;
  --primary:#23A96A; --accent:#2FFB95; --dark:#075033;
  --border:#E2E8F0;
  --shadow: 0 4px 12px rgba(7, 80, 51, 0.08);
  --bar-track:#F0F2F5;
}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Bechtle Pro',sans-serif;background:var(--bg);color:var(--text);
  min-height:100vh;display:flex;align-items:center;justify-content:center;padding:32px;overflow:hidden}

/* Main layout */
.main-layout{display:flex;align-items:flex-start;gap:48px;width:100%;max-width:1100px;height:100%}

/* QR Panel */
.qr-panel{flex-shrink:0;display:flex;flex-direction:column;align-items:center;gap:16px;
  background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:32px 24px;
  min-width:260px;max-width:300px;box-shadow:var(--shadow)}
.qr-panel-title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;
  color:var(--text-2);text-align:center;margin-bottom:8px}
.qr-img-wrap{background:#fff;border-radius:12px;padding:12px;display:inline-block;
  border:1px solid var(--border)}
.qr-img-wrap img{width:180px;height:180px;display:block}
.qr-vote-url{font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--primary);
  text-align:center;word-break:break-all;line-height:1.5;margin-top:8px}
.qr-cta{font-size:15px;font-weight:700;color:var(--text);text-align:center;line-height:1.4}
.qr-cta span{display:block;font-size:12px;color:var(--text-2);font-weight:400;margin-top:4px}
.qr-panel.hidden{display:none}

/* Results panel */
.results-panel{flex:1;min-width:0;display:flex;flex-direction:column}

/* Top bar with Branding */
.topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:32px}
.brand-header { display:flex; align-items:center; gap:20px; }
.app-logo { height:28px; width:auto; }
.logo-text { font-size:20px; font-weight:800; color:var(--text); letter-spacing:-0.5px; margin-right:20px; }
.logo-divider { width:1px; height:24px; background:var(--border); }
.company-logo { height:24px; width:auto; }

.live-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(35,169,106,0.1);
  border:1px solid rgba(35,169,106,0.2);padding:6px 14px;border-radius:100px;font-size:11px;
  font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--primary)}
.live-dot{width:8px;height:8px;background:var(--primary);border-radius:50%;animation:blink 1.5s ease infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.4}}

/* Question nav */
.q-nav{display:flex;gap:8px;margin-bottom:24px;flex-wrap:wrap}
.q-nav-btn{padding:8px 16px;background:var(--surface);border:1px solid var(--border);
  border-radius:100px;color:var(--text-2);font-family:inherit;font-size:13px;font-weight:600;
  cursor:pointer;transition:all .2s}
.q-nav-btn.active{background:var(--primary);border-color:var(--primary);color:#fff}
.q-nav-btn:hover:not(.active){border-color:var(--primary);color:var(--primary)}

/* Header */
.header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:40px}
.question{font-size:32px;font-weight:800;line-height:1.2;letter-spacing:-0.5px;max-width:80%;color:var(--text)}
.vote-counter{text-align:right;flex-shrink:0}
.vote-num{font-family:'Bechtle Pro',sans-serif;font-size:40px;font-weight:800;line-height:1;color:var(--primary)}
.vote-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--text-3);margin-top:4px}

/* Bars */
.options{display:flex;flex-direction:column;gap:20px}
.option-header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.option-label{font-size:18px;font-weight:600;color:var(--text)}
.option-stats{display:flex;align-items:baseline;gap:12px}
.option-pct{font-size:20px;font-weight:700;color:var(--text)}
.option-votes{font-size:13px;color:var(--text-3)}
.bar-track{width:100%;height:40px;background:var(--bar-track);border-radius:8px;overflow:hidden}
.bar-fill{height:100%;border-radius:8px;transition:width 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  min-width:0;position:relative}

/* Colors - Bechtle Cycle */
.opt-0 .bar-fill{background:var(--dark)}
.opt-1 .bar-fill{background:var(--primary)}
.opt-2 .bar-fill{background:var(--accent)}
.opt-3 .bar-fill{background:var(--text-2)}
.opt-4 .bar-fill{background:var(--dark)}
.opt-5 .bar-fill{background:var(--primary)}

@keyframes pulse{0%{transform:scale(1)}50%{transform:scale(1.02)}100%{transform:scale(1)}}
.pulse{animation:pulse .3s ease}

.loading{text-align:center;color:var(--text-2);font-size:15px;padding:80px 0}
.error{text-align:center;color:#EF4444;font-size:15px;padding:80px 0}

/* Footer Credit */
.footer-credit{text-align:center;margin-top:40px;font-size:12px;color:var(--text-3);opacity:0.75;width:100%}

/* Responsive */
@media(max-width:768px){
  .main-layout{flex-direction:column;align-items:center;gap:32px;padding-bottom:40px}
  .qr-panel{max-width:100%;min-width:0;width:100%;flex-direction:row;padding:20px}
  .qr-img-wrap img{width:100px;height:100px}
  .results-panel{width:100%}
  .question{font-size:24px}
}
</style>
</head>
<body>
<div class="main-layout" id="root">
  <!-- QR Panel (left) -->
  <div class="qr-panel hidden" id="qrPanel">
    <div class="qr-panel-title">Jetzt abstimmen</div>
    <div class="qr-img-wrap"><img id="qrImg" src="" alt="QR Code" style="display:none"></div>
    <div class="qr-cta">Scanne den Code<span>oder öffne den Link</span></div>
    <div class="qr-vote-url" id="qrUrl"></div>
  </div>

  <!-- Results Panel (right) -->
  <div class="results-panel" id="app">
    <div class="loading">Wird geladen…</div>
  </div>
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
      const qrUrl = document.getElementById('qrUrl');
      const qrPanel = document.getElementById('qrPanel');

      qrImg.src = qrData.qr;
      qrImg.style.display = 'block';
      qrUrl.textContent = qrData.vote_url;
      qrPanel.classList.remove('hidden');
    }
  } catch(e) { }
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
    + '<div class="brand-header">'
    + '<img src="/assets/pollwave-logo.svg" alt="Pollwave" class="app-logo">'
    + '<span class="logo-text">Pollwave</span>'
    + '<div class="logo-divider"></div>'
    + '<img src="/assets/Bechtle_Landscape_sRGB_Two_Tone.png" alt="Bechtle" class="company-logo">'
    + '</div>'
    + '<span class="live-badge"><span class="live-dot"></span> Live</span>'
    + '</div>'
    + navBtns
    + '<div class="header">'
    + '<h1 class="question">' + esc(q.question_text) + '</h1>'
    + '<div class="vote-counter"><div class="vote-num" id="total">' + q.total_votes + '</div>'
    + '<div class="vote-label">Stimmen</div></div></div>'
    + '<div class="options" id="opts">' + q.results.map((r, i) =>
        '<div class="option opt-' + (i % 6) + '" id="opt-' + i + '">' // Modulo for colors
        + '<div class="option-header"><span class="option-label">' + esc(r.label) + '</span>'
        + '<div class="option-stats"><span class="option-pct" id="pct-' + i + '">' + r.percentage + '%</span>'
        + '<span class="option-votes" id="cnt-' + i + '">' + r.votes + '</span></div></div>'
        + '<div class="bar-track"><div class="bar-fill" id="bar-' + i + '" style="width:' + r.percentage + '%"></div></div></div>'
      ).join('') + '</div>'
    + '<div class="footer-credit">Developed by Michael Schönburg</div>';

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

render(); // Initial render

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
