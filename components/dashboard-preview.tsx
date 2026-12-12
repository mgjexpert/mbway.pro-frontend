import { Icon } from "./ui/icon";
import { Brand } from "./brand";
const bars = [
  12, 17, 14, 20, 17, 25, 21, 34, 30, 39, 32, 48, 42, 57, 49, 64, 58, 73, 66,
  84, 77, 91,
];
export function DashboardPreview() {
  return (
    <div
      className="preview-scene"
      aria-label="Pré-visualização ilustrativa do dashboard em modo DEMO"
    >
      <div className="preview-dashboard">
        <aside className="preview-sidebar">
          <Brand />
          <div className="preview-nav">
            {[
              ["grid", "Dashboard"],
              ["wallet", "Contas"],
              ["layers", "Licenças"],
              ["arrow", "Pagamentos"],
              ["document", "Onboarding"],
              ["sparkle", "AI Copilot"],
              ["support", "Suporte"],
            ].map(([icon, label], i) => (
              <div key={label} className={i === 0 ? "selected" : ""}>
                <Icon name={icon} size={15} />
                {label}
              </div>
            ))}
          </div>
          <span>
            MBWAY.PRO
            <br />O teu espaço de operação.
          </span>
        </aside>
        <div className="preview-content">
          <header>
            <div>
              <h2>
                Bom dia! <span aria-hidden="true">☀</span>
              </h2>
              <p>Uma visão clara do teu próximo passo.</p>
            </div>
            <span className="preview-demo">DEMO</span>
            <span className="preview-bell">
              <Icon name="bell" size={17} />
            </span>
            <span className="preview-avatar">MP</span>
          </header>
          <div className="preview-licenses">
            {["D0 Limited", "D0 Unlimited", "D3 Unlimited"].map((name, i) => (
              <div className="preview-panel" key={name}>
                <div className="preview-license-top">
                  <Icon name="layers" />
                  <span
                    className={i === 2 ? "preview-tag waiting" : "preview-tag"}
                  >
                    {i === 2 ? "Em preparação" : "Ilustrativo"}
                  </span>
                </div>
                <h3>{name}</h3>
                <p>Licença de demonstração</p>
                <div className="preview-progress">
                  <i style={{ width: i === 2 ? "42%" : "100%" }} />
                </div>
              </div>
            ))}
          </div>
          <div className="preview-middle">
            <div className="preview-panel preview-account">
              <h3>O teu espaço de licenciamento</h3>
              <div className="preview-account-content">
                <div className="license-pass">
                  <span>
                    MB-Pro <Icon name="layers" size={18} />
                  </span>
                  <strong>LICENÇA DEMO</strong>
                  <small>Pré-visualização · Sem valor financeiro</small>
                </div>
                <div>
                  <span className="preview-small">Estado da operação</span>
                  <strong>Em demonstração</strong>
                  <p>Sem saldo ou conta bancária.</p>
                  <span className="preview-small">
                    Ativação sujeita a validação
                  </span>
                </div>
              </div>
            </div>
            <div className="preview-panel preview-onboarding">
              <h3>
                Onboarding <Icon name="chevron" size={13} />
              </h3>
              <div className="preview-onboarding-inner">
                <div className="progress-ring">
                  <span>DEMO</span>
                </div>
                <ul>
                  <li>
                    <Icon name="check" size={12} /> Explora a plataforma
                  </li>
                  <li>
                    <Icon name="check" size={12} /> Conhece as licenças
                  </li>
                  <li>
                    <Icon name="clock" size={12} /> Prepara o teu perfil
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="preview-panel preview-chart">
            <div>
              <h3>Uma operação, mais clareza</h3>
              <div className="chart-bars" aria-hidden="true">
                {bars.map((height, i) => (
                  <i
                    key={i}
                    style={{
                      height: `${height}%`,
                      animationDelay: `${i * 25}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div>
              <strong>Visão geral</strong>
              <p>Gráfico ilustrativo · DEMO</p>
            </div>
          </div>
        </div>
      </div>
      <span className="preview-caption">
        <Icon name="lock" size={11} /> Interface ilustrativa. Sem saldos,
        cartões ou processamento real.
      </span>
    </div>
  );
}
