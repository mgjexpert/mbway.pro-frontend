"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "./brand";
import { Icon } from "./ui/icon";
import { OpenCopilot } from "./copilot";
const merchantLinks = [
  ["/dashboard", "grid", "Visão geral"],
  ["/dashboard/licenses", "wallet", "Contas e licenças"],
  ["/dashboard/reservations", "layers", "Catálogo e checkout"],
  ["/dashboard/orders", "document", "Encomendas"],
  ["/dashboard/onboarding", "shield", "Onboarding"],
  ["/dashboard/payments", "arrow", "Pagamentos"],
  ["/dashboard/releases", "clock", "Liberações previstas"],
  ["/dashboard/destinations", "wallet", "Destinos financeiros"],
  ["/dashboard/api-keys", "code", "Chaves API"],
  ["/dashboard/developers", "code", "Developers"],
  ["/dashboard/support", "support", "Suporte"],
];
const adminLinks = [
  ["/admin", "grid", "Visão geral"],
  ["/admin/billing", "layers", "Billing e licenças"],
  ["/dashboard", "arrow", "Área merchant"],
];
export function WorkspaceShell({
  children,
  admin = false,
}: {
  children: React.ReactNode;
  admin?: boolean;
}) {
  const path = usePathname();
  const links = admin ? adminLinks : merchantLinks;
  return (
    <div className={admin ? "workspace admin-workspace" : "workspace"}>
      <a className="skip-link" href="#workspace-content">
        Saltar para o conteúdo
      </a>
      <aside className="workspace-sidebar">
        <Brand />
        <nav
          aria-label={
            admin ? "Navegação administrativa" : "Navegação da área merchant"
          }
        >
          {links.map(([href, icon, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              <Icon name={icon} size={17} />
              {label}
            </Link>
          ))}
        </nav>
        <small>
          MBWAY.PRO
          <br />
          {admin
            ? "Área interna. Operações sujeitas às permissões do backend."
            : "O teu espaço de licenciamento. As contas virtuais não são contas bancárias."}
        </small>
      </aside>
      <div className="workspace-area">
        <header className="workspace-topbar">
          <span>
            {admin
              ? "Master Admin · Operações internas"
              : "MBWAY.PRO / Área de trabalho"}
          </span>
          <div>
            <OpenCopilot className="btn btn-light">
              <Icon name="sparkle" size={14} /> Guia Copilot
            </OpenCopilot>
            <Link className="btn btn-light" href="/">
              Website <Icon name="arrow" size={14} />
            </Link>
          </div>
        </header>
        <div className="workspace-content" id="workspace-content">
          {children}
        </div>
      </div>
    </div>
  );
}
