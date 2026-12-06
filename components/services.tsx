"use client";

import Link from "next/link";
import { ArrowUpRight, FileSearch, MessageSquare } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";
import { procurementServiceName, serviceCopy } from "@/lib/service-copy";

export function Services() {
  const { language } = useLanguage();
  const copy = serviceCopy[language];
  const services = [
    { title: procurementServiceName, copy: copy.procurement, Icon: FileSearch, href: "https://nyusatsuneko.jp/", external: true },
    { title: "Technical Advisory", copy: copy.advisory, Icon: MessageSquare, href: `/support?lang=${language}`, external: false },
  ];

  return (
    <section id="services" aria-labelledby="services-heading" className="px-4 pb-10 md:px-0 md:pb-12">
      {/* Keep existing homepage links to the advisory plans useful. */}
      <div id="support-plans" className="mx-auto max-w-3xl scroll-mt-8">
        <h2 id="services-heading" className="text-xl font-semibold tracking-tight">{copy.title}</h2>
        <p className="mt-3 text-base leading-[1.8] text-muted-foreground">{copy.description}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {services.map(({ title, copy: service, Icon, href, external }) => (
            <article key={title} className={`flex min-w-0 flex-col rounded-xl border p-6 ${external ? "border-white/20 bg-white/[0.035]" : "border-white/15"}`}>
              <div className="mb-6 flex items-center justify-between gap-3 text-sm text-muted-foreground">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-foreground"><Icon className="size-5" aria-hidden="true" /></span>
                <span>{service.label}</span>
              </div>
              <h3 className="text-2xl font-semibold leading-snug tracking-tight">{title}</h3>
              <p className="mt-3 text-base leading-[1.7] text-foreground/90">{service.subtitle}</p>
              <p className="mb-6 mt-3 text-sm leading-[1.85] text-muted-foreground">{service.description}</p>
              <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="mt-auto flex items-center justify-between gap-4 border-t border-white/15 pt-4 text-base hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-ring">
                <span>{service.action}</span><ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
