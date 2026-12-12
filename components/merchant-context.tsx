"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
export type Merchant = {
  display_name?: string;
  company_name?: string | null;
  status?: string;
  is_demo?: boolean;
  processing_enabled?: boolean;
  tier_code?: string | null;
  created_at?: string;
};
export type Profile = {
  user?: { email?: string; email_confirmed?: boolean };
  merchant?: Merchant;
  access?: string;
};
export type License = {
  id: string;
  public_code: string;
  tier_code: string;
  status: string;
  is_perpetual: boolean;
  activated_at?: string | null;
  created_at?: string;
};
type Context = {
  profile: Profile | null;
  licenses: License[];
  loading: boolean;
  error: string;
  licenseError: string;
  refresh: () => void;
};
const MerchantContext = createContext<Context>({
  profile: null,
  licenses: [],
  loading: true,
  error: "",
  licenseError: "",
  refresh: () => {},
});
export function MerchantProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname(),
    router = useRouter(),
    enabled = pathname.startsWith("/dashboard");
  const [profile, setProfile] = useState<Profile | null>(null),
    [licenses, setLicenses] = useState<License[]>([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [licenseError, setLicenseError] = useState(""),
    [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((v) => v + 1), []);
  useEffect(() => {
    if (!enabled) {
      setProfile(null);
      setLicenses([]);
      setLoading(true);
      setError("");
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setLicenseError("");
    async function load() {
      try {
        const r = await fetch("/api/me", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (r.status === 401) {
          setProfile(null);
          setLicenses([]);
          router.replace("/login");
          return;
        }
        if (!r.ok)
          throw new Error(
            "Não foi possível carregar a conta. Tenta novamente.",
          );
        const result = await r.json();
        if (controller.signal.aborted) return;
        setProfile(result.data ?? null);
        try {
          const lr = await fetch("/api/licenses/me", {
            cache: "no-store",
            signal: controller.signal,
          });
          if (!lr.ok) throw new Error();
          const ld = await lr.json();
          if (!controller.signal.aborted)
            setLicenses(Array.isArray(ld.data) ? ld.data : []);
        } catch {
          if (!controller.signal.aborted) {
            setLicenses([]);
            setLicenseError("Não foi possível consultar as licenças.");
          }
        }
      } catch {
        if (!controller.signal.aborted) {
          setProfile(null);
          setLicenses([]);
          setError("Não foi possível carregar a conta. Tenta novamente.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [enabled, revision, router]);
  return (
    <MerchantContext.Provider
      value={{ profile, licenses, loading, error, licenseError, refresh }}
    >
      {children}
    </MerchantContext.Provider>
  );
}
export const useMerchant = () => useContext(MerchantContext);
const accountLabels: Record<string, string> = {
  DEMO: "DEMO",
  ACTIVE: "Ativa",
  PAID_PENDING_REVIEW: "Em validação",
  PENDING: "Em preparação",
  ONBOARDING: "Em onboarding",
  PENDING_ONBOARDING: "Em onboarding",
  RESERVATION_PENDING: "Pagamento pendente",
  RESERVATION_PAID: "Em validação",
  SUSPENDED: "Suspensa",
  REJECTED: "Revisão necessária",
  BLOCKED: "Restrita",
  CLOSED: "Encerrada",
  RESTRICTED: "Restrita",
};

export function accountPresentation(merchant?: Merchant) {
  const status = merchant?.status;
  const restricted = [
    "SUSPENDED",
    "REJECTED",
    "BLOCKED",
    "CLOSED",
    "RESTRICTED",
  ].includes(status ?? "");
  // An explicit server status takes precedence over retained demo access.
  const demo = status === "DEMO" || (!status && merchant?.is_demo === true);
  return {
    demo,
    restricted,
    active: status === "ACTIVE",
    label: demo ? "DEMO" : (accountLabels[status ?? ""] ?? "Por confirmar"),
  };
}
