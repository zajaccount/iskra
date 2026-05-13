export interface Env {
  SHARES: R2Bucket;
  META: KVNamespace;
}

const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ikohi — coming soon</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#faf9f7;color:#1a1a1a;font-family:ui-serif,Georgia,"Times New Roman",serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;text-align:center}
h1{font-size:clamp(3rem,12vw,8rem);font-weight:400;letter-spacing:-0.04em;line-height:.95}
p{margin-top:2.5rem;font-size:1.05rem;color:#6a6a6a;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:-0.005em}
a{color:#1a1a1a;text-decoration:underline;text-underline-offset:.15em;text-decoration-thickness:1px;transition:text-decoration-thickness .15s ease}
a:hover{text-decoration-thickness:2px}
</style>
</head>
<body>
<h1>COMING SOON</h1>
<p>first up: <a href="https://github.com/zajaccount/iskra">iskra</a></p>
</body>
</html>
`;

export default {
  async fetch(req: Request, _env: Env): Promise<Response> {
    const { method } = req;
    const { pathname } = new URL(req.url);

    if (method === "GET" && pathname === "/") {
      return new Response(LANDING_HTML, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    if (method === "GET" && pathname === "/health") {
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
