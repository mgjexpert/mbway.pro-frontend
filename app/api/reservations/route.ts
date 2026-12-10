import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { backendHeaders, backendUrl } from "@/lib/auth-cookies";

export async function POST(request: NextRequest) {
  const jar = await cookies();
  const token = jar.get("mbway_access")?.value;
  if (!token) return NextResponse.json({ error: { code: "UNAUTHENTICATED", message: "Inicia sessão para continuar." } }, { status: 401 });
  try {
    const payload = await request.json();
    const upstream = await fetch(`${backendUrl()}/api/reservations`, {
      method: "POST",
      headers: backendHeaders({ authorization: `Bearer ${token}`, "content-type": "application/json" }),
      body: JSON.stringify(payload), cache: "no-store",
    });
    return NextResponse.json(await upstream.json(), { status: upstream.status });
  } catch {
    return NextResponse.json({ error: { code: "BACKEND_UNAVAILABLE", message: "Não foi possível criar a reserva." } }, { status: 503 });
  }
}
