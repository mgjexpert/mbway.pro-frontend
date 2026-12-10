import { NextResponse } from "next/server";
import { backendUrl } from "@/lib/auth-cookies";

export async function GET() {
  try {
    const upstream = await fetch(`${backendUrl()}/api/plans`, { cache: "no-store" });
    const result = await upstream.json();
    return NextResponse.json(result, { status: upstream.status });
  } catch {
    return NextResponse.json({ error: { code: "BACKEND_UNAVAILABLE", message: "Preços temporariamente indisponíveis." } }, { status: 503 });
  }
}
