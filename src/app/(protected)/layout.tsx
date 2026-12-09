import Footer from "@/components/Footer";
import { MetaProvider } from "../_context/MetaContext";
import { AuthGuard } from "@/components/auth/AuthGuard";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <MetaProvider>
        <h1>Header Protegida</h1>
        <div>
          {children}
        </div>
        <Footer />
      </MetaProvider>
    </AuthGuard>
  );
}