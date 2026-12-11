import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { backendHeaders, backendUrl } from "@/lib/auth-cookies";
export async function GET() {
  const token=(await cookies()).get("mbway_access")?.value;
  if(!token)return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Inicia sessão."}},{status:401});
  try{const upstream=await fetch(`${backendUrl()}/api/payments`,{headers:backendHeaders({authorization:`Bearer ${token}`}),cache:"no-store"});return NextResponse.json(await upstream.json(),{status:upstream.status});}
  catch{return NextResponse.json({error:{code:"BACKEND_UNAVAILABLE",message:"Não foi possível carregar as transações."}},{status:503});}
}
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { backendHeaders, backendUrl } from "@/lib/auth-cookies";
export async function POST(request:NextRequest) {
  const token=(await cookies()).get("mbway_access")?.value;
  if(!token) return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Inicia sessão."}},{status:401});
  try {
    const payload=await request.json();
    const upstream=await fetch(`${backendUrl()}/api/payments`,{method:"POST",headers:backendHeaders({authorization:`Bearer ${token}`,"content-type":"application/json"}),body:JSON.stringify(payload),cache:"no-store"});
    return NextResponse.json(await upstream.json(),{status:upstream.status});
  } catch { return NextResponse.json({error:{code:"BACKEND_UNAVAILABLE",message:"API de pagamentos indisponível."}},{status:503}); }
}
