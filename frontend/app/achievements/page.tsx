import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Quote, Star } from "@/components/icons";
import { Laurel } from "@/components/art";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { getAchievements } from "@/lib/api";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Global English Academy results 2026: GCSE English Language, Cambridge B2 First and C1 Advanced, IELTS and Trinity GESE outcomes, plus learner stories and highlights.",
  alternates: { canonical: "/achievements" },
};

export default async function AchievementsPage() {
  const achievements = await getAchievements();

  return (
    <>
      <PageHero
        eyebrow="Achievements"
        title={
          <>
            Results with a
            <br />
            <span className="italic text-moss">story behind them.</span>
          </>
        }
        description={achievements.intro}
        aside={
          <div className="rounded-3xl border border-gold/30 bg-gold-light/40 p-6 text-center">
            <Laurel className="mx-auto h-16 w-24 text-[#9a6b16]" />
            <p className="mt-2 font-display text-[2.6rem] font-medium leading-none text-spruce">96%</p>
            <p className="mt-2 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#7a5312]">
              Exam pass rate 2026
            </p>
            <p className="mt-2 text-[0.75rem] leading-relaxed text-ink-soft">
              Across 74 GCSE, Cambridge and IELTS candidates.
            </p>
          </div>
        }
      />

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-spruce/10 bg-paper p-6">
              <p className="font-display text-[2.5rem] font-medium leading-none tracking-[-0.02em] text-spruce">
                {stat.value}
              </p>
              <p className="mt-3 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-moss">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[0.74rem] leading-snug text-ink-soft">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-paper/60">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Summer 2026 results"
            title="The numbers, in full."
            description="Every figure below is based on candidates who completed our preparation course and sat the examination in the 2025–26 academic year."
          />
          <div className="mt-9 overflow-hidden rounded-3xl border border-spruce/10 bg-paper">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[42rem] text-left text-[0.86rem]">
                <thead>
                  <tr className="bg-cream/80 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-moss">
                    <th scope="col" className="px-6 py-4">Examination</th>
                    <th scope="col" className="px-4 py-4">Board</th>
                    <th scope="col" className="px-4 py-4">Measure</th>
                    <th scope="col" className="px-4 py-4">Result</th>
                    <th scope="col" className="px-6 py-4">Cohort</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-spruce/8">
                  {achievements.results.map((result) => (
                    <tr key={`${result.exam}-${result.metric}`} className="transition hover:bg-cream/40">
                      <th scope="row" className="px-6 py-4 text-left font-display text-[1rem] font-medium text-spruce">
                        {result.exam}
                      </th>
                      <td className="px-4 py-4 text-[0.78rem] text-ink-soft">{result.board}</td>
                      <td className="px-4 py-4 text-[0.8rem] text-ink-soft">{result.metric}</td>
                      <td className="px-4 py-4">
                        <span className="font-display text-[1.4rem] font-medium text-spruce">
                          {result.value}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[0.78rem] text-ink-soft">{result.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-spruce/10 bg-cream/40 px-6 py-4 text-[0.72rem] leading-relaxed text-ink-soft">
              {achievements.note}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Learner stories"
          title="What the certificates do not say."
          description="Behind every grade is a person who decided to try. These are three of the stories we will remember from 2026."
        />
        <div className="mt-9 grid gap-4 lg:grid-cols-3">
          {achievements.stories.map((story) => (
            <figure key={story.name} className="flex flex-col rounded-3xl border border-spruce/10 bg-paper p-6">
              <Quote className="h-6 w-9 text-gold/70" />
              <blockquote className="mt-4 flex-1 text-[0.9rem] leading-relaxed text-ink-soft">
                “{story.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-start gap-3 border-t border-dashed border-spruce/15 pt-5">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-[0.7rem] font-extrabold ${
                    story.accent === "clay"
                      ? "bg-clay-light text-[#8d4428]"
                      : story.accent === "sky"
                        ? "bg-sky-light text-[#3d6477]"
                        : "bg-sage-light text-moss"
                  }`}
                >
                  {story.initials}
                </span>
                <div>
                  <p className="text-[0.85rem] font-extrabold text-spruce">{story.name}</p>
                  <p className="mt-0.5 text-[0.7rem] leading-snug text-ink-soft">
                    {story.programme}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] font-bold text-moss">
                    <Award className="h-3.5 w-3.5 text-gold" />
                    {story.result}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="rounded-3xl bg-spruce p-7 text-cream sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-cream/55">Wall of achievement</p>
              <h2 className="mt-4 font-display text-[2rem] font-medium leading-tight sm:text-[2.4rem]">
                Names we are proud to say.
              </h2>
            </div>
            <span className="flex items-center gap-1.5 text-[0.7rem] font-semibold text-cream/50">
              <Star className="h-3.5 w-3.5 text-gold" />
              2025–26 academic year
            </span>
          </div>
          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.wall.map((person) => (
              <li
                key={`${person.name}-${person.achievement}`}
                className="flex items-center gap-3 rounded-xl border border-cream/10 bg-cream/[0.05] px-4 py-3"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 text-[0.6rem] font-extrabold text-gold">
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-[0.8rem] font-bold text-cream">{person.name}</p>
                  <p className="text-[0.66rem] text-cream/50">{person.achievement}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-spruce/10 bg-sage-light/50">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Year highlights"
            title="Moments beyond the grade book."
            description="A few things that made 2026 feel like a year of real growth — for learners, teachers and the whole academy."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {achievements.highlights.map((highlight) => (
              <div key={highlight.title} className="rounded-2xl border border-spruce/10 bg-paper p-6">
                <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold">
                  {highlight.date}
                </p>
                <h3 className="mt-2 font-display text-[1.25rem] font-medium text-spruce">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">{highlight.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/resources" className="btn btn-outline">
              Explore student resources
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/courses/secondary-exam" className="btn btn-primary">
              See exam preparation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <CtaBand
          title={
            <>
              Your result could be
              <br />
              <span className="italic text-gold">next year&apos;s story.</span>
            </>
          }
          description="Start with a free placement test and an honest conversation about the target. We will tell you what is realistic and how we would get there."
          primary={{ label: "Book a placement test", href: "/fees#register" }}
          secondary={{ label: "Read our approach", href: "/about" }}
        />
      </div>
    </>
  );
}
