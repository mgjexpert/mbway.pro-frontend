import { getSeason } from "@/lib/season";
import { AuthAtmosphere } from "@/components/auth-atmosphere";
import { Brand } from "@/components/brand";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <main className="auth-wrap premium-auth">
      <AuthAtmosphere mode="login" season={getSeason()} />
      <section className="auth-main">
        <div className="auth-card">
          <div className="mobile-auth-brand">
            <Brand />
          </div>
          <span className="eyebrow">Área reservada</span>
          <h2>Iniciar sessão</h2>
          <p className="sub">Introduz os teus dados de acesso.</p>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
