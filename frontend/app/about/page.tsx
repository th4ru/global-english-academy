import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Quote, Sparkle } from "@/components/icons";
import { GlobeArt } from "@/components/art";
import { CtaBand, PageHero, Pill, SectionHeading } from "@/components/ui";
import { getAbout, getSite } from "@/lib/api";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Meet Global English Academy: an independent English academy in Riverside, London, teaching learners aged 4 to adult since 2012. Small classes, expert teachers, clear progress.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [about, site] = await Promise.all([getAbout(), getSite()]);

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        description={about.intro}
      >
        <div className="flex flex-wrap gap-2">
          <Pill>Founded {site.founded}</Pill>
          <Pill>Riverside, London</Pill>
          <Pill>Independent academy</Pill>
          <Pill>8 teachers</Pill>
        </div>
      </PageHero>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Our story" title="Built on a simple belief." />
            <div className="mt-6 grid gap-5">
              {about.story.map((paragraph) => (
                <p key={paragraph.slice(0, 30)} className="text-[0.98rem] leading-[1.8] text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 rounded-2xl border border-gold/30 bg-gold-light/40 p-6 sm:grid-cols-[auto_1fr] sm:items-center">
              <Sparkle className="h-7 w-7 text-[#9a6b16]" />
              <div>
                <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-[#7a5312]">
                  Our mission
                </p>
                <p className="mt-1 font-display text-[1.25rem] leading-snug text-spruce">
                  {about.mission}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <figure className="relative overflow-hidden rounded-3xl bg-spruce p-7 text-cream shadow-soft sm:p-8">
              <GlobeArt className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 text-cream opacity-20" />
              <Quote className="relative h-7 w-10 text-gold/80" />
              <blockquote className="relative mt-5 font-display text-[1.5rem] font-medium leading-[1.4] tracking-[-0.01em]">
                “{about.founderQuote.quote}”
              </blockquote>
              <figcaption className="relative mt-6 flex items-center gap-3 border-t border-cream/10 pt-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-[0.72rem] font-extrabold text-spruce-dark">
                  AO
                </span>
                <div>
                  <p className="text-sm font-extrabold">{about.founderQuote.name}</p>
                  <p className="text-[0.72rem] text-cream/55">{about.founderQuote.role}</p>
                </div>
              </figcaption>
            </figure>

            <div className="mt-5 rounded-2xl border border-spruce/10 bg-paper p-6">
              <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-moss">
                Visit the academy
              </p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.city} {site.address.postcode}
              </p>
              <Link href="/contact" className="btn btn-outline btn-sm mt-4">
                Get directions
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-sage-light/60">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four values, visible in every classroom."
            description="These are not posters on a wall. They shape how we plan lessons, give feedback and talk to families."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {about.values.map((value, index) => (
              <div key={value.title} className="rounded-2xl border border-spruce/10 bg-paper p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-[1.35rem] font-medium text-spruce">{value.title}</h3>
                  <span className="font-display text-[1.6rem] leading-none text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-soft">{value.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our story so far"
              title={
                <>
                  Fourteen years,
                  <br />
                  <span className="italic text-moss">one classroom at a time.</span>
                </>
              }
              description="A few of the moments that made us the academy we are today."
            />
          </div>
          <ol className="relative grid gap-7 border-l border-dashed border-spruce/20 pl-7 sm:pl-9">
            {about.timeline.map((item) => (
              <li key={item.year} className="relative">
                <span className="absolute -left-[2.35rem] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-gold bg-cream sm:-left-[2.85rem]" />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-[1.5rem] font-medium leading-none text-gold">
                    {item.year}
                  </span>
                  <h3 className="font-display text-[1.2rem] font-medium text-spruce">{item.title}</h3>
                </div>
                <p className="mt-1.5 max-w-xl text-[0.88rem] leading-relaxed text-ink-soft">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-spruce/10 bg-paper p-7 sm:p-9">
            <SectionHeading
              eyebrow="Our home"
              title="A place designed for learning."
              description="Five studios, a small library and a corner for parents — everything we need, nothing we do not."
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {about.facilities.map((facility) => (
                <li key={facility} className="flex items-start gap-2.5 text-[0.86rem] text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                  {facility}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-spruce p-7 text-cream sm:p-9">
            <p className="eyebrow text-cream/55">Our commitments</p>
            <h2 className="mt-4 font-display text-[1.9rem] font-medium leading-tight">
              What you can expect from us.
            </h2>
            <ul className="mt-6 grid gap-3">
              {about.commitments.map((commitment) => (
                <li key={commitment} className="flex items-start gap-3 border-b border-cream/10 pb-3 text-[0.88rem] text-cream/75 last:border-b-0 last:pb-0">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {commitment}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Come and see
            <br />
            <span className="italic text-gold">the difference.</span>
          </>
        }
        description="Book a free placement test or a tour of the academy. Meet a teacher, see a classroom and ask us anything."
        primary={{ label: "Book a placement test", href: "/fees#register" }}
        secondary={{ label: "Contact the team", href: "/contact" }}
      />
    </>
  );
}
