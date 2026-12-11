import { createFileRoute } from "@tanstack/react-router";

import { buildLlms } from "@/lib/llms";
import { fetchEbooks } from "@/lib/sanity";

const CACHE_CONTROL =
  "public, max-age=3600, s-maxage=604800, stale-while-revalidate=86400";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        let body: string;

        try {
          body = buildLlms(await fetchEbooks());
        } catch (error) {
          console.error("No se pudo generar llms.txt desde Sanity:", error);
          body = buildLlms([]);
        }

        return new Response(body, {
          status: 200,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": CACHE_CONTROL,
            "cdn-cache-control": CACHE_CONTROL,
          },
        });
      },
    },
  },
});
