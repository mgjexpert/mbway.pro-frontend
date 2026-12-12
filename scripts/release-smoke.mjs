import assert from "node:assert/strict";

const site = "https://mbway.pro";
const api = "https://api.mbway.pro";
const isProductionRelease = process.env.GITHUB_EVENT_NAME === "push";
const checks = [
  ["Landing", site, "/", 200, async r => assert.match(await r.text(), /MBWAY\.PRO/i)],
  ["Login", site, "/login", 200, async r => {
    const html = await r.text();
    assert.match(html, /<form/);
    if (isProductionRelease) assert.match(html, /premium-auth/);
  }],
  ["Registo", site, "/register", 200, async r => assert.match(await r.text(), /<form/)],
  ["Catálogo no site", site, "/api/plans", 200, async r => {
    assert.ok((await r.json()).data.plans.length > 0, "O site não recebeu planos.");
  }],
  ["Sessão anónima", site, "/api/me", 401],
  ["Admin anónimo", site, "/api/admin/billing", 401],
  ["API live", api, "/health/live", 200, async r => assert.equal((await r.json()).service, "mbway-pro-api")],
  ["API ready", api, "/health/ready", 200, async r => {
    const data = await r.json();
    assert.equal(data.status, "ready");
    assert.equal(data.dependencies.supabase, "connected");
  }],
  ["Catálogo API", api, "/api/plans", 200, async r => {
    assert.ok((await r.json()).data.plans.length > 0, "O catálogo não tem planos.");
  }],
];

async function verify([label, origin, path, status, inspect]) {
  const response = await fetch(new URL(path, origin), {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
    headers: { accept: path.startsWith("/api/") || path.startsWith("/health/") ? "application/json" : "text/html" },
  });
  assert.equal(response.status, status, `${label}: HTTP ${response.status}, esperado ${status}.`);
  if (inspect) await inspect(response);
  else await response.body?.cancel();
  return `${label}: HTTP ${status}`;
}

// Vercel and GitHub receive the push independently. Retry while production is updating.
const maxAttempts = isProductionRelease ? 10 : 1;
for (let attempt = 1; attempt <= maxAttempts; attempt++) {
  const results = await Promise.allSettled(checks.map(verify));
  if (results.every(result => result.status === "fulfilled")) {
    for (const result of results) console.log(result.value);
    break;
  }
  for (const [index, result] of results.entries()) {
    if (result.status === "fulfilled") console.log(result.value);
    else console.error(`${checks[index][0]}: ${result.reason.message}`);
  }
  if (attempt === maxAttempts) process.exitCode = 1;
  else await new Promise(resolve => setTimeout(resolve, 15000));
}
