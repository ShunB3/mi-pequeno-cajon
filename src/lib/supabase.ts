import { createClient } from '@supabase/supabase-js';
// El modo demostración no consulta Supabase. Conectar solo tras aplicar schema.sql y configurar Auth.
export function getSupabase(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;return url&&key?createClient(url,key):null;}
