import { BrandMark } from "./brand";
import { Icon } from "./ui/icon";

const licenses = ["D0 Limited", "D0 Unlimited", "D3 Unlimited"];
const steps = [
  ["check", "Conta criada"],
  ["clock", "Perfil em validação"],
  ["lock", "Ativação da conta"],
];

export function DashboardPreview() {
  return (
    <figure className="product-preview">
      <div className="product-preview-shell" aria-hidden="true">
        <div className="product-preview-sidebar">
          <div className="product-preview-brand">
            <BrandMark />
            <span>MB-Pro</span>
          </div>
          <div className="product-preview-nav">
            <span className="current">
              <Icon name="grid" size={16} /> Visão geral
            </span>
            <span>
              <Icon name="layers" size={16} /> Licenças
            </span>
            <span>
              <Icon name="document" size={16} /> Onboarding
            </span>
            <span>
              <Icon name="support" size={16} /> Suporte
            </span>
          </div>
        </div>
        <div className="product-preview-main">
          <div className="product-preview-heading">
            <div>
              <span>Painel MB-Pro</span>
              <strong>Visão geral</strong>
            </div>
            <span className="product-preview-demo">DEMO</span>
          </div>
          <div className="product-preview-status">
            <span className="product-preview-icon">
              <Icon name="shield" size={19} />
            </span>
            <div>
              <span>Estado da conta</span>
              <strong>Em validação</strong>
            </div>
          </div>
          <div className="product-preview-details">
            <div className="product-preview-card">
              <strong>Licenças</strong>
              <ul>
                {licenses.map((license) => (
                  <li key={license}>
                    <Icon name="layers" size={15} /> {license}
                  </li>
                ))}
              </ul>
            </div>
            <div className="product-preview-card product-preview-steps">
              <strong>Onboarding</strong>
              <ul>
                {steps.map(([icon, label]) => (
                  <li key={label}>
                    <Icon name={icon} size={15} /> {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption>Pré-visualização do painel · Dados ilustrativos</figcaption>
    </figure>
  );
}
