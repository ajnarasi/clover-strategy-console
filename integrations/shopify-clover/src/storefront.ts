import { createServer } from "node:http";
import { config, ready, assertSandbox } from "./config.js";
import { clover } from "./clover.js";
import { shopify } from "./shopify.js";

/**
 * Headless "Clover-powered Shopify store": lists LIVE products from the Shopify
 * Storefront API and takes payment through Clover's REAL sandbox (clover.js
 * hosted card element → token → server-side /v1/charges). On-thesis: Shopify
 * catalog, Clover checkout.
 */
const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

function page(products: { title: string; image: string | null; priceCents: number }[], pakms: string): string {
  const cards = products.map((p, i) => `
    <label class="card">
      <input type="radio" name="item" value="${p.priceCents}" data-title="${p.title.replace(/"/g, "&quot;")}" ${i === 0 ? "checked" : ""}>
      <div class="row"><span>${p.title}</span><b>${usd(p.priceCents)}</b></div>
    </label>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Clover-powered Shopify store</title>
<script src="https://checkout.sandbox.dev.clover.com/sdk.js"></script>
<style>
  :root{--g:#43d17a;--t:#2dd4bf}
  body{font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;background:#0d130f;color:#eafff2;margin:0;padding:2rem;line-height:1.5}
  .wrap{max-width:560px;margin:0 auto}
  h1{font-size:1.5rem} .sub{color:#9fcfb3;font-size:.85rem;margin-top:-.4rem}
  .badge{display:inline-block;font-size:.62rem;letter-spacing:.1em;border:1px solid #2dd4bf55;color:var(--t);border-radius:4px;padding:.2rem .5rem;margin-bottom:1rem}
  .card{display:block;border:1px solid #2a3a30;border-radius:8px;padding:.7rem .9rem;margin:.4rem 0;cursor:pointer}
  .card:has(:checked){border-color:var(--g);background:#15241a}
  .row{display:flex;justify-content:space-between;align-items:center}
  input[type=radio]{display:none}
  #card-element{border:1px solid #2a3a30;border-radius:8px;padding:.8rem;margin:1rem 0;background:#0a100c}
  button{width:100%;padding:.85rem;border:none;border-radius:8px;background:linear-gradient(120deg,var(--g),var(--t));color:#08120c;font-weight:700;font-size:1rem;cursor:pointer}
  #result{margin-top:1rem;font-family:ui-monospace,Menlo,monospace;font-size:.75rem;white-space:pre-wrap;color:#9fcfb3}
  .ok{color:var(--g)!important}
</style></head><body><div class="wrap">
  <span class="badge">● CLOVER SANDBOX · TEST MODE</span>
  <h1>Clover-powered Shopify store</h1>
  <p class="sub">Catalog: live from Shopify Storefront API · Checkout: Clover /v1/charges</p>
  <form id="f">${cards}</form>
  <div id="card-element"></div>
  <button id="pay">Pay with Clover</button>
  <div id="result"></div>
</div>
<script>
  const clover = new Clover(${JSON.stringify(pakms)});
  const elements = clover.elements();
  const card = elements.create('CARD');
  card.mount('#card-element');
  const out = document.getElementById('result');
  document.getElementById('pay').addEventListener('click', async (e) => {
    e.preventDefault();
    out.textContent = 'Tokenizing card…';
    const sel = document.querySelector('input[name=item]:checked');
    const amount = parseInt(sel.value,10), title = sel.dataset.title;
    const res = await clover.createToken();
    if (res.errors) { out.textContent = 'Card error: ' + JSON.stringify(res.errors); return; }
    out.textContent = 'Charging via Clover…';
    const r = await fetch('/charge', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ token: res.token, amount, title }) });
    const j = await r.json();
    out.className = j.ok ? 'ok' : '';
    out.textContent = j.ok
      ? '✓ Approved · charge ' + j.charge.id + ' · ' + (j.charge.status) + ' · auth ' + (j.charge.auth_code||'—') + '\\nReal Clover sandbox charge — see the sandbox dashboard.'
      : '✗ ' + (j.error||'declined');
  });
</script></body></html>`;
}

async function main() {
  assertSandbox();
  if (!ready.shopifyStorefront) throw new Error("Need SHOPIFY_STORE_DOMAIN + SHOPIFY_STOREFRONT_TOKEN for the storefront.");
  if (!ready.cloverCharge) throw new Error("Need CLOVER_ECOMM_PRIVATE_TOKEN + CLOVER_PAKMS_KEY for Clover checkout.");

  const products = await shopify.storefrontProducts();
  if (!products.length) console.warn("⚠ Shopify Storefront returned 0 products — sync a catalog first.");

  const server = createServer(async (req, res) => {
    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(page(products, config.CLOVER_PAKMS_KEY ?? ""));
      return;
    }
    if (req.method === "POST" && req.url === "/charge") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", async () => {
        try {
          const { token, amount, title } = JSON.parse(body || "{}");
          const charge = await clover.createCharge({ amountCents: Number(amount), source: token, description: `Shopify×Clover · ${title ?? "order"}` });
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: true, charge }));
        } catch (e) {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: false, error: (e as Error).message }));
        }
      });
      return;
    }
    res.writeHead(404); res.end("not found");
  });
  server.listen(config.STOREFRONT_PORT, () => {
    console.log(`\nClover-powered Shopify storefront → http://localhost:${config.STOREFRONT_PORT}`);
    console.log(`Listing ${products.length} live Shopify product(s); checkout charges via Clover sandbox.`);
  });
}

main().catch((e) => { console.error("✗", (e as Error).message); process.exit(1); });
