import type { ReactNode } from "react";
import SiteFooter from "@/components/navigation/SiteFooter";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#161616] text-white">
      {children}
      <SiteFooter />
    </div>
  );
}
