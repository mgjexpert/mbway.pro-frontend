import { cookies } from "next/headers";
import { NextRequest,NextResponse } from "next/server";
import { backendHeaders,backendUrl } from "@/lib/auth-cookies";
export async function DELETE(_req:NextRequest,{params}:{params:Promise<{id:string}>}){const t=(await cookies()).get("mbway_access")?.value;if(!t)return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Inicia sessão."}},{status:401});try{const {id}=await params;const r=await fetch(`${backendUrl()}/api/merchant/api-keys/${encodeURIComponent(id)}`,{method:"DELETE",headers:backendHeaders({authorization:`Bearer ${t}`}),cache:"no-store"});return NextResponse.json(await r.json(),{status:r.status});}catch{return NextResponse.json({error:{code:"BACKEND_UNAVAILABLE",message:"Não foi possível revogar a chave."}},{status:503});}}
