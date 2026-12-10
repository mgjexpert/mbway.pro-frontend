import Link from "next/link";
import LoginForm from "./login-form";

export default function LoginPage() {
  return <main className="auth-wrap">
    <aside className="auth-aside">
      <Link className="brand" href="/"><span className="brand-mark">m</span> MBWAY.PRO</Link>
      <div><span className="eyebrow">A tua operação, num só lugar</span><h1>Bem-vindo de volta.</h1><p>Acede ao teu espaço MBWAY.PRO e acompanha o estado da tua conta.</p></div>
      <span style={{fontSize:12,color:"#718078"}}>MBWAY.PRO · Merchant Portal</span>
    </aside>
    <section className="auth-main"><div className="auth-card">
      <span className="eyebrow">Área reservada</span><h2>Entrar na conta.</h2><p className="sub">Introduz os teus dados de acesso.</p>
      <LoginForm />
    </div></section>
  </main>;
}
