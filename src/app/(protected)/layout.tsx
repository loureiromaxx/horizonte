import Footer from "@/components/Footer";
import type { ReactNode } from "react";

export default function ProtectedLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div>
        {children}
        <Footer />
    </div>
  );
}