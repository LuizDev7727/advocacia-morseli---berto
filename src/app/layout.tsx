import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Inter, Playfair_Display } from "next/font/google";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "500",
});

export const metadata: Metadata = {
  title: "Morseli & Berto Advocacia | Advocacia e Assessoria Empresarial",
  description:
    "Morseli & Berto Advocacia: Direito Penal, Violência Doméstica, Regularização Imobiliária e Assessoria Trabalhista Empresarial. Atendimento personalizado e segurança jurídica em São Paulo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <Analytics/>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
