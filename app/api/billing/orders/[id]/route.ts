import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { backendHeaders, backendUrl } from "@/lib/auth-cookies";
export async function GET(_request:NextRequest,{params}:{params:Promise<{id:string}>}) {
  const token=(await cookies()).get("mbway_access")?.value;
  if(!token) return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Inicia sessão."}},{status:401});
  try {
    const {id}=await params;
    const upstream=await fetch(`${backendUrl()}/api/billing/orders/${encodeURIComponent(id)}`,{headers:backendHeaders({authorization:`Bearer ${token}`}),cache:"no-store"});
    return NextResponse.json(await upstream.json(),{status:upstream.status});
  } catch { return NextResponse.json({error:{code:"BACKEND_UNAVAILABLE",message:"Não foi possível consultar a encomenda."}},{status:503}); }
}
