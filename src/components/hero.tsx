"use client";

import { ArrowRight, AlertCircle, FileText } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export function Hero() {
    const { t } = useLanguage();

    return (
        <section className="py-12 md:py-20 lg:py-24 bg-gradient-to-b from-white to-cz-grey-50 dark:from-cz-navy dark:to-cz-grey-900">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-cz-navy sm:text-5xl md:text-6xl dark:text-white mb-6">
                    {t.hero.title} <br className="hidden sm:inline" />
                    <span className="text-cz-red">{t.hero.subtitle}</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-cz-grey-800 md:text-xl dark:text-cz-grey-200 mb-10">
                    {t.hero.description}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="https://frs.gov.cz"
                        target="_blank"
                        className="inline-flex h-12 items-center justify-center rounded-lg bg-cz-navy px-8 text-sm font-medium text-white shadow transition-colors hover:bg-cz-navy/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cz-navy disabled:pointer-events-none disabled:opacity-50 dark:bg-white dark:text-cz-navy dark:hover:bg-gray-200"
                    >
                        <FileText className="mr-2 h-4 w-4" />
                        {t.hero.visaButton}
                    </Link>
                    <Link
                        href="#"
                        className="inline-flex h-12 items-center justify-center rounded-lg border border-cz-grey-200 bg-white px-8 text-sm font-medium text-cz-red shadow-sm transition-colors hover:bg-cz-grey-50 hover:text-cz-red/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cz-red disabled:pointer-events-none disabled:opacity-50 dark:border-cz-grey-800 dark:bg-cz-grey-900 dark:hover:bg-cz-grey-800"
                    >
                        <AlertCircle className="mr-2 h-4 w-4" />
                        {t.hero.emergencyButton}
                    </Link>
                </div>
            </div>
        </section>
    );
}
