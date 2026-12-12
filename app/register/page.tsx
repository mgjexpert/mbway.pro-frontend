import { getSeason } from "@/lib/season";
import { AuthAtmosphere } from "@/components/auth-atmosphere";
import { Brand } from "@/components/brand";
import RegisterForm from "./register-form";

export default function RegisterPage() {
  return (
    <main className="auth-wrap premium-auth">
      <AuthAtmosphere mode="register" season={getSeason()} />
      <section className="auth-main">
        <div className="auth-card">
          <div className="mobile-auth-brand">
            <Brand />
          </div>
          <span className="eyebrow">Criar conta</span>
          <h2>Cria a tua conta</h2>
          <p className="sub">Três passos para conheceres a MBWAY.PRO.</p>
          <RegisterForm />
        </div>
      </section>
    </main>
  );
}
