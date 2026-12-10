import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MBWAY.PRO — Payments, simplified",
  description: "A clearer way to connect your business to payment infrastructure.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
