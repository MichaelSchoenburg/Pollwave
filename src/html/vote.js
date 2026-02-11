export function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const VOTE_CSS = `
  @font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO.TTF') format('truetype'); font-weight: 400; font-style: normal; }
  @font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO-BOLD.TTF') format('truetype'); font-weight: 700; font-style: normal; }
  
  :root {
    --bg:#F5F7FA; --surface:#FFFFFF; 
    --text:#075033; --text-2:#597D70; --text-3:#8FA39B;
    --primary:#23A96A; --primary-hover:#075033;
    --border:#E2E8F0;
    --shadow: 0 4px 12px rgba(7, 80, 51, 0.08);
    --radius:12px;
  }
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Bechtle Pro',sans-serif;background:var(--bg);color:var(--text);
    min-height:100vh;display:flex;flex-direction:column;padding:24px}
  
  .app-container { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; width:100%; max-width:600px; margin:0 auto; }
  
  .header { display:flex; align-items:center; justify-content:center; margin-bottom:40px; gap:20px; }
  .app-logo { height:32px; width:auto; }
  .logo-text { font-size:24px; font-weight:800; color:var(--text); letter-spacing:-0.5px; margin-right:20px; }
  .logo-divider { width:1px; height:32px; background:var(--border); }
  .company-logo { height:28px; width:auto; }
  
  .card{background:var(--surface);border-radius:var(--radius);padding:40px 32px;width:100%;
    box-shadow:var(--shadow);border:1px solid var(--border);position:relative;overflow:hidden}
  
  .badge{display:inline-block;background:rgba(35,169,106,0.1);color:var(--primary);font-size:11px;
    font-weight:700;text-transform:uppercase;letter-spacing:1px;padding:6px 14px;
    border-radius:100px;margin-bottom:16px;border:1px solid rgba(35,169,106,0.2)}
    
  .poll-meta{font-size:13px;color:var(--text-3);margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px}
  h1{font-size:24px;font-weight:800;line-height:1.3;margin-bottom:32px;color:var(--text)}
  
  .progress{display:flex;gap:6px;margin-bottom:32px;height:6px}
  .progress-dot{height:6px;flex:1;border-radius:3px;background:var(--border);transition:all .3s}
  .progress-dot.active{background:var(--primary)}
  .progress-dot.done{background:var(--text-2)}
  
  .options{display:flex;flex-direction:column;gap:12px}
  .option-btn{display:block;width:100%;padding:20px 24px;background:var(--surface);
    border:2px solid var(--border);border-radius:var(--radius);color:var(--text);
    font-family:inherit;font-size:17px;font-weight:600;
    cursor:pointer;text-align:left;transition:all .2s;position:relative}
  .option-btn:hover{border-color:var(--primary);transform:translateY(-2px);box-shadow:0 4px 12px rgba(35,169,106,0.1)}
  .option-btn:active{background:var(--primary);border-color:var(--primary);color:#fff;transform:translateY(0)}
  
  .status-icon{font-size:64px;margin-bottom:24px;color:var(--primary)}
  .status-title{font-size:24px;font-weight:800;margin-bottom:12px;color:var(--text)}
  .status-text{font-size:16px;color:var(--text-2);line-height:1.6}
  .center{text-align:center;padding:40px 20px}
  
  .error-card{border-color:rgba(239,68,68,0.3)}
  .error-card .status-icon{color:#EF4444}
  
  .footer{margin-top:40px;text-align:center;font-size:12px;color:var(--text-3);opacity:0.7}
`;

function shell(title, body) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<link rel="icon" href="/assets/favicon.svg">
<style>${VOTE_CSS}</style>
</head>
<body>
  <div class="app-container">
    <div class="header">
      <img src="/assets/pollwave-logo.svg" alt="Pollwave" class="app-logo">
      <span class="logo-text">Pollwave</span>
      <div class="logo-divider"></div>
      <img src="/assets/Bechtle_Landscape_sRGB_Two_Tone.png" alt="Bechtle" class="company-logo">
    </div>
    ${body}
    <div class="footer">Developed by Michael Schönburg</div>
  </div>
</body>
</html>`;
}

export function votePage(poll, question, currentNum, totalNum, voterToken) {
  let dots = '';
  for (let i = 0; i < totalNum; i++) {
    let cls = '';
    if (i < currentNum - 1) cls = 'done';
    else if (i === currentNum - 1) cls = 'active';
    dots += `<div class="progress-dot ${cls}"></div>`;
  }

  const options = question.options.map((opt, i) => `
    <form method="POST" action="/vote/${poll.id}/q/${question.id}" style="margin:0">
      <input type="hidden" name="option_index" value="${i}">
      <input type="hidden" name="voter_token" value="${esc(voterToken)}">
      <button type="submit" class="option-btn">
        ${esc(opt)}
      </button>
    </form>
  `).join('');

  return shell(`${poll.title}`, `
    <div class="card">
      <div class="poll-meta">${esc(poll.title)}</div>
      <div class="progress">${dots}</div>
      <h1>${esc(question.question_text)}</h1>
      <div class="options">${options}</div>
      <div style="margin-top:24px;text-align:right;font-size:12px;color:var(--text-3);font-weight:600">FRAGE ${currentNum} / ${totalNum}</div>
    </div>
  `);
}

export function thankYouPage() {
  return shell('Danke!', `
    <div class="card center">
      <div class="status-icon">✓</div>
      <div class="status-title">Vielen Dank!</div>
      <p class="status-text">Deine Antworten wurden gespeichert.<br>Du kannst dieses Fenster jetzt schließen.</p>
    </div>
  `);
}

export function alreadyVotedPage() {
  return shell('Bereits abgestimmt', `
    <div class="card center">
      <div class="status-icon">✓</div>
      <div class="status-title">Bereits abgestimmt</div>
      <p class="status-text">Du hast an dieser Umfrage bereits teilgenommen.</p>
    </div>
  `);
}

export function pollClosedPage() {
  return shell('Geschlossen', `
    <div class="card center">
      <div class="status-icon" style="color:var(--text-3)">🔒</div>
      <div class="status-title">Umfrage geschlossen</div>
      <p class="status-text">Diese Umfrage ist momentan nicht aktiv.</p>
    </div>
  `);
}

export function notFoundPage() {
  return shell('404', `
    <div class="card error-card center">
      <div class="status-icon">?</div>
      <div class="status-title">Nicht gefunden</div>
      <p class="status-text">Die gesuchte Umfrage existiert nicht.</p>
    </div>
  `);
}

export function errorPage(msg) {
  return shell('Fehler', `
    <div class="card error-card center">
      <div class="status-icon">!</div>
      <div class="status-title">Hoppla</div>
      <p class="status-text">${esc(msg)}</p>
    </div>
  `);
}
