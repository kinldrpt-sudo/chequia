"use client";

import Link from "next/link";
import { Search, Globe, Menu } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function Header() {
    const { t, language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(language === "en" ? "es" : "en");
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-cz-grey-200 bg-white/80 backdrop-blur-md dark:border-cz-grey-800 dark:bg-cz-navy/80">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cz-red text-white font-bold">
                            Cz
                        </div>
                        <span className="text-xl font-bold tracking-tight text-cz-navy dark:text-white">
                            {t.header.logoText}
                        </span>
                    </Link>
                </div>

                <div className="hidden md:flex flex-1 items-center justify-center px-8">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-cz-grey-800 dark:text-cz-grey-200" />
                        <input
                            type="search"
                            placeholder={t.header.searchPlaceholder}
                            className="w-full rounded-full border border-cz-grey-200 bg-cz-grey-50 py-2 pl-9 pr-4 text-sm outline-none focus:border-cz-navy focus:ring-1 focus:ring-cz-navy dark:border-cz-grey-800 dark:bg-cz-grey-900 dark:text-white dark:focus:border-cz-white"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleLanguage}
                        className="flex items-center gap-1 text-sm font-medium text-cz-navy hover:text-cz-red dark:text-white dark:hover:text-cz-red transition-colors"
                    >
                        <Globe className="h-4 w-4" />
                        <span>{language.toUpperCase()}</span>
                    </button>
                    <button className="md:hidden">
                        <Menu className="h-6 w-6 text-cz-navy dark:text-white" />
                    </button>
                </div>
            </div>
        </header>
    );
}
