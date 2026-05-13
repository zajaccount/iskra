export interface Env {
  SHARES: R2Bucket;
  META: KVNamespace;
}

export default {
  async fetch(req: Request, _env: Env): Promise<Response> {
    const { method } = req;
    const { pathname } = new URL(req.url);

    if (method === "GET" && pathname === "/") {
      return new Response("iskra alive\n", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    return new Response("not found\n", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
} satisfies ExportedHandler<Env>;
