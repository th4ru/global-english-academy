import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Download, Sparkle } from "@/components/icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { LevelCheck } from "@/components/level-check";
import { getResources } from "@/lib/api";

export const metadata: Metadata = {
  title: "Student resources",
  description:
    "Free study guides, a quick English level check and trusted practice links for Global English Academy learners and families.",
  alternates: { canonical: "/resources" },
};

const accentStyles: Record<string, string> = {
  gold: "bg-gold-light text-[#7a5312]",
  moss: "bg-sage-light text-moss",
  clay: "bg-clay-light text-[#8d4428]",
  sky: "bg-sky-light text-[#3d6477]",
};

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <>
      <PageHero
        eyebrow="Student resources"
        title={
          <>
            Keep learning
            <br />
            <span className="italic text-moss">between lessons.</span>
          </>
        }
        description={resources.intro}
        aside={
          <div className="rounded-3xl border border-spruce/10 bg-paper p-6 shadow-card">
            <BookOpen className="h-6 w-6 text-gold" />
            <p className="mt-3 font-display text-[1.35rem] font-medium leading-tight text-spruce">
              Not sure what to practise?
            </p>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-soft">
              Your teacher can point you to the right guide and set a weekly focus in class. Ask
              them at your next lesson, or send us a message.
            </p>
            <Link href="/contact" className="btn btn-outline btn-sm mt-5 w-full">
              Ask a teacher
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Quick check"
          title="Where are you right now?"
          description="Try our eight-question level check. It is a friendly indication of your grammar range — not a formal assessment, and not a label."
        />
        <div className="mt-9">
          <LevelCheck />
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-sage-light/50">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Free guides"
              title="Practical help, written by teachers."
              description="Four guides we actually use with our own learners. Read online or print a copy for the fridge."
            />
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-spruce/15 bg-paper px-3.5 py-2 text-[0.68rem] font-bold text-ink-soft">
              <Download className="h-3.5 w-3.5 text-moss" />
              Print-friendly
            </span>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {resources.guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/resources/${guide.slug}`}
                className="group card card-lift flex flex-col p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`rounded-full px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] ${
                      accentStyles[guide.accent] ?? accentStyles.moss
                    }`}
                  >
                    {guide.category}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-spruce/30 transition group-hover:text-spruce" />
                </div>
                <h2 className="mt-4 font-display text-[1.45rem] font-medium leading-tight text-spruce">
                  {guide.title}
                </h2>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">{guide.summary}</p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-spruce/15 pt-4 mt-5">
                  <span className="text-[0.68rem] font-semibold text-ink-soft">
                    {guide.audience} · {guide.readTime}
                  </span>
                  <span className="flex items-center gap-1.5 text-[0.72rem] font-extrabold text-spruce">
                    Read guide
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Trusted links"
          title="Good places to practise."
          description="We have checked these sites ourselves. A little time with one of them each week is worth more than a folder of untouched worksheets."
        />
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded-2xl border border-spruce/10 bg-paper p-5 transition hover:border-spruce/25 hover:shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-cream px-2.5 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.1em] text-moss">
                  {link.tag}
                </span>
                <ArrowUpRight className="h-4 w-4 text-spruce/30 transition group-hover:text-spruce" />
              </div>
              <h2 className="mt-3 font-display text-[1.15rem] font-medium text-spruce">{link.title}</h2>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-soft">{link.description}</p>
            </a>
          ))}
        </div>
        <p className="mt-5 flex items-start gap-2 text-[0.74rem] leading-relaxed text-ink-soft">
          <Sparkle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          External sites have their own privacy policies. We do not control their content or ads.
        </p>
      </section>

      <CtaBand
        title={
          <>
            A guide is a start.
            <br />
            <span className="italic text-gold">A teacher makes it stick.</span>
          </>
        }
        description="Bring your questions and your notebook to a free placement test. We will build a practice plan around you."
        primary={{ label: "Book a placement test", href: "/fees#register" }}
        secondary={{ label: "Contact the team", href: "/contact" }}
      />
    </>
  );
}
