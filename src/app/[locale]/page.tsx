"use client";

import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Code, User } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations('Home');

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in zoom-in duration-500">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
        {t('title')}
      </h1>
      <p className="text-xl text-muted-foreground max-w-150">
        {t('description')}
      </p>
      <div className="flex gap-4">
        <Link href="/project">
          <Button variant="outline" size="lg" className="gap-2 cursor-pointer">
            {t('viewProjects')} <Code className="w-4 h-4" />
          </Button>
        </Link>
        <Link href="/about">
          <Button variant="outline" size="lg" className="gap-2 cursor-pointer">
            {t('aboutMe')} <User className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
