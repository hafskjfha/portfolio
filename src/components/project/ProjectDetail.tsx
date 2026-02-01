"use client";

import { PROJECTS } from "@/data/projects";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, ExternalLink, Github } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface ProjectDetailProps {
  id: string;
}

export function ProjectDetail({ id }: ProjectDetailProps) {
  const locale = useLocale() as 'en' | 'ko';
  const t = useTranslations('Projects');
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const content = project.content[locale];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/project">
        <Button variant="ghost" className="pl-0 gap-2 text-muted-foreground hover:text-foreground cursor-pointer">
          <ArrowLeft className="h-4 w-4" /> {t('labels.back')}
        </Button>
      </Link>

      {/* Header */}
      <div className="space-y-4 pb-8 border-b">
        <div className="flex items-center gap-4">
           <h1 className="text-4xl font-extrabold tracking-tight">{content.title}</h1>
           <span className={cn(
                "px-3 py-1 rounded-full text-sm font-bold tracking-wide",
                project.status === 'Completed' 
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
              )}>
                {project.status === 'Completed' ? t('status.completed') : t('status.inProgress')}
            </span>
        </div>
        <p className="text-2xl text-muted-foreground">{content.description}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-primary/5 text-primary rounded-full text-sm font-medium border border-primary/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          {/* Purpose */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="w-1 h-8 bg-primary rounded-full inline-block"></span>
              {t('labels.background')}
            </h2>
            <p className="leading-8 text-muted-foreground text-lg">
              {content.purpose}
            </p>
          </section>

          {/* Pain Points */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
               <span className="w-1 h-8 bg-red-500 rounded-full inline-block"></span>
               {t('labels.problem')}
            </h2>
            <ul className="grid gap-3">
              {content.painPoints.map((point, i) => (
                <li key={i} className="flex gap-3 bg-red-50/50 dark:bg-red-900/10 p-4 rounded-lg border border-red-100 dark:border-red-900/20">
                  <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400 text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Solution & Features */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
               <span className="w-1 h-8 bg-green-500 rounded-full inline-block"></span>
               {t('labels.solution')}
            </h2>
            <ul className="grid gap-3">
              {content.solutionFeatures.map((feature, i) => (
                <li key={i} className="flex gap-3 items-start">
                   <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                   <span className="text-muted-foreground leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

           {/* Technical Challenges */}
           <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
               <span className="w-1 h-8 bg-blue-500 rounded-full inline-block"></span>
               {t('labels.challenges')}
            </h2>
             <ul className="list-disc list-outside ml-6 space-y-2 text-muted-foreground leading-relaxed marker:text-blue-500">
              {content.technicalChallenges.map((challenge, i) => (
                <li key={i}>{challenge}</li>
              ))}
            </ul>
          </section>

          { /* Outcome */}
          <section className="space-y-4">
             <h2 className="text-2xl font-bold flex items-center gap-2">
               <span className="w-1 h-8 bg-yellow-500 rounded-full inline-block"></span>
               {t('labels.outcome')}
            </h2>
            <p className="leading-8 text-muted-foreground text-lg">
              {content.outcome}
            </p>
          </section>

          {/* Learned */}
          <section className="space-y-4">
             <h2 className="text-2xl font-bold flex items-center gap-2">
               <span className="w-1 h-8 bg-purple-500 rounded-full inline-block"></span>
               {t('labels.learned')}
            </h2>
            <div className="bg-secondary/30 p-6 rounded-xl border space-y-4">
               {content.learned.map((item, i) => (
                 <p key={i} className="leading-relaxed text-muted-foreground">💡 {item}</p>
               ))}
            </div>
          </section>
        </div>

        {/* Sidebar Info (Optional) */}
        <div className="space-y-6">
          <div className="p-6 rounded-xl border bg-card shadow-sm sticky top-24">
            <h3 className="font-semibold mb-6 text-lg border-b pb-2">Project Info</h3>
            <ul className="space-y-4 text-sm">
                <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">{t('labels.role')}</span>
                    <span className="font-medium">{ project.role }</span>
                </li>
                <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">{t('labels.timeline')}</span>
                    <span className="font-medium">{project.startDate} - {project.endDate ?? t('status.inProgress')}</span>
                </li>
                <li className="flex justify-between items-center">
                    <span className="text-muted-foreground">{t('labels.teamSize')}</span>
                    <span className="font-medium">{project.teamSize} Person{project.teamSize > 1 ? 's' : ''}</span>
                </li>
                {project.websiteUrl &&  (
                  <li className="pt-4">
                    <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer">
                      <Button className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 dark:bg-blue-600 dark:hover:bg-blue-700 border-none cursor-pointer">
                          <ExternalLink className="h-4 w-4" />
                          {t('labels.visit')}
                      </Button>
                    </a>
                  </li>
                )}
                {project.repositoryUrl &&  (
                  <li>
                    <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                      <Button className="w-full gap-2 bg-zinc-900 hover:bg-zinc-800 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 border-none cursor-pointer">
                          <Github className="h-4 w-4" />
                          {t('labels.github')}
                      </Button>
                    </a>
                  </li>
                )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
