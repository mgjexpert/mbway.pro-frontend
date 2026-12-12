import { BrandMark } from "@/components/brand";
export default function Loading() {
  return (
    <div
      className="loading-layout"
      role="status"
      aria-label="A carregar a área de trabalho"
    >
      <BrandMark animated />
      <span className="loading-status">A carregar o teu espaço…</span>
      <div className="skeleton" style={{ width: "40%" }} />
      <div className="skeleton skeleton-panel" />
      <div className="skeleton skeleton-panel" />
    </div>
  );
}
