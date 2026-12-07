import Footer from "@/components/Footer";
import type { ReactNode } from "react";

export default function ProtectedLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div>
        <h1>Header Protegida</h1>
        {children}
        <Footer />
    </div>
  );
}