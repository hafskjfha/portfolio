"use client";

import { useTranslations } from 'next-intl';
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Linkedin, Mail, FileText } from "lucide-react";
import { PERSONAL_INFO } from "@/data/personal";
import { useLocale } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('About');
  const locale = useLocale() as 'en' | 'ko';
  const info = PERSONAL_INFO;
  const content = info.content[locale];

  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Intro Section */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">{locale === 'ko' ? "정태원" : info.name}</h1>
          <p className="text-xl text-muted-foreground">{info.role}</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">{t('title')}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {content.aboutDescription}
          </p>
        </div>
        
        {/* Social Links & Resume */}
        <div className="flex flex-wrap items-center gap-4">
          <a href={info.socials.github} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon" title="GitHub" className="cursor-pointer">
              <Github className="h-5 w-5" />
            </Button>
          </a>
          <a href={info.socials.linkedin} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon" title="LinkedIn" className="cursor-pointer">
              <Linkedin className="h-5 w-5" />
            </Button>
          </a>
          {info.socials.blog && (
             <a href={info.socials.blog} target="_blank" rel="noopener noreferrer">
               <Button variant="outline" size="icon" title="Blog" className="cursor-pointer">
                 <FileText className="h-5 w-5" />
               </Button>
             </a>
          )}
           <a href={info.socials.email}>
             <Button variant="outline" size="icon" title="Email" className="cursor-pointer">
               <Mail className="h-5 w-5" />
             </Button>
           </a>

          {/* <Button className="ml-2">
            <Download className="mr-2 h-4 w-4" /> {t('resumeButton')}
          </Button> */}
        </div>
      </section>

      {/* Experience Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">{t('experienceTitle')}</h2>
        <div className="space-y-8">
          {content.experiences.map((exp, index) => (
            <div key={index} className="relative border-l-2 border-muted pl-6 pb-2">
              <div className="absolute -left-2.25 top-0 h-4 w-4 rounded-full bg-primary" />
              <h3 className="text-xl font-semibold">{exp.role}</h3>
              <div className="text-sm font-medium text-muted-foreground mb-2">
                 {exp.company} | {exp.period}
              </div>
              <p className="text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">{t('skillsTitle')}</h2>
        <div className="space-y-6">
             {info.skills.map((category) => (
                 <div key={category.category} className="space-y-3">
                     <h3 className="text-lg font-semibold text-muted-foreground">{category.category}</h3>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {category.items.map((skill) => (
                        <div key={skill.name} className="flex items-center gap-3 bg-secondary text-secondary-foreground px-4 py-2 rounded-md shadow-sm hover:bg-secondary/80 transition-colors cursor-default">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          {skill.icon && <img src={skill.icon} alt={skill.name} className="w-5 h-5 object-contain" />} 
                          <span className="font-medium">{skill.name}</span>
                        </div>
                      ))}
                    </div>
                 </div>
             ))}
        </div>
      </section>

      {/* Interests Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">{t('interestsTitle')}</h2>
        <p className="text-muted-foreground">
          {content.interestsDescription}
        </p>
      </section>

      {/* External Profiles Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">{t('profilesTitle')}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {info.profiles.map((profile) => (
            <a
              key={`${profile.platform}-${profile.username}`}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border bg-card px-5 py-4 shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="space-y-1">
                <span className="block font-semibold">{profile.platform}</span>
                <span className="block text-sm text-muted-foreground">{profile.username}</span>
              </span>
              <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
