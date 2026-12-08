import Footer from "@/components/Footer";
import { MetaProvider } from "../_context/MetaContext";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <MetaProvider>
      <h1>Header Protegida</h1>
      <div className="min-h-screen bg-paper font-sans text-ink">
        {children}
      </div>
      <Footer />
    </MetaProvider>
  );
}