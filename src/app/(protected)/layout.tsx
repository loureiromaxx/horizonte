import Footer from "@/components/Footer";
import { ProtectedHeader } from "@/components/auth/ProtectedHeader";
import { ProfileLoadNotice } from "@/components/auth/ProfileLoadNotice";
import { AuthGuard } from "@/components/auth/AuthGuard";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <ProtectedHeader />
      <ProfileLoadNotice />
      <div>
        {children}
      </div>
      <Footer />
    </AuthGuard>
  );
}