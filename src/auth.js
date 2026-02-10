import { getAnonClient } from './supabase.js';

export async function authMiddleware(c, next) {
  const authHeader = c.req.header('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return c.json({ error: 'Nicht authentifiziert' }, 401);
  }

  const token = authHeader.slice(7);
  const supabase = getAnonClient(c.env);

  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) {
    return c.json({ error: 'Ungültiger Token' }, 401);
  }

  c.set('user', user);
  c.set('token', token);
  await next();
}
