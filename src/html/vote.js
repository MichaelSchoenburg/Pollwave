function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const VOTE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'DM Sans',sans-serif;background:#0f0f1a;color:#e8e8f0;
    min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px}
  .card{background:#1a1a2e;border-radius:20px;padding:40px 32px;width:100%;max-width:480px;
    box-shadow:0 8px 40px rgba(0,0,0,.4)}
  .badge{display:inline-block;background:rgba(99,102,241,.15);color:#818cf8;font-size:11px;
    font-weight:700;text-transform:uppercase;letter-spacing:1.5px;padding:6px 14px;
    border-radius:100px;margin-bottom:16px}
  .poll-title{font-size:13px;color:#7878a0;margin-bottom:4px}
  h1{font-size:22px;font-weight:700;line-height:1.3;margin-bottom:28px;color:#f0f0ff}
  .progress{display:flex;gap:6px;margin-bottom:24px}
  .progress-dot{height:4px;flex:1;border-radius:2px;background:#252542}
  .progress-dot.active{background:#6366f1}
  .progress-dot.done{background:#34d399}
  .options{display:flex;flex-direction:column;gap:10px}
  .option-btn{display:block;width:100%;padding:18px 24px;background:#252542;
    border:2px solid #2f2f52;border-radius:14px;color:#e8e8f0;
    font-family:'DM Sans',sans-serif;font-size:17px;font-weight:500;
    cursor:pointer;text-align:left}
  .option-btn:hover{background:#2d2d50;border-color:#6366f1}
  .option-btn:active{background:#6366f1;border-color:#6366f1;color:#fff}
  .status-icon{font-size:56px;margin-bottom:16px}
  .status-title{font-size:22px;font-weight:700;margin-bottom:8px;color:#f0f0ff}
  .status-text{font-size:15px;color:#9898b0;line-height:1.5}
  .center{text-align:center}
  .error-card{background:#2e1a1a;border:1px solid #5c2626}
`;

function shell(title, body) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<style>${VOTE_CSS}</style>
</head>
<body>${body}</body>
</html>`;
}

export function votePage(poll, question, currentNum, totalNum, voterToken) {
  const progressDots = Array.from({ length: totalNum }, (_, i) => {
    const cls = i < currentNum - 1 ? 'done' : i === currentNum - 1 ? 'active' : '';
    return `<div class="progress-dot ${cls}"></div>`;
  }).join('');

  const options = question.options.map((opt, i) => `
    <form method="POST" action="/vote/${poll.id}/q/${question.id}">
      <input type="hidden" name="option_index" value="${i}">
      <input type="hidden" name="voter_token" value="${esc(voterToken)}">
      <button type="submit" class="option-btn">${esc(opt)}</button>
    </form>
  `).join('');

  return shell(`${poll.title} – Frage ${currentNum}`, `
    <div class="card">
      <div class="badge">Frage ${currentNum} von ${totalNum}</div>
      <div class="poll-title">${esc(poll.title)}</div>
      <div class="progress">${progressDots}</div>
      <h1>${esc(question.question_text)}</h1>
      <div class="options">${options}</div>
    </div>
  `);
}

export function thankYouPage() {
  return shell('Danke!', `
    <div class="card center">
      <div class="status-icon">✓</div>
      <div class="status-title">Alle Fragen beantwortet!</div>
      <p class="status-text">Vielen Dank für deine Teilnahme. Du kannst diese Seite jetzt schließen.</p>
    </div>
  `);
}

export function alreadyVotedPage() {
  return shell('Bereits abgestimmt', `
    <div class="card center">
      <div class="status-icon">🗳</div>
      <div class="status-title">Bereits abgestimmt</div>
      <p class="status-text">Du hast an dieser Umfrage bereits teilgenommen.</p>
    </div>
  `);
}

export function pollClosedPage() {
  return shell('Umfrage geschlossen', `
    <div class="card center">
      <div class="status-icon">🔒</div>
      <div class="status-title">Umfrage geschlossen</div>
      <p class="status-text">Diese Umfrage nimmt keine Stimmen mehr entgegen.</p>
    </div>
  `);
}

export function notFoundPage() {
  return shell('Nicht gefunden', `
    <div class="card error-card center">
      <div class="status-icon">?</div>
      <div class="status-title">Nicht gefunden</div>
      <p class="status-text">Diese Umfrage existiert nicht.</p>
    </div>
  `);
}

export function errorPage(msg) {
  return shell('Fehler', `
    <div class="card error-card center">
      <div class="status-icon">!</div>
      <div class="status-title">Fehler</div>
      <p class="status-text">${esc(msg)}</p>
    </div>
  `);
}
