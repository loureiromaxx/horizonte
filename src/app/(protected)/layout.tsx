import Footer from "@/components/Footer";
import { ProtectedHeader } from "@/components/auth/ProtectedHeader";
import { MetaProvider } from "../_context/MetaContext";
import { AuthGuard } from "@/components/auth/AuthGuard";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <MetaProvider>
        <ProtectedHeader />
        <div>
          {children}
        </div>
        <Footer />
      </MetaProvider>
    </AuthGuard>
  );
}