import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteFooter from "@/components/navigation/SiteFooter";
import styles from "./legal.module.css";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#161616] text-white">
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-yellow-400 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400">
          <ArrowLeft aria-hidden="true" size={16} />
          Back to Stockfolio homepage
        </Link>
        <article className={styles.document}>
          {children}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
