import { NextRequest, NextResponse } from "next/server";
import { backendUrl, setSessionCookies } from "@/lib/auth-cookies";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const upstream = await fetch(`${backendUrl()}/api/auth/signup`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const result = await upstream.json();
    const response = NextResponse.json(result, { status: upstream.status });
    if (upstream.ok && result?.data?.session) setSessionCookies(response, result.data.session);
    if (result?.data?.session) {
      response.cookies.set("mbway_access", result.data.session.access_token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: Math.max(60, (result.data.session.expires_at ?? 0) - Math.floor(Date.now() / 1000)) });
    }
    return response;
  } catch {
    return NextResponse.json({ error: { code: "BACKEND_UNAVAILABLE", message: "Não foi possível contactar o serviço. Tenta novamente." } }, { status: 503 });
  }
}
