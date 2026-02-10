import { Hono } from 'hono';
import { getServiceClient } from '../supabase.js';

const api = new Hono();

// ─── Public config (Supabase URL + anon key) ───

api.get('/api/config', (c) => {
  return c.json({
    supabaseUrl: c.env.SUPABASE_URL,
    supabaseAnonKey: c.env.SUPABASE_ANON_KEY
  }, 200, {
    'Cache-Control': 'public, max-age=3600',
    'Access-Control-Allow-Origin': '*'
  });
});

// ─── Poll data with aggregated results ───

api.get('/api/data/:pollId', async (c) => {
  const { pollId } = c.req.param();
  const supabase = getServiceClient(c.env);

  // Fetch poll
  const { data: poll, error: pollError } = await supabase
    .from('polls')
    .select('*')
    .eq('id', pollId)
    .single();

  if (pollError || !poll) {
    return c.json({ error: 'Poll not found' }, 404);
  }

  // Fetch questions
  const { data: questions } = await supabase
    .from('questions')
    .select('*')
    .eq('poll_id', pollId)
    .order('sort_order', { ascending: true });

  // Fetch all votes for this poll's questions
  const questionIds = questions.map(q => q.id);
  const { data: votes } = await supabase
    .from('votes')
    .select('question_id, option_index')
    .in('question_id', questionIds);

  // Aggregate per question
  const questionResults = questions.map(q => {
    const qVotes = (votes || []).filter(v => v.question_id === q.id);
    const counts = new Array(q.options.length).fill(0);
    for (const v of qVotes) {
      if (v.option_index >= 0 && v.option_index < counts.length) {
        counts[v.option_index]++;
      }
    }
    const total = counts.reduce((a, b) => a + b, 0);

    return {
      id: q.id,
      question_text: q.question_text,
      sort_order: q.sort_order,
      total_votes: total,
      results: q.options.map((label, i) => ({
        label,
        votes: counts[i],
        percentage: total > 0 ? Math.round((counts[i] / total) * 1000) / 10 : 0
      }))
    };
  });

  return c.json({
    id: poll.id,
    title: poll.title,
    is_active: poll.is_active,
    questions: questionResults
  }, 200, {
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  });
});

export default api;
