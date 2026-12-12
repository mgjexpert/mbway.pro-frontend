import { Brand } from "@/components/brand";
import RegisterForm from "./register-form";

export default function RegisterPage() {
  return <main className="auth-wrap">
    <aside className="auth-aside">
      <Brand/>
      <div><span className="eyebrow">Começa sem compromisso</span><h1>Primeiro conhece. Depois decide.</h1><p>Cria a tua conta, confirma o email e explora o painel DEMO antes de escolher um plano ou fazer uma reserva.</p></div>
      <span style={{fontSize:12,color:"#718078"}}>MBWAY.PRO · Acesso DEMO</span>
    </aside>
    <section className="auth-main"><div className="auth-card"><div className="mobile-auth-brand"><Brand/></div>
      <span className="eyebrow">Criar conta</span><h2>Bem-vindo à MBWAY.PRO.</h2><p className="sub">Preenche os dados iniciais. Podes completar o perfil mais tarde.</p>
      <RegisterForm />
    </div></section>
  </main>;
}
