import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { spawn } from "node:child_process";

const mockAccess = "fixture-access-token-not-a-credential";
const mockRefresh = "fixture-refresh-token-not-a-credential";
let expired = false;
const backend = createServer((req, res) => {
  res.setHeader("content-type", "application/json");
  const send = (status, data) => { res.statusCode = status; res.end(JSON.stringify(data)); };
  if (req.url === "/api/auth/login" && req.method === "POST") {
    return send(200, { data: { user: { id: "qa", email: "qa@example.test" }, access_token: mockAccess, refresh_token: mockRefresh, expires_at: Math.floor(Date.now() / 1000) + 600 } });
  }
  if (req.url === "/api/me" && req.headers.authorization === `Bearer ${mockAccess}` && !expired) {
    return send(200, { data: { merchant: { status: "DEMO" } } });
  }
  return send(401, { error: { code: "UNAUTHENTICATED" } });
});
backend.listen(0, "127.0.0.1");
await once(backend, "listening");
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "3014"], {
  env: { ...process.env, MBWAY_BACKEND_URL: `http://127.0.0.1:${backend.address().port}` }, stdio: ["ignore", "pipe", "inherit"],
});
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Frontend startup timeout")), 15000);
    server.stdout.on("data", chunk => { if (String(chunk).includes("Ready")) { clearTimeout(timer); resolve(); } });
    server.once("exit", code => { clearTimeout(timer); reject(new Error(`Frontend exited: ${code}`)); });
  });
  const origin = "http://127.0.0.1:3014";
  assert.equal((await fetch(origin + "/api/me")).status, 401);
  const login = await fetch(origin + "/api/auth/login", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "qa@example.test", password: "fixture-only-password" }),
  });
  assert.equal(login.status, 200);
  const loginJson = JSON.stringify(await login.json());
  assert.ok(!loginJson.includes(mockAccess) && !loginJson.includes(mockRefresh));
  const cookies = login.headers.getSetCookie();
  assert.equal(cookies.length, 2);
  assert.ok(cookies.every(value => /HttpOnly/i.test(value) && /; Secure/i.test(value) && /SameSite=lax/i.test(value)));
  const request = { headers: { cookie: `mbway_access=${mockAccess}` } };
  assert.equal((await fetch(origin + "/api/me", request)).status, 200);
  expired = true;
  const rejected = await fetch(origin + "/api/me", request);
  assert.equal(rejected.status, 401);
  assert.ok(rejected.headers.getSetCookie().every(value => /Max-Age=0/.test(value)));
  const logout = await fetch(origin + "/api/auth/logout", { ...request, method: "POST" });
  assert.equal(logout.status, 200);
  assert.equal(logout.headers.getSetCookie().filter(value => /Max-Age=0/.test(value)).length, 2);
  console.log("PASS: anonymous rejection, login without JSON tokens, secure cookies, authenticated proxy, expiration and logout");
} finally {
  server.kill("SIGTERM");
  backend.close();
}
