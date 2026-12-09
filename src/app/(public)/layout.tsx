import Logo from "@/components/Logo";
import Footer from "@/components/Footer";
import AuthModal from "@/components/auth/AuthModal";
import Navbar from "./Navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="bg-no-repeat bg-[radial-gradient(ellipse_900px_520px_at_50%_0,#FDF1DC,transparent_70%)] antialiased">
        <header className="sticky top-0 z-40 bg-paper-dark/85 backdrop-blur-md">
          <div className="mx-auto grid h-19 max-w-280 grid-cols-[auto_1fr] items-center px-6 md:grid-cols-[1fr_auto_1fr]">
            <Logo />
            <Navbar />
          </div>
        </header>

        <main className="mx-auto max-w-280 px-6">{children}</main>

        <Footer />
      </div>

      <AuthModal />
    </>
  );
}
