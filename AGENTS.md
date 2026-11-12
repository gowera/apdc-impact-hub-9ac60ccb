# Architecture

- Fetch public WordPress posts and categories through the allowlisted Cloud `wordpress-proxy` function using `src/lib/wordpress.ts`, not directly from browsers, because the upstream API does not provide cross-origin access headers.