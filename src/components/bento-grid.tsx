"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Bus, Train, Stethoscope, Mail, Landmark, Newspaper, Radio, Shield } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export function BentoGrid() {
    const { t } = useLanguage();

    return (
        <section className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">

                {/* Government Section - Large Horizontal */}
                <Card className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 bg-cz-navy text-white dark:bg-cz-grey-900 border-none shadow-lg relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Landmark className="h-32 w-32" />
                    </div>
                    <CardHeader>
                        <CardTitle className="text-2xl flex items-center gap-2">
                            <Landmark className="h-6 w-6 text-cz-red" />
                            {t.bento.government.title}
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                            {t.bento.government.description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                        <Link href="https://frs.gov.cz" target="_blank" className="flex items-center gap-2 hover:text-cz-red transition-colors">
                            <ExternalLink className="h-4 w-4" /> {t.bento.government.frs}
                        </Link>
                        <Link href="https://www.mvcr.cz/clanek/sluzby-pro-verejnost-informace-pro-cizince-informace-pro-cizince.aspx" target="_blank" className="flex items-center gap-2 hover:text-cz-red transition-colors">
                            <ExternalLink className="h-4 w-4" /> {t.bento.government.oamp}
                        </Link>
                        <Link href="https://www.mojedatovaschranka.cz/" target="_blank" className="flex items-center gap-2 hover:text-cz-red transition-colors">
                            <ExternalLink className="h-4 w-4" /> {t.bento.government.datovka}
                        </Link>
                        <Link href="https://identitaobcana.cz/" target="_blank" className="flex items-center gap-2 hover:text-cz-red transition-colors">
                            <ExternalLink className="h-4 w-4" /> {t.bento.government.portal}
                        </Link>
                    </CardContent>
                </Card>

                {/* News Section - Tall Vertical */}
                <Card className="col-span-1 md:col-span-1 lg:col-span-2 row-span-2 bg-white dark:bg-cz-grey-900">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Newspaper className="h-5 w-5 text-cz-navy dark:text-white" />
                            {t.bento.news.title}
                        </CardTitle>
                        <CardDescription>{t.bento.news.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Mock News Items */}
                        <div className="group cursor-pointer">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-bold text-cz-red">Expats.cz</span>
                                <span className="text-xs text-gray-500">2h ago</span>
                            </div>
                            <h4 className="font-medium text-cz-navy dark:text-white group-hover:text-cz-red transition-colors">
                                {t.bento.news.item1}
                            </h4>
                        </div>
                        <div className="h-px bg-cz-grey-100 dark:bg-cz-grey-800" />

                        <div className="group cursor-pointer">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-bold text-cz-red">Radio Prague</span>
                                <span className="text-xs text-gray-500">5h ago</span>
                            </div>
                            <h4 className="font-medium text-cz-navy dark:text-white group-hover:text-cz-red transition-colors">
                                {t.bento.news.item2}
                            </h4>
                        </div>
                        <div className="h-px bg-cz-grey-100 dark:bg-cz-grey-800" />

                        <div className="group cursor-pointer">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-bold text-cz-red">Brno Daily</span>
                                <span className="text-xs text-gray-500">1d ago</span>
                            </div>
                            <h4 className="font-medium text-cz-navy dark:text-white group-hover:text-cz-red transition-colors">
                                {t.bento.news.item3}
                            </h4>
                        </div>

                        <div className="mt-4 pt-4">
                            <Link href="#" className="text-sm font-medium text-cz-navy hover:underline dark:text-white">{t.bento.news.viewAll} &rarr;</Link>
                        </div>
                    </CardContent>
                </Card>

                {/* Transport - Square */}
                <Card className="col-span-1 row-span-1 hover:border-cz-navy transition-colors">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Bus className="h-5 w-5 text-cz-navy dark:text-white" />
                            {t.bento.transport.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <Link href="https://idos.cz" target="_blank" className="block p-2 rounded bg-cz-grey-50 hover:bg-cz-grey-100 dark:bg-cz-grey-800 dark:hover:bg-cz-grey-700 transition-colors">
                            <span className="font-semibold">IDOS.cz</span>
                            <p className="text-xs text-gray-500">{t.bento.transport.idos}</p>
                        </Link>
                        <Link href="https://pid.cz" target="_blank" className="block p-2 rounded bg-cz-grey-50 hover:bg-cz-grey-100 dark:bg-cz-grey-800 dark:hover:bg-cz-grey-700 transition-colors">
                            <span className="font-semibold">PID Lítačka</span>
                            <p className="text-xs text-gray-500">{t.bento.transport.pid}</p>
                        </Link>
                    </CardContent>
                </Card>

                {/* Health - Square */}
                <Card className="col-span-1 row-span-1 hover:border-cz-red transition-colors">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Stethoscope className="h-5 w-5 text-cz-red" />
                            {t.bento.health.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <Link href="https://vzp.cz" target="_blank" className="block p-2 rounded bg-cz-grey-50 hover:bg-cz-grey-100 dark:bg-cz-grey-800 dark:hover:bg-cz-grey-700 transition-colors">
                            <span className="font-semibold">VZP</span>
                            <p className="text-xs text-gray-500">{t.bento.health.vzp}</p>
                        </Link>
                        <Link href="https://znamylekar.cz" target="_blank" className="block p-2 rounded bg-cz-grey-50 hover:bg-cz-grey-100 dark:bg-cz-grey-800 dark:hover:bg-cz-grey-700 transition-colors">
                            <span className="font-semibold">ZnamyLekar</span>
                            <p className="text-xs text-gray-500">{t.bento.health.doctor}</p>
                        </Link>
                    </CardContent>
                </Card>

                {/* Foreign Police - Small */}
                <Card className="col-span-1 row-span-1 hover:border-cz-navy transition-colors">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Shield className="h-5 w-5 text-cz-navy dark:text-white" />
                            {t.bento.police.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{t.bento.police.description}</p>
                        <Link href="https://www.policie.cz/clanek/hlaseni-pobytu-cizincu.aspx" target="_blank" className="text-sm font-medium text-cz-red hover:underline">
                            {t.bento.police.link} &rarr;
                        </Link>
                    </CardContent>
                </Card>

                {/* Post - Small */}
                <Card className="col-span-1 row-span-1 hover:border-cz-navy transition-colors">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Mail className="h-5 w-5 text-cz-navy dark:text-white" />
                            {t.bento.post.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{t.bento.post.description}</p>
                        <Link href="https://www.ceskaposta.cz/index" target="_blank" className="text-sm font-medium text-cz-red hover:underline">
                            {t.bento.post.link} &rarr;
                        </Link>
                    </CardContent>
                </Card>

            </div>
        </section>
    );
}
