// Cloudflare Worker: проксі з CORS тільки для сайту ukrfsf.org.ua
const ALLOWED = "https://www.ukrfsf.org.ua/";
const CORS = { "Access-Control-Allow-Origin": "*" };

export default {
  async fetch(request) {
    const target = new URL(request.url).searchParams.get("url");
    if (!target || !target.startsWith(ALLOWED)) {
      return new Response("Bad url", { status: 400, headers: CORS });
    }
    const r = await fetch(target, { cf: { cacheTtl: 10, cacheEverything: true } });
    return new Response(r.body, {
      status: r.status,
      headers: {
        ...CORS,
        "Content-Type": r.headers.get("Content-Type") || "text/html",
        "Cache-Control": "no-store",
      },
    });
  },
};
