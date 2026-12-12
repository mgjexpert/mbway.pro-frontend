import type { Metadata } from "next";
import "./globals.css";
import "./mbpro.css";
import "./auth-experience.css";
import { Copilot } from "@/components/copilot";

export const metadata: Metadata = {
  title: "MB-Pro | MBWAY.PRO — Licenças e onboarding",
  description:
    "A tua operação começa com clareza. Licenças, onboarding e acompanhamento MBWAY.PRO.",
  icons: { icon: "/brand/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>
        {children}
        <Copilot />
      </body>
    </html>
  );
}
