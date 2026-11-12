import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const querySchema = z.object({
  resource: z.enum(["posts", "categories"]),
  per_page: z.coerce.number().int().min(1).max(100).default(10),
  slug: z.string().min(1).max(250).optional(),
});

export async function handleRequest(request: Request, fetcher: typeof fetch = fetch): Promise<Response> {
  const headers = { ...corsHeaders, "Content-Type": "application/json" };
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ error: "Méthode non autorisée" }), { status: 405, headers });
  }
  const parsed = querySchema.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: "Demande d’articles invalide" }), { status: 400, headers });
  }
  const { resource, per_page, slug } = parsed.data;
  // Only published, public WordPress resources are exposed; no arbitrary URL proxying.
  const url = new URL(`https://apdc-asbl.org/wp-json/wp/v2/${resource}`);
  url.searchParams.set("per_page", String(per_page));
  if (resource === "posts") {
    url.searchParams.set("_embed", "1");
    url.searchParams.set("status", "publish");
    if (slug) url.searchParams.set("slug", slug);
  }
  try {
    const response = await fetcher(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(`WordPress HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Invalid WordPress response");
    return new Response(JSON.stringify(data), { headers: { ...headers, "Cache-Control": "public, max-age=60" } });
  } catch (error) {
    console.error("WordPress fetch failed:", error instanceof Error ? error.message : "Unknown error");
    return new Response(JSON.stringify({ error: "Impossible de charger les articles WordPress pour le moment. Veuillez réessayer." }), { status: 502, headers });
  }
}