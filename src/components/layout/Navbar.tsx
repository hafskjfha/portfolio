"use client";

import { Link, usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export function Navbar() {
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'ko' : 'en';
    router.replace({ pathname }, { locale: nextLocale });
  };

  return (
    <nav className="border-b bg-background/95 backdrop-blur-md supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="font-bold text-xl">
          DevPortfolio
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/about">
            <Button variant="ghost" className={cn("cursor-pointer", pathname.startsWith('/about') && "underline underline-offset-4")}>{t('about')}</Button>
          </Link>
          <Link href="/project">
            <Button variant="ghost" className={cn("cursor-pointer", pathname.startsWith('/project') && "underline underline-offset-4")}>{t('projects')}</Button>
          </Link>
          <div className="w-px h-6 bg-border mx-1" />
          <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-2 cursor-pointer">
            <Globe className="h-4 w-4" />
            <span className="font-semibold uppercase">{locale}</span>
          </Button>
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
}
