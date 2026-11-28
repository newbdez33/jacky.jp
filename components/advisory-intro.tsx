"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { advisoryCopy } from "@/lib/advisory-copy";
import { useLanguage } from "@/lib/i18n-context";

export function AdvisoryIntro() {
  const { language } = useLanguage();
  const copy = advisoryCopy[language];
  const intro = copy.intro;

  return (
    <section aria-labelledby="support-heading" className="pb-10 md:pb-12">
      <p className="text-sm tracking-[0.08em] text-muted-foreground">JACKY / TECHNICAL ADVISORY</p>
      <h1 id="support-heading" className="mt-6 text-[32px] font-semibold leading-[1.25] tracking-tighter sm:text-4xl md:text-5xl">
        <span className="block">{intro.title[0]}</span>
        <span className="block text-muted-foreground">{intro.title[1]}</span>
      </h1>
      <p className="mt-6 text-base leading-[1.85] text-muted-foreground md:text-lg">{intro.description}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button asChild className="h-auto min-h-11 whitespace-normal px-4 py-2.5 text-base"><a href="#support-plans">{intro.plansAction}<ArrowDown className="size-4 shrink-0" aria-hidden="true" /></a></Button>
        <a href="#contact" className="inline-flex min-h-11 items-center gap-3 rounded-sm text-base hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-ring">{intro.contactAction}<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></a>
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        <span>{copy.textLanguages}</span><span>{copy.callLanguages}</span>
      </div>
      <aside className="mt-10 flex flex-wrap items-start gap-5 rounded-xl border border-white/15 bg-white/[0.035] p-5 sm:p-6" aria-labelledby="advisor-heading">
        <Image src="/images/jacky-avatar.webp" alt="Jacky" width={80} height={80} className="size-16 shrink-0 rounded-full border border-white/20 object-contain p-1 sm:size-20" />
        <div className="min-w-[min(100%,12rem)] flex-1">
          <h2 id="advisor-heading" className="text-lg font-semibold tracking-tight">{intro.profileTitle}</h2>
          <p className="mt-2 text-sm leading-[1.85] text-muted-foreground sm:text-base">{copy.description}</p>
          <Link href={`/?lang=${language}#experience`} className="mt-3 inline-flex items-center gap-2 rounded-sm text-sm hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-ring">{intro.profileAction}<ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </aside>
    </section>
  );
}
