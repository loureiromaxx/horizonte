import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import OnboardingWizard from "@/components/onboarding/OnboardingWizard";

export const metadata: Metadata = {
  title: "Onboarding | Horizonte",
};

export default function Onboarding() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#DDE4E8] p-4 sm:p-6">
      <div className="flex min-h-[660px] w-full max-w-[1440px] flex-col overflow-hidden rounded-md bg-paper shadow-[0_2px_0_#D6DFE3]">
        <header className="flex h-[76px] items-center justify-between border-b border-line bg-white px-6 md:px-14">
          <Logo />
          <Link href="/" className="text-sm font-bold text-sea underline underline-offset-2">
            Sair
          </Link>
        </header>

        <div className="grid flex-1 grid-cols-1 gap-8 p-6 md:p-16 lg:grid-cols-[320px_1fr] lg:gap-16">
          <OnboardingWizard />
        </div>
      </div>
    </div>
  );
}
