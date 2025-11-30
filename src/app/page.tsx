"use client";

import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { BentoGrid } from "@/components/bento-grid";
import { useLanguage } from "@/context/language-context";

export default function Home() {
  return (
    <HomeContent />
  );
}

function HomeContent() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-cz-grey-50 dark:bg-black">
      <Header />
      <main className="flex-1">
        <Hero />
        <BentoGrid />
      </main>
      <footer className="border-t border-cz-grey-200 bg-white py-6 dark:border-cz-grey-800 dark:bg-cz-navy">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <p className="mt-2">
            {t.footer.madeWith} <span className="text-cz-red">♥</span> {t.footer.inPrague}
          </p>
        </div>
      </footer>
    </div>
  );
}
