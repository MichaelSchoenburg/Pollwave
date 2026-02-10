-- ============================================
-- Pollwave – Supabase Schema Setup
-- Run this in the Supabase SQL Editor
-- ============================================

-- 1. Polls table
CREATE TABLE polls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Questions table (multiple per poll)
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id UUID NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  options JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Votes table
CREATE TABLE votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  option_index INTEGER NOT NULL,
  voter_token TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(question_id, voter_token)
);

-- 4. Indexes
CREATE INDEX idx_questions_poll_id ON questions(poll_id, sort_order);
CREATE INDEX idx_votes_question_id ON votes(question_id);

-- 5. Enable RLS
ALTER TABLE polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies

-- Polls: authenticated users manage their own, anon can read active
CREATE POLICY "Users manage own polls"
  ON polls FOR ALL USING (auth.uid() = created_by);
CREATE POLICY "Anyone can read active polls"
  ON polls FOR SELECT USING (is_active = true);

-- Questions: follow poll ownership for write, public read
CREATE POLICY "Users manage questions on own polls"
  ON questions FOR ALL
  USING (EXISTS (SELECT 1 FROM polls WHERE polls.id = questions.poll_id AND polls.created_by = auth.uid()));
CREATE POLICY "Anyone can read questions"
  ON questions FOR SELECT USING (true);

-- Votes: anyone can read, insert handled by service role
CREATE POLICY "Anyone can read votes"
  ON votes FOR SELECT USING (true);
CREATE POLICY "Service role inserts votes"
  ON votes FOR INSERT WITH CHECK (true);

-- 7. Enable Realtime on votes
ALTER PUBLICATION supabase_realtime ADD TABLE votes;

-- 8. Aggregated results view
CREATE OR REPLACE VIEW poll_results AS
SELECT
  q.poll_id,
  v.question_id,
  q.question_text,
  q.options,
  q.sort_order,
  v.option_index,
  COUNT(*) AS vote_count
FROM votes v
JOIN questions q ON q.id = v.question_id
GROUP BY q.poll_id, v.question_id, q.question_text, q.options, q.sort_order, v.option_index;
