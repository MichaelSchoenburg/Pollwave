import { Hono } from 'hono';
import { getAuthClient, getServiceClient } from '../supabase.js';
import { authMiddleware } from '../auth.js';
import QRCode from 'qrcode';

const admin = new Hono();

// ─── Auth (login is public, must be before middleware) ───

admin.post('/api/auth/login', async (c) => {
  const { email, password } = await c.req.json();
  const supabase = getServiceClient(c.env);

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return c.json({ error: error.message }, 401);

  return c.json({
    token: data.session.access_token,
    user: { id: data.user.id, email: data.user.email }
  });
});

// All other admin API routes require auth
admin.use('/api/*', authMiddleware);

admin.get('/api/auth/me', async (c) => {
  const user = c.get('user');
  return c.json({ id: user.id, email: user.email });
});

// ─── Polls CRUD ───

admin.get('/api/polls', async (c) => {
  const user = c.get('user');
  const supabase = getAuthClient(c.env, c.get('token'));

  const { data, error } = await supabase
    .from('polls')
    .select('*, questions(id)')
    .eq('created_by', user.id)
    .order('created_at', { ascending: false });

  if (error) return c.json({ error: error.message }, 500);

  const polls = data.map(p => ({
    ...p,
    question_count: p.questions?.length || 0,
    questions: undefined
  }));

  return c.json(polls);
});

admin.post('/api/polls', async (c) => {
  const user = c.get('user');
  const { title } = await c.req.json();

  if (!title?.trim()) return c.json({ error: 'Titel erforderlich' }, 400);

  const supabase = getAuthClient(c.env, c.get('token'));

  const { data, error } = await supabase
    .from('polls')
    .insert({ title: title.trim(), created_by: user.id })
    .select()
    .single();

  if (error) return c.json({ error: error.message }, 500);
  return c.json(data, 201);
});

admin.put('/api/polls/:id', async (c) => {
  const user = c.get('user');
  const { id } = c.req.param();
  const body = await c.req.json();
  const supabase = getAuthClient(c.env, c.get('token'));

  const update = {};
  if (body.title !== undefined) update.title = body.title.trim();
  if (body.is_active !== undefined) update.is_active = body.is_active;

  const { data, error } = await supabase
    .from('polls')
    .update(update)
    .eq('id', id)
    .eq('created_by', user.id)
    .select()
    .single();

  if (error) return c.json({ error: error.message }, 500);
  return c.json(data);
});

admin.delete('/api/polls/:id', async (c) => {
  const user = c.get('user');
  const { id } = c.req.param();
  const supabase = getAuthClient(c.env, c.get('token'));

  const { error } = await supabase
    .from('polls')
    .delete()
    .eq('id', id)
    .eq('created_by', user.id);

  if (error) return c.json({ error: error.message }, 500);
  return c.json({ ok: true });
});

// ─── Questions CRUD ───

admin.get('/api/polls/:pollId/questions', async (c) => {
  const { pollId } = c.req.param();
  const supabase = getAuthClient(c.env, c.get('token'));

  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('poll_id', pollId)
    .order('sort_order', { ascending: true });

  if (error) return c.json({ error: error.message }, 500);
  return c.json(data);
});

admin.post('/api/polls/:pollId/questions', async (c) => {
  const { pollId } = c.req.param();
  const { question_text, options } = await c.req.json();

  if (!question_text?.trim()) return c.json({ error: 'Fragetext erforderlich' }, 400);
  if (!options || !Array.isArray(options) || options.length < 2) {
    return c.json({ error: 'Mindestens 2 Optionen erforderlich' }, 400);
  }

  const supabase = getAuthClient(c.env, c.get('token'));

  // Get next sort_order
  const { data: existing } = await supabase
    .from('questions')
    .select('sort_order')
    .eq('poll_id', pollId)
    .order('sort_order', { ascending: false })
    .limit(1);

  const nextOrder = existing?.length ? existing[0].sort_order + 1 : 0;

  const { data, error } = await supabase
    .from('questions')
    .insert({
      poll_id: pollId,
      question_text: question_text.trim(),
      options: options.map(o => o.trim()).filter(o => o),
      sort_order: nextOrder
    })
    .select()
    .single();

  if (error) return c.json({ error: error.message }, 500);
  return c.json(data, 201);
});

admin.put('/api/polls/:pollId/questions/:qid', async (c) => {
  const { pollId, qid } = c.req.param();
  const body = await c.req.json();
  const supabase = getAuthClient(c.env, c.get('token'));

  const update = {};
  if (body.question_text !== undefined) update.question_text = body.question_text.trim();
  if (body.options !== undefined) update.options = body.options;
  if (body.sort_order !== undefined) update.sort_order = body.sort_order;

  const { data, error } = await supabase
    .from('questions')
    .update(update)
    .eq('id', qid)
    .eq('poll_id', pollId)
    .select()
    .single();

  if (error) return c.json({ error: error.message }, 500);
  return c.json(data);
});

admin.delete('/api/polls/:pollId/questions/:qid', async (c) => {
  const { pollId, qid } = c.req.param();
  const supabase = getAuthClient(c.env, c.get('token'));

  const { error } = await supabase
    .from('questions')
    .delete()
    .eq('id', qid)
    .eq('poll_id', pollId);

  if (error) return c.json({ error: error.message }, 500);
  return c.json({ ok: true });
});

// ─── QR Code ───

admin.get('/api/polls/:id/qr', async (c) => {
  const { id } = c.req.param();
  const protocol = c.req.header('x-forwarded-proto') || new URL(c.req.url).protocol.replace(':', '');
  const host = c.req.header('host');
  const voteUrl = `${protocol}://${host}/vote/${id}`;

  try {
    const svgString = await QRCode.toString(voteUrl, {
      type: 'svg',
      width: 400,
      margin: 2,
      color: { dark: '#1a1a2e', light: '#ffffff' }
    });
    const dataUrl = 'data:image/svg+xml;base64,' + btoa(svgString);
    return c.json({ qr: dataUrl, vote_url: voteUrl });
  } catch (e) {
    return c.json({ error: 'QR-Code Generierung fehlgeschlagen' }, 500);
  }
});

export default admin;
