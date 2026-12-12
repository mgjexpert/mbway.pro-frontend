import Link from "next/link";
import { Icon } from "./ui/icon";
export type InfoSection = {
  icon: string;
  title: string;
  body: string;
  href?: string;
  action?: string;
};
export function InfoPage({
  eyebrow,
  title,
  description,
  notice,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  notice: string;
  sections: InfoSection[];
}) {
  return (
    <main className="shell" style={{ paddingBottom: 90 }}>
      <header className="info-header">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="muted">{description}</p>
      </header>
      <div className="info-notice">
        <Icon name="shield" size={21} />
        <span>{notice}</span>
      </div>
      <div className="info-grid">
        {sections.map((section) => (
          <section className="info-card" key={section.title}>
            <Icon name={section.icon} size={28} />
            <h2>{section.title}</h2>
            <p>{section.body}</p>
            {section.href && (
              <Link className="btn btn-outline" href={section.href}>
                {section.action}
                <Icon name="arrow" size={15} />
              </Link>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
