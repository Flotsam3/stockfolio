import type { ReactNode } from "react";
import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { PrivacySettingsButton } from "./PrivacySettings";

export default function SiteFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="border-t border-[#33313c] bg-[#212224] py-6 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <TrendingUp aria-hidden="true" className="h-6 w-6 text-[#facc15]" />
          <span className="text-xl font-bold">Stockfolio</span>
        </div>
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Stockfolio. All rights reserved.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-300 [&_a:hover]:text-[#facc15] [&_a]:transition-colors">
          <Link href="/legal-notice">Legal Notice</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <PrivacySettingsButton />
          {children}
        </nav>
      </div>
    </footer>
  );
}
