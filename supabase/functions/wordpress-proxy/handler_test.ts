import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { handleRequest } from "./handler.ts";

Deno.test("public posts response includes browser CORS headers and preserves the WordPress slug", async () => {
  let upstream = "";
  const response = await handleRequest(new Request("https://example.test/?resource=posts&per_page=3&slug=article-wordpress"), async (input) => {
    upstream = String(input);
    return Response.json([{ slug: "article-wordpress", content: { rendered: "<p>Texte</p>" } }]);
  });
  assertEquals(response.status, 200);
  assertEquals(response.headers.get("Access-Control-Allow-Origin"), "*");
  assertEquals(new URL(upstream).origin, "https://apdc-asbl.org");
  assertEquals(new URL(upstream).searchParams.get("slug"), "article-wordpress");
  assertEquals(new URL(upstream).searchParams.get("status"), "publish");
  assertEquals((await response.json())[0].slug, "article-wordpress");
});

Deno.test("categories load through the same CORS-enabled relay", async () => {
  let upstream = "";
  const response = await handleRequest(new Request("https://example.test/?resource=categories"), async (input) => {
    upstream = String(input);
    return Response.json([{ id: 1, name: "Actualités" }]);
  });
  assertEquals(new URL(upstream).pathname, "/wp-json/wp/v2/categories");
  assertEquals(response.headers.get("Access-Control-Allow-Origin"), "*");
  assertEquals((await response.json())[0].id, 1);
});

Deno.test("invalid resource cannot become an arbitrary proxy request", async () => {
  let called = false;
  const response = await handleRequest(new Request("https://example.test/?resource=https://other.test"), async () => {
    called = true;
    return Response.json([]);
  });
  assertEquals(response.status, 400);
  assertEquals(called, false);
});

Deno.test("WordPress failure returns a readable error with CORS headers", async () => {
  const response = await handleRequest(new Request("https://example.test/?resource=posts"), async () => new Response("Unavailable", { status: 503 }));
  assertEquals(response.status, 502);
  assertEquals(response.headers.get("Access-Control-Allow-Origin"), "*");
});