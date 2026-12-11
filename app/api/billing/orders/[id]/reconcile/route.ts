import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { backendHeaders, backendUrl } from "@/lib/auth-cookies";

export async function POST(_request:NextRequest,{params}:{params:Promise<{id:string}>}) {
  const token=(await cookies()).get("mbway_access")?.value;
  if(!token)return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Inicia sessão."}},{status:401});
  const {id}=await params;
  if(!/^[a-f0-9-]{36}$/i.test(id))return NextResponse.json({error:{code:"INVALID_ORDER",message:"Identificador inválido."}},{status:400});
  try{
    const response=await fetch(`${backendUrl()}/api/billing/orders/${encodeURIComponent(id)}/reconcile`,{method:"POST",headers:backendHeaders({authorization:`Bearer ${token}`}),cache:"no-store"});
    return NextResponse.json(await response.json(),{status:response.status,headers:{"cache-control":"no-store"}});
  }catch{return NextResponse.json({error:{code:"RECONCILIATION_UNAVAILABLE",message:"Não foi possível verificar o pagamento."}},{status:503});}
}
