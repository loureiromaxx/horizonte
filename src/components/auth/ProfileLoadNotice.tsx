"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/app/_context/AuthContext";

export function ProfileLoadNotice() {
  const pathname = usePathname();
  const { profileError } = useAuth();

  if (!profileError || pathname === "/onboarding") return null;

  return (
    <p
      role="alert"
      className="mx-auto w-full max-w-[1440px] px-4 pt-3 text-sm text-red-700 sm:px-6 lg:px-14"
    >
      {profileError}
    </p>
  );
}
