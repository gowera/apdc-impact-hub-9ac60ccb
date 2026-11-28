export async function fetchWordPress<T>(resource: "posts" | "categories", params: { per_page?: number; slug?: string } = {}): Promise<T[]> {
  const url = new URL(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/wordpress-proxy`);
  url.searchParams.set("resource", resource);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      },
      signal: AbortSignal.timeout(25000),
    });
    if (!response.headers.get("content-type")?.includes("json")) {
      throw new Error(
        `Le service d’articles a renvoyé une réponse invalide (HTTP ${response.status}). Vérifiez le déploiement de la fonction Supabase wordpress-proxy.`,
      );
    }
    const data = await response.json();
    if (!response.ok || !Array.isArray(data)) {
      throw new Error(data?.error || "Impossible de charger les articles pour le moment.");
    }
    return data as T[];
  } catch (error) {
    if (error instanceof Error && error.message !== "Failed to fetch" && error.name !== "TimeoutError") throw error;
    throw new Error("Impossible de joindre le service d’articles. Veuillez réessayer dans quelques instants.");
  }
}