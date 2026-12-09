import type { Metadata } from "next";
import { DM_Sans, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./_context/AuthContext";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Horizonte",
  description: "Planejamento financeiro para o seu futuro.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${bricolage.variable} min-h-screen bg-paper font-sans text-ink`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
