export function adminPage() {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pollwave – Admin</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root {
  --bg:#0a0a14; --surface:#12122a; --surface-2:#1a1a38;
  --border:#262650; --border-focus:#6366f1;
  --text:#e8e8f0; --text-2:#a0a0c0; --text-3:#6868a0;
  --accent:#6366f1; --accent-hover:#818cf8; --accent-bg:rgba(99,102,241,.1);
  --green:#34d399; --green-bg:rgba(52,211,153,.1);
  --red:#f87171; --red-bg:rgba(248,113,113,.08);
  --yellow:#fbbf24;
  --radius:14px; --radius-sm:10px;
}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);min-height:100vh}

/* Layout */
.app{max-width:860px;margin:0 auto;padding:32px 24px}
.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:40px}
.logo{display:flex;align-items:center;gap:12px}
.logo-mark{width:36px;height:36px;background:var(--accent);border-radius:10px;
  display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;color:#fff}
.logo-text{font-size:20px;font-weight:800;letter-spacing:-.5px}
.logo-text span{color:var(--accent)}
.user-info{display:flex;align-items:center;gap:16px;font-size:13px;color:var(--text-3)}
.btn-logout{padding:8px 16px;background:transparent;border:1px solid var(--border);
  border-radius:8px;color:var(--text-2);font-size:13px;font-family:inherit;cursor:pointer}
.btn-logout:hover{border-color:var(--red);color:var(--red)}

/* Cards */
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:28px;margin-bottom:16px}
.card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
.card-title{font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--text-3)}

/* Inputs */
input[type="text"],input[type="email"],input[type="password"]{
  width:100%;padding:13px 16px;background:var(--surface-2);border:1.5px solid var(--border);
  border-radius:var(--radius-sm);color:var(--text);font-family:inherit;font-size:15px;outline:none}
input:focus{border-color:var(--border-focus);box-shadow:0 0 0 3px rgba(99,102,241,.15)}
input::placeholder{color:#4a4a70}
label{display:block;font-size:13px;font-weight:500;color:var(--text-3);margin-bottom:6px}

/* Buttons */
.btn{padding:12px 24px;border:none;border-radius:var(--radius-sm);font-family:inherit;
  font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:8px}
.btn-primary{background:var(--accent);color:#fff}
.btn-primary:hover{background:var(--accent-hover)}
.btn-secondary{background:var(--surface-2);border:1px solid var(--border);color:var(--text)}
.btn-secondary:hover{border-color:var(--accent)}
.btn-danger{background:var(--red-bg);color:var(--red);border:1px solid transparent}
.btn-danger:hover{border-color:var(--red)}
.btn-sm{padding:8px 14px;font-size:13px;border-radius:8px}
.btn-icon{width:36px;height:36px;padding:0;display:flex;align-items:center;justify-content:center;
  background:transparent;border:1px solid var(--border);border-radius:8px;color:var(--text-2);
  font-size:16px;cursor:pointer}
.btn-icon:hover{border-color:var(--accent);color:var(--accent)}
.btn:disabled{opacity:.4;cursor:not-allowed}

/* Badge */
.badge{display:inline-block;padding:4px 12px;border-radius:100px;font-size:11px;
  font-weight:700;text-transform:uppercase;letter-spacing:1px}
.badge-active{background:var(--green-bg);color:var(--green)}
.badge-closed{background:var(--red-bg);color:var(--red)}

/* Poll list */
.poll-item{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
  padding:20px 24px;margin-bottom:10px;cursor:pointer;transition:border-color .15s}
.poll-item:hover{border-color:var(--accent)}
.poll-item-header{display:flex;justify-content:space-between;align-items:center}
.poll-item-title{font-size:17px;font-weight:600}
.poll-item-meta{font-size:12px;color:var(--text-3);margin-top:6px;display:flex;gap:16px}
.poll-actions{display:flex;gap:8px}

/* Question editor */
.q-item{background:var(--surface-2);border:1px solid var(--border);border-radius:var(--radius-sm);
  padding:18px 20px;margin-bottom:10px}
.q-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px}
.q-title{font-size:15px;font-weight:600}
.q-options{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.q-option-tag{background:var(--surface);padding:4px 12px;border-radius:6px;font-size:13px;color:var(--text-2)}
.q-num{font-size:12px;color:var(--text-3);font-weight:600}

/* QR / share */
.share-section{text-align:center;padding:20px 0}
.qr-wrap{background:#fff;border-radius:16px;padding:16px;display:inline-block;margin-bottom:20px}
.qr-wrap img{width:200px;height:200px;display:block}
.url-box{background:var(--surface-2);border:1px solid var(--border);border-radius:var(--radius-sm);
  padding:12px 52px 12px 16px;font-family:'JetBrains Mono',monospace;font-size:12px;
  word-break:break-all;color:var(--accent);text-align:left;margin-bottom:8px;
  cursor:pointer;position:relative}
.url-box:hover{border-color:var(--accent)}
.copy-badge{position:absolute;right:8px;top:50%;transform:translateY(-50%);
  font-family:'DM Sans',sans-serif;font-size:11px;font-weight:600;
  padding:4px 10px;border-radius:6px;pointer-events:none;
  background:var(--surface);border:1px solid var(--border);color:var(--text-3)}
.copy-badge.copied{background:var(--green);border-color:var(--green);color:#fff}
.url-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;
  color:var(--text-3);margin:16px 0 6px;text-align:left}

/* Modal overlay */
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;
  align-items:center;justify-content:center;z-index:100;padding:24px}
.modal{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
  padding:32px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto}
.modal h2{font-size:20px;font-weight:700;margin-bottom:20px}
.modal-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:24px}

/* Form groups */
.form-group{margin-bottom:18px}
.option-inputs{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}
.option-row{display:flex;gap:8px;align-items:center}
.option-row input{flex:1}
.option-num{width:28px;text-align:center;font-size:12px;font-weight:700;color:var(--text-3)}

/* Login */
.login-wrap{display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px}
.login-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
  padding:40px 32px;width:100%;max-width:400px}
.login-card h1{font-size:24px;font-weight:800;margin-bottom:8px}
.login-card p{font-size:14px;color:var(--text-3);margin-bottom:28px}
.login-card .form-group{margin-bottom:16px}
.login-error{color:var(--red);font-size:13px;margin-bottom:12px;display:none}

/* Empty state */
.empty{text-align:center;padding:60px 20px;color:var(--text-3)}
.empty-icon{font-size:48px;margin-bottom:12px;opacity:.5}
.empty p{font-size:15px;margin-bottom:20px}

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
    <div class="logo" style="margin-bottom:32px">
      <div class="logo-mark">▶</div>
      <div class="logo-text">Poll<span>wave</span></div>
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
    <div class="logo">
      <div class="logo-mark">▶</div>
      <div class="logo-text">Poll<span>wave</span></div>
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
