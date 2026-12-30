import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RepoSabueso — bugs en tu repo, antes de producción",
  description:
    "Encuentro y arreglo bugs en tu repo web antes de que lleguen a producción. Piloto en 72h: informe + hasta 3 PRs. Si no hay nada accionable, no cobro. CLP $49.990. Solo repos autorizados.",
  metadataBase: new URL("https://reposabueso.vercel.app"),
  openGraph: {
    title: "RepoSabueso",
    description:
      "Encuentro y arreglo bugs en tu repo web antes de que lleguen a producción.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CL"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
