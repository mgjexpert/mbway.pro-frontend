import { AuthAtmosphere } from "@/components/auth-atmosphere";
import { Brand } from "@/components/brand";
import RegisterForm from "./register-form";

export default function RegisterPage() {
  return (
    <main className="auth-wrap">
      <AuthAtmosphere mode="register" />
      <section className="auth-main">
        <div className="auth-card">
          <div className="mobile-auth-brand">
            <Brand />
          </div>
          <span className="eyebrow">Criar conta</span>
          <h2>Bem-vindo à MBWAY.PRO.</h2>
          <p className="sub">
            Preenche os dados iniciais. Podes completar o perfil mais tarde.
          </p>
          <RegisterForm />
        </div>
      </section>
    </main>
  );
}
