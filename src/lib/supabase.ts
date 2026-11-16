import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Stub de cliente Supabase.
 * Sin NEXT_PUBLIC_SUPABASE_URL / ANON_KEY la app usa el catálogo seed local.
 */
let client: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!client) {
    client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
  }
  return client;
}

/** Placeholder para fase 2: listar productos desde Supabase */
export async function fetchProductsFromSupabase() {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("active", true)
    .order("category");
  if (error) {
    console.error("[supabase] products", error.message);
    return null;
  }
  return data;
}
