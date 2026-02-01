"use client";

import { Link } from "@/i18n/routing";
import { PROJECTS } from "@/data/projects";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export default function ProjectsPage() {
  const locale = useLocale() as 'en' | 'ko';
  const t = useTranslations('Projects');
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <p className="text-muted-foreground">
          {t('description')}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => {
          const content = project.content[locale];
          return (
            <Card key={project.id} className="flex flex-col h-full overflow-hidden transition-all hover:border-primary/50">
              <CardHeader className="space-y-2">
                <div className="flex justify-between items-start gap-2">
                   <CardTitle className="line-clamp-1">{content.title}</CardTitle>
                   <span className={cn(
                     "px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider",
                     project.status === 'Completed' 
                       ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                       : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                   )}>
                     {project.status === 'Completed' ? t('status.completed') : t('status.inProgress')}
                   </span>
                </div>
                <CardDescription className="line-clamp-2">{content.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium border-transparent bg-secondary text-secondary-foreground">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/project/${project.id}`} className="w-full">
                  <Button className="w-full group cursor-pointer">
                    {t('viewDetails')}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
