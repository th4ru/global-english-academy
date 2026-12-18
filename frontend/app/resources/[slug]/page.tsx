import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpen, Check } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { getResources } from "@/lib/api";

export async function generateStaticParams() {
  const resources = await getResources();
  return resources.guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resources = await getResources();
  const guide = resources.guides.find((item) => item.slug === slug);
  if (!guide) return { title: "Guide not found" };
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/resources/${guide.slug}` },
  };
}

function toId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resources = await getResources();
  const guide = resources.guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const otherGuides = resources.guides.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <div className="no-print">
        <PageHero
          eyebrow={`${guide.category} · Free guide`}
          title={guide.title}
          description={guide.summary}
        >
          <div className="flex flex-wrap items-center gap-4">
            <PrintButton />
            <p className="text-[0.74rem] font-semibold text-ink-soft">
              {guide.audience} · {guide.readTime}
            </p>
          </div>
        </PageHero>
      </div>

      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_19rem] lg:items-start lg:gap-14">
          <article className="print-clean">
            <Link
              href="/resources"
              className="no-print inline-flex items-center gap-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-moss transition hover:text-spruce"
            >
              <ArrowRight className="h-3.5 w-3.5 rotate-180" />
              All student resources
            </Link>

            <div className="prose-gea mt-6">
              {guide.sections.map((section) => (
                <section key={section.heading} id={toId(section.heading)}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                  {"bullets" in section && section.bullets ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            {"weeks" in guide && guide.weeks ? (
              <div className="mt-10 grid gap-4">
                {guide.weeks.map((week) => (
                  <section key={week.label} className="rounded-2xl border border-spruce/10 bg-paper p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold">
                        {week.label}
                      </p>
                      <h2 className="font-display text-[1.25rem] font-medium text-spruce">
                        {week.title}
                      </h2>
                    </div>
                    <ul className="mt-4 grid gap-2">
                      {week.tasks.map((task) => (
                        <li key={task} className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink-soft">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : null}

            <div className="mt-10 rounded-2xl border border-gold/30 bg-gold-light/35 p-6">
              <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7a5312]">
                Make it personal
              </p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                A guide can give you a routine, but a teacher can tell you what <em>you</em> need
                next. Book a free placement test and bring this guide with your questions.
              </p>
              <Link href="/fees#register" className="btn btn-primary btn-sm mt-4">
                Book a placement test
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>

          <aside className="no-print grid gap-4 lg:sticky lg:top-28">
            <nav className="rounded-2xl border border-spruce/10 bg-paper p-5" aria-label="Guide contents">
              <p className="flex items-center gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-moss">
                <BookOpen className="h-4 w-4" />
                In this guide
              </p>
              <ul className="mt-3 grid gap-2">
                {guide.sections.map((section) => (
                  <li key={section.heading}>
                    <a
                      href={`#${toId(section.heading)}`}
                      className="text-[0.8rem] font-semibold text-ink-soft transition hover:text-spruce"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rounded-2xl bg-spruce p-5 text-cream">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold">
                Learn with us
              </p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-cream/65">
                Small classes for ages 4 to adult, in Riverside. Start with a free, no-obligation
                placement test.
              </p>
              <Link href="/courses" className="btn btn-gold btn-sm mt-4 w-full">
                Explore courses
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-spruce/10 bg-paper p-5">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-moss">
                More guides
              </p>
              <ul className="mt-3 grid gap-3">
                {otherGuides.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/resources/${item.slug}`}
                      className="group flex items-start justify-between gap-3"
                    >
                      <span className="text-[0.8rem] font-semibold leading-snug text-ink-soft transition group-hover:text-spruce">
                        {item.title}
                      </span>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-spruce/30 transition group-hover:text-spruce" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className="flex items-start gap-2 px-1 text-[0.68rem] leading-relaxed text-ink-soft">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-moss" />
              Written by our teaching team and reviewed each academic year.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
