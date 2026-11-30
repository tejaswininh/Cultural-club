import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Test connectivity to the Supabase database by querying the `events` table.
 */
export async function testDatabaseConnection() {
  try {
    const { data, error, count } = await supabase
      .from('events')
      .select('id', { count: 'exact', head: true });

    if (error) {
      console.warn('Supabase database connectivity check returned error:', error.message);
      return { ok: false, error: error.message };
    }

    return { ok: true, count: count ?? 0 };
  } catch (err) {
    console.error('Supabase database connectivity check exception:', err.message);
    return { ok: false, error: err.message };
  }
}
