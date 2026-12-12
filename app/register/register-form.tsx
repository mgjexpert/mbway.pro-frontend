"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useRef, useState, useEffect } from "react";
import { Button, Field } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
const initial = {
  display_name: "",
  email: "",
  password: "",
  company_name: "",
  business_type: "",
  monthly_volume_band: "",
  whatsapp: "",
  telegram: "",
  countries: "",
};
export default function RegisterForm() {
  const router = useRouter(),
    formRef = useRef<HTMLFormElement>(null),
    heading = useRef<HTMLHeadingElement>(null);
  const [values, setValues] = useState(initial),
    [step, setStep] = useState(0),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [success, setSuccess] = useState(false);
  const update =
    (key: keyof typeof initial) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value }));
  useEffect(() => {
    if (step > 0) heading.current?.focus();
  }, [step]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || success) return;
    setError("");
    if (step === 0) {
      setStep(1);
      return;
    }
    if (step === 1) {
      if (!values.whatsapp.trim() && !values.telegram.trim()) {
        setError("Indica um contacto WhatsApp ou Telegram.");
        document.getElementById("whatsapp")?.focus();
        return;
      }
      setStep(2);
      return;
    }
    setBusy(true);
    const payload = {
      display_name: values.display_name,
      email: values.email,
      password: values.password,
      company_name: values.company_name,
      business_type: values.business_type,
      monthly_volume_band: values.monthly_volume_band,
      whatsapp: values.whatsapp,
      telegram: values.telegram,
      operating_countries: values.countries
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean),
    };
    try {
      const r = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await r.json();
      if (!r.ok)
        throw new Error(
          result?.error?.message ?? "Não foi possível criar a conta.",
        );
      if (result?.data?.session) router.push("/dashboard");
      else {
        setSuccess(true);
        setValues((v) => ({ ...v, password: "" }));
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocorreu um erro. Tenta novamente.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (success)
    return (
      <div className="signup-success" role="status">
        <span className="success-orbit">
          <Icon name="mail" size={30} />
        </span>
        <h3>Confirma o teu email.</h3>
        <p>
          Conta criada. Enviámos um email de confirmação para{" "}
          <strong>{values.email}</strong>. Confirma o teu endereço para entrares
          no painel DEMO.
        </p>
        <Link href="/login" className="btn btn-primary full">
          Ir para iniciar sessão
          <Icon name="arrow" size={16} />
        </Link>
      </div>
    );
  return (
    <form ref={formRef} onSubmit={submit}>
      <ol className="signup-stepper" aria-label="Etapas do registo">
        {["Conta", "Empresa", "Confirmação"].map((label, i) => (
          <li
            key={label}
            aria-current={i === step ? "step" : undefined}
            className={i < step ? "step-complete" : ""}
          >
            <span>{i < step ? <Icon name="check" size={13} /> : i + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      <h3 className="step-title" ref={heading} tabIndex={-1}>
        {
          [
            "Os teus dados de acesso",
            "Conta-nos sobre o teu negócio",
            "Tudo pronto para começar?",
          ][step]
        }
      </h3>
      {step === 0 && (
        <div className="step-content">
          <Field
            label="Nome completo"
            id="display_name"
            name="display_name"
            icon="user"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            value={values.display_name}
            onChange={update("display_name")}
            placeholder="O teu nome"
          />
          <Field
            label="Email profissional"
            id="email"
            name="email"
            icon="mail"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={update("email")}
            placeholder="nome@empresa.com"
          />
          <Field
            label="Palavra-passe"
            id="password"
            name="password"
            icon="lock"
            secret
            autoComplete="new-password"
            required
            minLength={10}
            maxLength={128}
            value={values.password}
            onChange={update("password")}
            placeholder="Mínimo 10 caracteres"
          />
          <div
            className={`password-requirement ${values.password.length >= 10 ? "requirement-met" : ""}`}
          >
            <Icon
              name={values.password.length >= 10 ? "check" : "lock"}
              size={14}
            />
            Entre 10 e 128 caracteres
            <span>
              {values.password.length >= 10
                ? "Requisito cumprido"
                : "Obrigatório"}
            </span>
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="step-content">
          <Field
            label="Empresa (opcional)"
            id="company_name"
            name="company_name"
            autoComplete="organization"
            maxLength={160}
            value={values.company_name}
            onChange={update("company_name")}
            placeholder="Nome da empresa"
          />
          <div className="form-grid">
            <div className="field">
              <label htmlFor="business_type">Tipo de negócio</label>
              <select
                id="business_type"
                name="business_type"
                value={values.business_type}
                onChange={update("business_type")}
              >
                <option value="">Selecionar</option>
                {[
                  "E-commerce",
                  "Serviços",
                  "Educação",
                  "Tecnologia",
                  "Outro",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="monthly_volume_band">
                Volume mensal estimado
              </label>
              <select
                id="monthly_volume_band"
                name="monthly_volume_band"
                value={values.monthly_volume_band}
                onChange={update("monthly_volume_band")}
              >
                <option value="">Selecionar intervalo</option>
                {[
                  "Até €5.000",
                  "€5.000–€25.000",
                  "€25.000–€100.000",
                  "€100.000–€500.000",
                  "Mais de €500.000",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-grid">
            <Field
              label="WhatsApp"
              id="whatsapp"
              name="whatsapp"
              icon="support"
              maxLength={40}
              value={values.whatsapp}
              onChange={update("whatsapp")}
              placeholder="+351 …"
            />
            <Field
              label="Telegram"
              id="telegram"
              name="telegram"
              icon="support"
              maxLength={80}
              value={values.telegram}
              onChange={update("telegram")}
              placeholder="@utilizador"
            />
          </div>
          <p className="field-message">
            Indica pelo menos um contacto WhatsApp ou Telegram.
          </p>
          <Field
            label="Países de operação"
            id="countries"
            name="countries"
            value={values.countries}
            onChange={update("countries")}
            placeholder="Portugal, Brasil, Espanha"
          />
        </div>
      )}
      {step === 2 && (
        <div className="signup-review">
          <span className="surface-icon">
            <Icon name="shield" size={25} />
          </span>
          <p>
            Revê os teus dados. Depois, confirma o email e explora a plataforma
            em modo DEMO.
          </p>
          <dl>
            <div>
              <dt>Nome</dt>
              <dd>{values.display_name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{values.email}</dd>
            </div>
            {values.company_name && (
              <div>
                <dt>Empresa</dt>
                <dd>{values.company_name}</dd>
              </div>
            )}
            <div>
              <dt>Contacto</dt>
              <dd>{values.whatsapp || values.telegram}</dd>
            </div>
          </dl>
          <p className="review-note">
            O registo não ativa pagamentos nem exige uma compra. A ativação
            depende das validações da tua conta.
          </p>
        </div>
      )}
      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}
      <div className="step-actions">
        {step > 0 && (
          <Button
            type="button"
            variant="light"
            disabled={busy}
            onClick={() => {
              setError("");
              setStep(step - 1);
            }}
          >
            Voltar
          </Button>
        )}
        <Button type="submit" busy={busy} className="full">
          {busy
            ? "A criar conta…"
            : step < 2
              ? "Continuar"
              : "Criar conta e aceder à DEMO"}
          <Icon name="arrow" size={17} />
        </Button>
      </div>
      <div className="form-foot">
        Já tens conta? <Link href="/login">Iniciar sessão</Link>
      </div>
    </form>
  );
}
