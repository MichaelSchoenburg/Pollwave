export function adminPage() {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pollwave – Admin</title>
<link rel="icon" href="/assets/favicon.svg">
<style>
@font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO.TTF') format('truetype'); font-weight: 400; font-style: normal; }
@font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO-BOLD.TTF') format('truetype'); font-weight: 700; font-style: normal; }
@font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO-ITALIC.TTF') format('truetype'); font-weight: 400; font-style: italic; }
@font-face { font-family: 'Bechtle Pro'; src: url('/fonts/BECHTLEPRO-BOLDITALIC.TTF') format('truetype'); font-weight: 700; font-style: italic; }

:root {
  --bg:#F5F7FA; --surface:#FFFFFF; --surface-2:#F0F2F5;
  --border:#E2E8F0; --border-focus:#23A96A;
  --text:#075033; --text-2:#597D70; --text-3:#8FA39B;
  --accent:#23A96A; --accent-hover:#075033; --accent-bg:rgba(35,169,106,0.1);
  --green:#23A96A; --green-bg:rgba(35,169,106,0.1);
  --red:#EF4444; --red-bg:rgba(239,68,68,0.1);
  --yellow:#F59E0B;
  --radius:8px; --radius-sm:6px;
  --shadow: 0 4px 12px rgba(7, 80, 51, 0.08);
}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Bechtle Pro',sans-serif;background:var(--bg);color:var(--text);min-height:100vh}

/* Layout */
.app{max-width:960px;margin:0 auto;padding:32px 24px}
.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:48px}

.brand-header { display:flex; align-items:center; gap:20px; }
.app-logo { height:32px; width:auto; }
.logo-text { font-size:24px; font-weight:800; color:var(--text); letter-spacing:-0.5px; margin-right:20px; }
.logo-divider { width:1px; height:32px; background:var(--border); }
.company-logo { height:28px; width:auto; }

.user-info{display:flex;align-items:center;gap:16px;font-size:14px;color:var(--text-2);font-weight:500}
.btn-logout{padding:8px 16px;background:transparent;border:1px solid var(--border);
  border-radius:var(--radius);color:var(--text-2);font-size:13px;font-family:inherit;cursor:pointer;transition:all .2s}
.btn-logout:hover{border-color:var(--red);color:var(--red);background:var(--surface)}

/* Cards */
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:32px;margin-bottom:24px;box-shadow:var(--shadow)}
.card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}
.card-title{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--text-3)}

/* Inputs */
input[type="text"],input[type="email"],input[type="password"]{
  width:100%;padding:12px 16px;background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius-sm);color:var(--text);font-family:inherit;font-size:15px;outline:none;transition:border-color .2s}
input:focus{border-color:var(--border-focus);box-shadow:0 0 0 3px rgba(35,169,106,0.15)}
input::placeholder{color:var(--text-3)}
label{display:block;font-size:13px;font-weight:600;color:var(--text-2);margin-bottom:8px}

/* Buttons */
.btn{padding:10px 20px;border:none;border-radius:var(--radius-sm);font-family:inherit;
  font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:all .2s}
.btn-primary{background:var(--accent);color:#fff}
.btn-primary:hover{background:var(--accent-hover);transform:translateY(-1px)}
.btn-secondary{background:var(--surface);border:1px solid var(--border);color:var(--text-2)}
.btn-secondary:hover{border-color:var(--accent);color:var(--accent)}
.btn-danger{background:var(--red-bg);color:var(--red);border:1px solid transparent}
.btn-danger:hover{background:#FEE2E2}
.btn-sm{padding:6px 12px;font-size:13px}
.btn-icon{width:36px;height:36px;padding:0;display:flex;align-items:center;justify-content:center;
  background:transparent;border:1px solid transparent;border-radius:var(--radius-sm);color:var(--text-3);
  font-size:18px;cursor:pointer;transition:all .2s}
.btn-icon:hover{background:var(--surface-2);color:var(--text)}
.btn:disabled{opacity:.6;cursor:not-allowed;transform:none!important}

/* Badge */
.badge{display:inline-block;padding:4px 10px;border-radius:100px;font-size:11px;
  font-weight:700;text-transform:uppercase;letter-spacing:0.5px}
.badge-active{background:var(--green-bg);color:var(--green);border:1px solid rgba(35,169,106,0.2)}
.badge-closed{background:var(--red-bg);color:var(--red);border:1px solid rgba(239,68,68,0.2)}

/* Poll list */
.poll-item{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
  padding:24px;margin-bottom:12px;cursor:pointer;transition:all .2s;box-shadow:var(--shadow)}
.poll-item:hover{border-color:var(--accent);transform:translateY(-2px)}
.poll-item-header{display:flex;justify-content:space-between;align-items:center}
.poll-item-title{font-size:18px;font-weight:700;color:var(--text)}
.poll-item-meta{font-size:13px;color:var(--text-3);margin-top:8px;display:flex;align-items:center;gap:16px}
.poll-actions{display:flex;gap:4px}

/* Question editor */
.q-item{background:var(--surface-2);border:1px solid transparent;border-radius:var(--radius);
  padding:20px;margin-bottom:12px}
.q-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px}
.q-title{font-size:16px;font-weight:600;color:var(--text)}
.q-options{display:flex;flex-wrap:wrap;gap:8px}
.q-option-tag{background:var(--surface);padding:6px 14px;border-radius:100px;font-size:13px;color:var(--text-2);
  border:1px solid var(--border);font-weight:500}
.q-num{font-size:12px;color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;display:block}

/* QR / share */
.share-section{text-align:center;padding:24px 0}
.qr-wrap{background:#fff;border-radius:16px;padding:20px;display:inline-block;margin-bottom:24px;
  box-shadow:0 8px 30px rgba(0,0,0,0.05);border:1px solid var(--border)}
.qr-wrap img{width:220px;height:220px;display:block}
.url-box{background:var(--surface-2);border:1px solid var(--border);border-radius:var(--radius-sm);
  padding:14px 60px 14px 16px;font-family:'JetBrains Mono',monospace;font-size:13px;
  word-break:break-all;color:var(--text);text-align:left;margin-bottom:12px;
  cursor:pointer;position:relative;transition:border-color .2s}
.url-box:hover{border-color:var(--accent)}
.copy-badge{position:absolute;right:8px;top:50%;transform:translateY(-50%);
  font-family:'Bechtle Pro',sans-serif;font-size:11px;font-weight:700;
  padding:6px 12px;border-radius:6px;pointer-events:none;
  background:var(--surface);border:1px solid var(--border);color:var(--text-2)}
.copy-badge.copied{background:var(--green);border-color:var(--green);color:#fff}
.url-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;
  color:var(--text-3);margin:20px 0 8px;text-align:left}

/* Modal overlay */
.modal-bg{position:fixed;inset:0;background:rgba(7,80,51,0.4);backdrop-filter:blur(4px);display:flex;
  align-items:center;justify-content:center;z-index:100;padding:24px}
.modal{background:var(--surface);border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,0.1);
  padding:40px;width:100%;max-width:560px;max-height:90vh;overflow-y:auto}
.modal h2{font-size:24px;font-weight:800;margin-bottom:32px;color:var(--text)}
.modal-actions{display:flex;justify-content:flex-end;gap:12px;margin-top:32px;padding-top:24px;border-top:1px solid var(--border)}

/* Form groups */
.form-group{margin-bottom:20px}
.option-inputs{display:flex;flex-direction:column;gap:12px;margin-bottom:16px}
.option-row{display:flex;gap:12px;align-items:center}
.option-row input{flex:1}
.option-num{width:28px;text-align:center;font-size:13px;font-weight:700;color:var(--text-3)}

/* Login */
.login-wrap{display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;background:var(--bg)}
.login-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;
  padding:48px 40px;width:100%;max-width:440px;box-shadow:var(--shadow)}
.login-card h1{font-size:28px;font-weight:800;margin-bottom:12px;color:var(--text)}
.login-card p{font-size:15px;color:var(--text-2);margin-bottom:32px;line-height:1.5}
.login-error{color:var(--red);background:var(--red-bg);padding:12px;border-radius:var(--radius-sm);
  font-size:13px;margin-bottom:20px;display:none;font-weight:500}

/* Empty state */
.empty{text-align:center;padding:80px 20px;color:var(--text-3)}
.empty-icon{font-size:56px;margin-bottom:16px;color:var(--border)}
.empty p{font-size:16px;margin-bottom:24px}

/* Footer Credit */
.footer-credit{text-align:center;margin-top:40px;font-size:12px;color:var(--text-3);opacity:0.75}

/* Flex helpers */
.flex{display:flex}.gap-8{gap:8px}.gap-16{gap:16px}.items-center{align-items:center}
.justify-between{justify-content:space-between}.mb-16{margin-bottom:16px}
.hidden{display:none!important}
</style>
</head>
<body>

<!-- ═══ Login Screen ═══ -->
<div id="loginScreen" class="login-wrap">
  <div class="login-card">
    <div class="brand-header" style="justify-content:center;margin-bottom:32px">
      <img src="/assets/pollwave-logo.svg" alt="Pollwave" class="app-logo">
      <span class="logo-text">Pollwave</span>
      <div class="logo-divider"></div>
      <img src="/assets/Bechtle_Landscape_sRGB_Two_Tone.png" alt="Bechtle" class="company-logo">
    </div>
    <h1>Admin Login</h1>
    <p>Melde dich an, um Umfragen zu verwalten.</p>
    <div class="login-error" id="loginError"></div>
    <div class="form-group">
      <label for="loginEmail">E-Mail</label>
      <input type="email" id="loginEmail" placeholder="admin@example.com">
    </div>
    <div class="form-group">
      <label for="loginPassword">Passwort</label>
      <input type="password" id="loginPassword" placeholder="••••••••">
    </div>
    <button class="btn btn-primary" style="width:100%;margin-top:8px" id="loginBtn">Anmelden</button>
  </div>
</div>

<!-- ═══ Main App ═══ -->
<div id="mainApp" class="app hidden">
  <div class="header">
    <div class="brand-header">
      <img src="/assets/pollwave-logo.svg" alt="Pollwave" class="app-logo">
      <span class="logo-text">Pollwave</span>
      <div class="logo-divider"></div>
      <img src="/assets/Bechtle_Landscape_sRGB_Two_Tone.png" alt="Bechtle" class="company-logo">
    </div>
    <div class="user-info">
      <span id="userEmail"></span>
      <button class="btn-logout" id="logoutBtn">Abmelden</button>
    </div>
  </div>

  <!-- Poll List View -->
  <div id="pollListView">
    <div class="flex justify-between items-center mb-16">
      <h2 style="font-size:22px;font-weight:800">Meine Umfragen</h2>
      <button class="btn btn-primary" id="createPollBtn">+ Neue Umfrage</button>
    </div>
    <div id="pollList"></div>
  </div>

  <!-- Poll Detail View -->
  <div id="pollDetailView" class="hidden">
    <button class="btn btn-secondary btn-sm" id="backBtn" style="margin-bottom:20px">← Zurück</button>

    <div class="flex justify-between items-center mb-16">
      <div>
        <h2 id="detailTitle" style="font-size:22px;font-weight:800"></h2>
        <div class="flex gap-8 items-center" style="margin-top:8px">
          <span id="detailBadge" class="badge"></span>
          <button class="btn btn-sm btn-secondary" id="toggleActiveBtn"></button>
        </div>
      </div>
      <div class="flex gap-8">
        <button class="btn btn-secondary btn-sm" id="shareBtn">QR & Links</button>
        <button class="btn btn-primary btn-sm" id="addQuestionBtn">+ Frage hinzufügen</button>
      </div>
    </div>

    <div id="questionList"></div>
  </div>
  <div class="footer-credit">Developed by Michael Schönburg</div>
</div>

<!-- ═══ Modals ═══ -->
<div id="modalContainer"></div>

<script>
// ─── State ───
let token = null;
let currentUser = null;
let polls = [];
let currentPoll = null;
let currentQuestions = [];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ─── API helpers ───
async function api(path, opts = {}) {
  const headers = { ...opts.headers };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  if (opts.body && typeof opts.body === 'object') {
    headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(opts.body);
  }
  const res = await fetch(path, { ...opts, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Fehler');
  return data;
}

// ─── Auth ───
$('#loginBtn').onclick = async () => {
  const email = $('#loginEmail').value.trim();
  const password = $('#loginPassword').value;
  const errEl = $('#loginError');
  errEl.style.display = 'none';

  try {
    const data = await api('/admin/api/auth/login', {
      method: 'POST',
      body: { email, password }
    });
    token = data.token;
    currentUser = data.user;
    showApp();
  } catch (e) {
    errEl.textContent = e.message;
    errEl.style.display = 'block';
  }
};

$('#loginPassword').onkeydown = (e) => { if (e.key === 'Enter') $('#loginBtn').click(); };

$('#logoutBtn').onclick = () => {
  token = null;
  currentUser = null;
  $('#mainApp').classList.add('hidden');
  $('#loginScreen').style.display = 'flex';
};

function showApp() {
  $('#loginScreen').style.display = 'none';
  $('#mainApp').classList.remove('hidden');
  $('#userEmail').textContent = currentUser.email;
  loadPolls();
}

// ─── Polls ───
async function loadPolls() {
  polls = await api('/admin/api/polls');
  renderPollList();
}

function renderPollList() {
  $('#pollListView').classList.remove('hidden');
  $('#pollDetailView').classList.add('hidden');

  if (polls.length === 0) {
    $('#pollList').innerHTML = '<div class="empty"><div class="empty-icon">📊</div><p>Noch keine Umfragen erstellt.</p></div>';
    return;
  }

  $('#pollList').innerHTML = polls.map(p => {
    const badge = p.is_active
      ? '<span class="badge badge-active">Aktiv</span>'
      : '<span class="badge badge-closed">Geschlossen</span>';
    const date = new Date(p.created_at).toLocaleDateString('de-DE');
    return '<div class="poll-item" data-id="' + p.id + '">'
      + '<div class="poll-item-header">'
      + '<div><div class="poll-item-title">' + esc(p.title) + '</div>'
      + '<div class="poll-item-meta">' + badge + '<span>' + (p.question_count || 0) + ' Fragen</span><span>' + date + '</span></div></div>'
      + '<div class="poll-actions">'
      + '<button class="btn-icon edit-poll" data-id="' + p.id + '" title="Bearbeiten">✎</button>'
      + '<button class="btn-icon delete-poll" data-id="' + p.id + '" title="Löschen" style="color:var(--red)">✕</button>'
      + '</div></div></div>';
  }).join('');

  // Click handlers
  $$('.poll-item').forEach(el => {
    el.onclick = (e) => {
      if (e.target.closest('.edit-poll') || e.target.closest('.delete-poll')) return;
      openPollDetail(el.dataset.id);
    };
  });

  $$('.edit-poll').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const p = polls.find(x => x.id === btn.dataset.id);
      showModal('Umfrage bearbeiten', [
        { key: 'title', label: 'Titel', value: p.title }
      ], async (vals) => {
        await api('/admin/api/polls/' + p.id, { method: 'PUT', body: { title: vals.title } });
        loadPolls();
      });
    };
  });

  $$('.delete-poll').forEach(btn => {
    btn.onclick = async (e) => {
      e.stopPropagation();
      if (!confirm('Umfrage wirklich löschen? Alle Fragen und Stimmen werden gelöscht.')) return;
      await api('/admin/api/polls/' + btn.dataset.id, { method: 'DELETE' });
      loadPolls();
    };
  });
}

$('#createPollBtn').onclick = () => {
  showModal('Neue Umfrage', [
    { key: 'title', label: 'Titel', placeholder: 'z.B. Team Meeting 15.01.' }
  ], async (vals) => {
    await api('/admin/api/polls', { method: 'POST', body: { title: vals.title } });
    loadPolls();
  });
};

// ─── Poll Detail ───
async function openPollDetail(pollId) {
  currentPoll = polls.find(p => p.id === pollId);
  currentQuestions = await api('/admin/api/polls/' + pollId + '/questions');

  $('#pollListView').classList.add('hidden');
  $('#pollDetailView').classList.remove('hidden');

  $('#detailTitle').textContent = currentPoll.title;

  if (currentPoll.is_active) {
    $('#detailBadge').className = 'badge badge-active';
    $('#detailBadge').textContent = 'Aktiv';
    $('#toggleActiveBtn').textContent = 'Abstimmung schließen';
  } else {
    $('#detailBadge').className = 'badge badge-closed';
    $('#detailBadge').textContent = 'Geschlossen';
    $('#toggleActiveBtn').textContent = 'Abstimmung öffnen';
  }

  renderQuestions();
}

$('#backBtn').onclick = () => {
  currentPoll = null;
  loadPolls();
};

$('#toggleActiveBtn').onclick = async () => {
  await api('/admin/api/polls/' + currentPoll.id, {
    method: 'PUT',
    body: { is_active: !currentPoll.is_active }
  });
  currentPoll.is_active = !currentPoll.is_active;
  const p = polls.find(x => x.id === currentPoll.id);
  if (p) p.is_active = currentPoll.is_active;
  openPollDetail(currentPoll.id);
};

$('#shareBtn').onclick = async () => {
  const data = await api('/admin/api/polls/' + currentPoll.id + '/qr');
  const host = location.origin;
  const resultsUrl = host + '/results?id=' + currentPoll.id;
  const embedCode = '<iframe src="' + resultsUrl + '" width="800" height="600" frameborder="0"></iframe>';

  $('#modalContainer').innerHTML = '<div class="modal-bg" onclick="if(event.target===this)this.remove()">'
    + '<div class="modal">'
    + '<h2>Teilen & Einbetten</h2>'
    + '<div class="share-section">'
    + '<div class="qr-wrap"><img src="' + data.qr + '" alt="QR Code"></div>'
    + '<div class="url-label">Voting-Link (für Teilnehmer)</div>'
    + '<div class="url-box" onclick="copyUrl(this)">' + esc(data.vote_url) + '<span class="copy-badge">Kopieren</span></div>'
    + '<div class="url-label">Ergebnis-Link (für Präsentation)</div>'
    + '<div class="url-box" onclick="copyUrl(this)">' + esc(resultsUrl) + '<span class="copy-badge">Kopieren</span></div>'
    + '<div class="url-label">Embed-Code</div>'
    + '<div class="url-box" onclick="copyUrl(this)">' + esc(embedCode) + '<span class="copy-badge">Kopieren</span></div>'
    + '</div>'
    + '<div class="modal-actions"><button class="btn btn-secondary" onclick="this.closest(\\'.modal-bg\\').remove()">Schließen</button></div>'
    + '</div></div>';
};

// ─── Questions ───
function renderQuestions() {
  if (currentQuestions.length === 0) {
    $('#questionList').innerHTML = '<div class="empty"><div class="empty-icon">❓</div><p>Noch keine Fragen. Füge die erste hinzu!</p></div>';
    return;
  }

  $('#questionList').innerHTML = currentQuestions.map((q, i) => {
    const tags = q.options.map(o => '<span class="q-option-tag">' + esc(o) + '</span>').join('');
    return '<div class="q-item" data-id="' + q.id + '">'
      + '<div class="q-header">'
      + '<div><span class="q-num">Frage ' + (i + 1) + '</span>'
      + '<div class="q-title">' + esc(q.question_text) + '</div></div>'
      + '<div class="flex gap-8">'
      + '<button class="btn-icon edit-q" data-idx="' + i + '" title="Bearbeiten">✎</button>'
      + '<button class="btn-icon delete-q" data-id="' + q.id + '" title="Löschen" style="color:var(--red)">✕</button>'
      + '</div></div>'
      + '<div class="q-options">' + tags + '</div>'
      + '</div>';
  }).join('');

  $$('.edit-q').forEach(btn => {
    btn.onclick = () => {
      const q = currentQuestions[parseInt(btn.dataset.idx)];
      showQuestionModal('Frage bearbeiten', q.question_text, q.options, async (text, opts) => {
        await api('/admin/api/polls/' + currentPoll.id + '/questions/' + q.id, {
          method: 'PUT',
          body: { question_text: text, options: opts }
        });
        openPollDetail(currentPoll.id);
      });
    };
  });

  $$('.delete-q').forEach(btn => {
    btn.onclick = async () => {
      if (!confirm('Frage wirklich löschen?')) return;
      await api('/admin/api/polls/' + currentPoll.id + '/questions/' + btn.dataset.id, { method: 'DELETE' });
      openPollDetail(currentPoll.id);
    };
  });
}

$('#addQuestionBtn').onclick = () => {
  showQuestionModal('Neue Frage', '', ['', ''], async (text, opts) => {
    await api('/admin/api/polls/' + currentPoll.id + '/questions', {
      method: 'POST',
      body: { question_text: text, options: opts }
    });
    openPollDetail(currentPoll.id);
  });
};

// ─── Modals ───
function showModal(title, fields, onSave) {
  const fieldsHtml = fields.map(f =>
    '<div class="form-group">'
    + '<label>' + esc(f.label) + '</label>'
    + '<input type="text" id="modal_' + f.key + '" placeholder="' + esc(f.placeholder || '') + '" value="' + esc(f.value || '') + '">'
    + '</div>'
  ).join('');

  $('#modalContainer').innerHTML = '<div class="modal-bg" onclick="if(event.target===this)this.remove()">'
    + '<div class="modal"><h2>' + esc(title) + '</h2>'
    + fieldsHtml
    + '<div class="modal-actions">'
    + '<button class="btn btn-secondary" onclick="this.closest(\\'.modal-bg\\').remove()">Abbrechen</button>'
    + '<button class="btn btn-primary" id="modalSave">Speichern</button>'
    + '</div></div></div>';

  $('#modalSave').onclick = async () => {
    const vals = {};
    fields.forEach(f => { vals[f.key] = $('#modal_' + f.key).value.trim(); });
    try {
      await onSave(vals);
      $('.modal-bg')?.remove();
    } catch (e) { alert(e.message); }
  };
}

function showQuestionModal(title, questionText, options, onSave) {
  let opts = [...options];
  if (opts.length < 2) opts = ['', ''];

  function renderInner() {
    const optRows = opts.map((o, i) =>
      '<div class="option-row">'
      + '<span class="option-num">' + (i + 1) + '</span>'
      + '<input type="text" class="modal-opt-input" value="' + esc(o) + '" placeholder="Option ' + (i + 1) + '">'
      + (opts.length > 2 ? '<button class="btn-icon" onclick="window._removeOpt(' + i + ')" style="color:var(--red)">✕</button>' : '')
      + '</div>'
    ).join('');

    $('#modalContainer').innerHTML = '<div class="modal-bg" onclick="if(event.target===this)this.remove()">'
      + '<div class="modal"><h2>' + esc(title) + '</h2>'
      + '<div class="form-group"><label>Fragetext</label>'
      + '<input type="text" id="modalQText" placeholder="Was möchtest du fragen?" value="' + esc(questionText) + '">'
      + '</div>'
      + '<div class="form-group"><label>Antwortoptionen</label>'
      + '<div class="option-inputs">' + optRows + '</div>'
      + (opts.length < 8 ? '<button class="btn btn-sm btn-secondary" onclick="window._addOpt()">+ Option</button>' : '')
      + '</div>'
      + '<div class="modal-actions">'
      + '<button class="btn btn-secondary" onclick="this.closest(\\'.modal-bg\\').remove()">Abbrechen</button>'
      + '<button class="btn btn-primary" id="modalQSave">Speichern</button>'
      + '</div></div></div>';

    $('#modalQSave').onclick = async () => {
      const text = $('#modalQText').value.trim();
      const finalOpts = [...$$('.modal-opt-input')].map(el => el.value.trim()).filter(v => v);
      if (!text) return alert('Fragetext erforderlich');
      if (finalOpts.length < 2) return alert('Mindestens 2 Optionen');
      try {
        await onSave(text, finalOpts);
        $('.modal-bg')?.remove();
      } catch (e) { alert(e.message); }
    };
  }

  window._addOpt = () => {
    // Capture current values before re-render
    const inputs = $$('.modal-opt-input');
    opts = [...inputs].map(el => el.value);
    questionText = $('#modalQText')?.value || questionText;
    opts.push('');
    renderInner();
  };

  window._removeOpt = (idx) => {
    const inputs = $$('.modal-opt-input');
    opts = [...inputs].map(el => el.value);
    questionText = $('#modalQText')?.value || questionText;
    opts.splice(idx, 1);
    renderInner();
  };

  renderInner();
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s || '';
  return d.innerHTML;
}

function copyUrl(el) {
  const badge = el.querySelector('.copy-badge');
  const text = el.childNodes[0].textContent;
  navigator.clipboard.writeText(text).then(() => {
    badge.textContent = 'Kopiert!';
    badge.classList.add('copied');
    setTimeout(() => {
      badge.textContent = 'Kopieren';
      badge.classList.remove('copied');
    }, 1500);
  });
}
</script>
</body>
</html>`;
}
