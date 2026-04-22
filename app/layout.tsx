import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Aliens Community | Fredo",
  description: "Research the unexplained. Track anomalies. Connect the cases."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="mx-auto min-h-[calc(100vh-57px)] w-full max-w-7xl px-4 py-8 md:px-6">{children}</main>
      </body>
    </html>
  );
}
