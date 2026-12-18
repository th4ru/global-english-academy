import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Sparkle } from "@/components/icons";
import { CtaBand, PageHero, ProgrammeCard, SectionHeading } from "@/components/ui";
import { getFees, getProgrammes } from "@/lib/api";
import { formatFee } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our courses",
  description:
    "Explore five English programmes at Global English Academy: Early English (4–7), Primary (7–11), Lower Secondary (11–14), Secondary & Exam Preparation (14–18) and Adult English (18+).",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  const [programmes, fees] = await Promise.all([getProgrammes(), getFees()]);

  return (
    <>
      <PageHero
        eyebrow="Our courses"
        title={
          <>
            A programme for every
            <br />
            <span className="italic text-moss">stage of the journey.</span>
          </>
        }
        description="Five connected pathways, one teaching philosophy. Every learner starts with a free placement test and a clear plan — then joins a small group built around their level and goals."
        aside={
          <div className="rounded-3xl border border-gold/30 bg-gold-light/50 p-6">
            <Sparkle className="h-6 w-6 text-[#9a6b16]" />
            <p className="mt-3 font-display text-[1.35rem] font-medium leading-tight text-spruce">
              Not sure where to start?
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">
              Tell us the learner&apos;s age and experience. We will recommend the right programme
              and level — no obligation.
            </p>
            <Link href="/fees#register" className="btn btn-primary btn-sm mt-5 w-full">
              Book a placement test
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#programmes" className="btn btn-primary">
            Browse programmes
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/timetables" className="btn btn-outline">
            See timetables
          </Link>
        </div>
      </PageHero>

      <section id="programmes" className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Choose your pathway"
          title="Five programmes, ages 4 to adult."
          description="Each programme has its own levels, outcomes and curriculum — but the same promise: small groups, expert teaching and progress you can see."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {programmes.map((programme, index) => (
            <div key={programme.slug} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <ProgrammeCard programme={programme} index={index} />
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="overflow-hidden rounded-3xl border border-spruce/10 bg-paper">
          <div className="flex flex-col gap-2 border-b border-spruce/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-[1.5rem] font-medium text-spruce">At a glance</h2>
              <p className="mt-1 text-[0.8rem] text-ink-soft">
                Fees shown per 12-week term. Annual plans save 5%.
              </p>
            </div>
            <Link href="/fees" className="text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-spruce underline decoration-gold decoration-2 underline-offset-4">
              Full fee information
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] text-left text-[0.84rem]">
              <thead>
                <tr className="bg-cream/70 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-moss">
                  <th scope="col" className="px-6 py-3">Programme</th>
                  <th scope="col" className="px-4 py-3">Ages</th>
                  <th scope="col" className="px-4 py-3">Lessons</th>
                  <th scope="col" className="px-4 py-3">Group size</th>
                  <th scope="col" className="px-4 py-3">Per term</th>
                  <th scope="col" className="px-6 py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-spruce/8">
                {programmes.map((programme) => (
                  <tr key={programme.slug} className="transition hover:bg-cream/40">
                    <th scope="row" className="px-6 py-4 text-left font-display text-[1rem] font-medium text-spruce">
                      {programme.name}
                    </th>
                    <td className="px-4 py-4 text-ink-soft">{programme.ages}</td>
                    <td className="px-4 py-4 text-ink-soft">{programme.lessons}</td>
                    <td className="px-4 py-4 text-ink-soft">{programme.classSize}</td>
                    <td className="px-4 py-4 font-extrabold text-spruce">{formatFee(programme.fee)}</td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/courses/${programme.slug}`}
                        className="inline-flex items-center gap-1 text-[0.72rem] font-extrabold text-spruce hover:text-moss"
                      >
                        View
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-sage-light/60">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Included in every course"
            title="More than a weekly lesson."
            description="Every enrolment includes the support around the classroom — because progress happens between lessons too."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {fees.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl border border-spruce/10 bg-paper/70 p-4 text-[0.84rem] leading-relaxed text-ink-soft">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-light text-spruce">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <CtaBand
          eyebrow="Ready when you are"
          title={
            <>
              Find the right class
              <br />
              <span className="italic text-gold">for this term.</span>
            </>
          }
          description="Spring 2027 places are open. Register your interest and we will arrange a free placement test within the week."
          primary={{ label: "Register your interest", href: "/fees#register" }}
          secondary={{ label: "See class times", href: "/timetables" }}
        />
      </div>
    </>
  );
}
