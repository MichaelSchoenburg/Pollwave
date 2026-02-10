import { Hono } from 'hono';
import { getServiceClient } from '../supabase.js';
import { votePage, thankYouPage, alreadyVotedPage, notFoundPage, errorPage, pollClosedPage } from '../html/vote.js';

const voting = new Hono();

// ─── Helpers ───

function getCookie(c, name) {
  const cookies = c.req.header('cookie') || '';
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(c, name, value) {
  c.header('Set-Cookie', `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000`);
}

// ─── Entry point: redirect to first question ───

voting.get('/vote/:pollId', async (c) => {
  const { pollId } = c.req.param();
  const supabase = getServiceClient(c.env);

  // Check poll exists and is active
  const { data: poll } = await supabase
    .from('polls')
    .select('id, is_active')
    .eq('id', pollId)
    .single();

  if (!poll) return c.html(notFoundPage(), 404);
  if (!poll.is_active) return c.html(pollClosedPage(), 410);

  // Get first question
  const { data: questions } = await supabase
    .from('questions')
    .select('id')
    .eq('poll_id', pollId)
    .order('sort_order', { ascending: true })
    .limit(1);

  if (!questions?.length) return c.html(errorPage('Diese Umfrage hat noch keine Fragen.'), 404);

  // Generate voter token if not exists
  const cookieName = `lp_token_${pollId}`;
  let voterToken = getCookie(c, cookieName);
  if (!voterToken) {
    voterToken = crypto.randomUUID();
    setCookie(c, cookieName, voterToken);
  }

  return c.redirect(`/vote/${pollId}/q/${questions[0].id}`);
});

// ─── Render question ───

voting.get('/vote/:pollId/q/:qid', async (c) => {
  const { pollId, qid } = c.req.param();
  const supabase = getServiceClient(c.env);

  // Fetch poll + all questions (for progress indicator)
  const { data: poll } = await supabase
    .from('polls')
    .select('id, title, is_active')
    .eq('id', pollId)
    .single();

  if (!poll) return c.html(notFoundPage(), 404);
  if (!poll.is_active) return c.html(pollClosedPage(), 410);

  const { data: allQuestions } = await supabase
    .from('questions')
    .select('id, sort_order')
    .eq('poll_id', pollId)
    .order('sort_order', { ascending: true });

  const { data: question } = await supabase
    .from('questions')
    .select('*')
    .eq('id', qid)
    .eq('poll_id', pollId)
    .single();

  if (!question) return c.html(notFoundPage(), 404);

  // Check if already voted on this question
  const cookieName = `lp_token_${pollId}`;
  const voterToken = getCookie(c, cookieName);

  if (voterToken) {
    const { data: existing } = await supabase
      .from('votes')
      .select('id')
      .eq('question_id', qid)
      .eq('voter_token', voterToken)
      .limit(1);

    if (existing?.length) {
      // Already voted on this question, skip to next
      const currentIdx = allQuestions.findIndex(q => q.id === qid);
      if (currentIdx < allQuestions.length - 1) {
        return c.redirect(`/vote/${pollId}/q/${allQuestions[currentIdx + 1].id}`);
      }
      return c.redirect(`/vote/${pollId}/done`);
    }
  }

  const currentNum = allQuestions.findIndex(q => q.id === qid) + 1;
  const totalNum = allQuestions.length;

  return c.html(votePage(poll, question, currentNum, totalNum, voterToken || ''));
});

// ─── Submit vote ───

voting.post('/vote/:pollId/q/:qid', async (c) => {
  const { pollId, qid } = c.req.param();
  const supabase = getServiceClient(c.env);

  const body = await c.req.parseBody();
  const optionIndex = parseInt(body.option_index, 10);
  const formToken = body.voter_token;

  // Get voter token from cookie (primary) or form (fallback)
  const cookieName = `lp_token_${pollId}`;
  let voterToken = getCookie(c, cookieName) || formToken;

  if (!voterToken) {
    voterToken = crypto.randomUUID();
    setCookie(c, cookieName, voterToken);
  } else if (!getCookie(c, cookieName)) {
    setCookie(c, cookieName, voterToken);
  }

  // Validate question exists
  const { data: question } = await supabase
    .from('questions')
    .select('id, poll_id, options')
    .eq('id', qid)
    .eq('poll_id', pollId)
    .single();

  if (!question) return c.html(notFoundPage(), 404);

  if (isNaN(optionIndex) || optionIndex < 0 || optionIndex >= question.options.length) {
    return c.html(errorPage('Ungültige Option.'), 400);
  }

  // Insert vote
  const { error } = await supabase
    .from('votes')
    .insert({
      question_id: qid,
      option_index: optionIndex,
      voter_token: voterToken
    });

  if (error && error.code === '23505') {
    // Duplicate – skip to next
  } else if (error) {
    return c.html(errorPage('Fehler beim Speichern.'), 500);
  }

  // Find next question
  const { data: allQuestions } = await supabase
    .from('questions')
    .select('id')
    .eq('poll_id', pollId)
    .order('sort_order', { ascending: true });

  const currentIdx = allQuestions.findIndex(q => q.id === qid);
  if (currentIdx < allQuestions.length - 1) {
    return c.redirect(`/vote/${pollId}/q/${allQuestions[currentIdx + 1].id}`);
  }

  return c.redirect(`/vote/${pollId}/done`);
});

// ─── Thank you ───

voting.get('/vote/:pollId/done', async (c) => {
  return c.html(thankYouPage());
});

export default voting;
