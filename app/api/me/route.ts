import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { backendHeaders, backendUrl, clearSessionCookies } from "@/lib/auth-cookies";

export async function GET() {
  const jar = await cookies();
  const token = jar.get("mbway_access")?.value;
  if (!token) return NextResponse.json({ error: { code: "UNAUTHENTICATED", message: "Sessão não encontrada." } }, { status: 401 });
  try {
    const upstream = await fetch(`${backendUrl()}/api/me`, {
      headers: backendHeaders({ authorization: `Bearer ${token}` }),
      cache: "no-store",
    });
    const result = await upstream.json();
    const response = NextResponse.json(result, { status: upstream.status });
    if (upstream.status === 401) clearSessionCookies(response);
    return response;
  } catch {
    return NextResponse.json({ error: { code: "BACKEND_UNAVAILABLE", message: "Não foi possível contactar o serviço." } }, { status: 503 });
  }
}
