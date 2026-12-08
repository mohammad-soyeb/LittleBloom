import { createClient } from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL;
const publishableKey=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
// Auth is intentionally scheduled for the final project stage. The current screen uses explicit demo data.
export const supabase=url && publishableKey ? createClient(url,publishableKey,{auth:{flowType:'pkce'}}) : null;
export async function authorizedApi(path, options={}) {
  if(!supabase) throw new Error('Supabase configuration is required.');
  const {data:{session}}=await supabase.auth.getSession();
  if(!session) throw new Error('Parent sign-in is required.');
  const response=await fetch(`/api${path}`,{...options,headers:{'Content-Type':'application/json',...options.headers,Authorization:`Bearer ${session.access_token}`}});
  const data=await response.json(); if(!response.ok) throw new Error(data.error || 'Unable to complete the request.'); return data;
}
