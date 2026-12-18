import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock, Users, Calendar, BookOpen } from "@/components/icons";
import { CheckList, CtaBand, FaqList, PageHero, Pill, SectionHeading, Stars } from "@/components/ui";
import { getProgramme, getProgrammes, getTeachers } from "@/lib/api";
import { formatFee } from "@/lib/content";

export async function generateStaticParams() {
  const programmes = await getProgrammes();
  return programmes.map((programme) => ({ slug: programme.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = await getProgramme(slug);
  if (!programme) return { title: "Programme not found" };
  return {
    title: programme.name,
    description: `${programme.tagline} ${programme.summary} Ages ${programme.ages}.`,
    alternates: { canonical: `/courses/${programme.slug}` },
  };
}

export default async function ProgrammePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [programme, programmes, teachers] = await Promise.all([
    getProgramme(slug),
    getProgrammes(),
    getTeachers(),
  ]);

  if (!programme) {
    return (
      <div className="container-page py-24 text-center">
        <p className="eyebrow justify-center">Not found</p>
        <h1 className="mt-4 font-display text-4xl text-spruce">That programme does not exist.</h1>
        <Link href="/courses" className="btn btn-primary mt-6">
          Browse all courses
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const teacherNamesByProgramme: Record<string, string[]> = {
    "early-english": ["Priya Raman", "Mei-Ling Chen"],
    "primary-english": ["Daniel Whitmore", "Mei-Ling Chen"],
    "lower-secondary": ["Lucas Ferreira", "Amara Okafor"],
    "secondary-exam": ["James Holloway", "Amara Okafor"],
    "adult-english": ["Sofia Marchetti", "Amara Okafor"],
  };
  const teacherCards = (teacherNamesByProgramme[programme.slug] ?? [])
    .map((name) => teachers.find((teacher) => teacher.name === name))
    .filter((teacher): teacher is (typeof teachers)[number] => Boolean(teacher));
  const otherProgrammes = programmes.filter((item) => item.slug !== programme.slug).slice(0, 3);
  const faqs = [...programme.faqs];

  return (
    <>
      <section className="relative overflow-hidden border-b border-spruce/10 bg-[radial-gradient(circle_at_85%_-10%,rgba(227,166,60,0.16),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(220,231,217,0.65),transparent_55%)]">
        <div className="container-page py-12 sm:py-16">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-moss transition hover:text-spruce"
          >
            <ArrowRight className="h-3.5 w-3.5 rotate-180" />
            All programmes
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-14">
            <div>
              <div className="flex flex-wrap gap-2">
                <Pill>{programme.stage}</Pill>
                <Pill>{programme.ages}</Pill>
                <Pill>{programme.classSize}</Pill>
              </div>
              <h1 className="mt-5 font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.03em] text-spruce sm:text-[3.6rem]">
                {programme.name}
              </h1>
              <p className="mt-3 font-display text-[1.35rem] italic text-moss">{programme.tagline}</p>
              <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-ink-soft">
                {programme.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/fees#register" className="btn btn-primary">
                  Register for this programme
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/timetables" className="btn btn-outline">
                  See class times
                </Link>
              </div>
            </div>

            <aside className="rounded-3xl border border-spruce/10 bg-paper p-6 shadow-card sm:p-7">
              <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-moss">
                Programme at a glance
              </p>
              <dl className="mt-4 grid gap-4 text-[0.84rem]">
                <div className="flex items-start justify-between gap-4 border-b border-spruce/8 pb-3">
                  <dt className="flex items-center gap-2 text-ink-soft">
                    <Calendar className="h-4 w-4 text-gold" /> Ages
                  </dt>
                  <dd className="font-extrabold text-spruce">{programme.ages}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-spruce/8 pb-3">
                  <dt className="flex items-center gap-2 text-ink-soft">
                    <Clock className="h-4 w-4 text-gold" /> Lessons
                  </dt>
                  <dd className="max-w-[10rem] text-right font-semibold text-spruce">
                    {programme.lessons}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-spruce/8 pb-3">
                  <dt className="flex items-center gap-2 text-ink-soft">
                    <Users className="h-4 w-4 text-gold" /> Group size
                  </dt>
                  <dd className="text-right font-semibold text-spruce">{programme.classSize}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-spruce/8 pb-3">
                  <dt className="flex items-center gap-2 text-ink-soft">
                    <BookOpen className="h-4 w-4 text-gold" /> Terms
                  </dt>
                  <dd className="max-w-[10rem] text-right font-semibold text-spruce">
                    {programme.termLength}
                  </dd>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <dt className="text-ink-soft">Fees</dt>
                  <dd className="text-right">
                    <span className="font-display text-[1.7rem] font-medium text-spruce">
                      {formatFee(programme.fee)}
                    </span>
                    <span className="block text-[0.68rem] text-ink-soft">per term</span>
                  </dd>
                </div>
              </dl>
              <div className="mt-5 rounded-xl bg-sage-light/70 px-3.5 py-3">
                <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-moss">
                  Typical timetable
                </p>
                <p className="mt-1 text-[0.8rem] font-semibold text-spruce">{programme.schedule}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="What learners gain"
              title="Outcomes, not just topics."
              description="By the end of a term, learners should be able to do these things — not just recognise them on a worksheet."
            />
            <CheckList items={programme.outcomes} className="mt-7" />
          </div>

          <div className="rounded-3xl border border-spruce/10 bg-paper p-6 sm:p-7">
            <SectionHeading eyebrow="Levels" title="The right starting point." />
            <div className="mt-5 grid gap-2.5">
              {programme.levels.map((level) => (
                <div
                  key={level.name}
                  className="flex items-start justify-between gap-4 rounded-xl border border-spruce/10 px-4 py-3"
                >
                  <div>
                    <p className="text-[0.86rem] font-extrabold text-spruce">{level.name}</p>
                    <p className="mt-0.5 text-[0.74rem] leading-snug text-ink-soft">{level.focus}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-cream px-2.5 py-1 text-[0.62rem] font-extrabold text-moss">
                    {level.ages}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[0.74rem] leading-relaxed text-ink-soft">
              Placement is based on a friendly assessment, not age alone. We will recommend the
              level where a learner will be stretched but supported.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-sage-light/50">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Curriculum"
            title="What a term looks like."
            description="Four connected strands, taught together so that reading feeds writing, and speaking feeds confidence."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {programme.modules.map((module, index) => (
              <div key={module.title} className="rounded-2xl border border-spruce/10 bg-paper p-6">
                <div className="flex items-start justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-light text-[0.72rem] font-extrabold text-[#7a5312]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-1.5 w-12 rounded-full bg-gold/40" />
                </div>
                <h3 className="mt-4 font-display text-[1.25rem] font-medium text-spruce">
                  {module.title}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">{module.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl border border-spruce/10 bg-paper p-7">
            <p className="eyebrow">Assessment</p>
            <h2 className="mt-4 font-display text-[1.5rem] font-medium leading-tight text-spruce">
              Progress you can follow.
            </h2>
            <p className="mt-3 text-[0.87rem] leading-relaxed text-ink-soft">{programme.assessment}</p>
          </div>

          <div className="rounded-3xl border border-spruce/10 bg-paper p-7">
            <p className="eyebrow">Materials</p>
            <h2 className="mt-4 font-display text-[1.5rem] font-medium leading-tight text-spruce">
              Everything included.
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {programme.materials.map((material) => (
                <li key={material} className="flex items-start gap-2.5 text-[0.85rem] text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                  {material}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.75rem] text-ink-soft">
              Plus all core course materials, a termly report and a parent conversation.
            </p>
          </div>

          <div className="rounded-3xl bg-spruce p-7 text-cream">
            <p className="eyebrow text-cream/55">Your teachers</p>
            <div className="mt-4 grid gap-4">
              {teacherCards.map((teacher) => (
                <div key={teacher.name} className="flex items-start gap-3 border-b border-cream/10 pb-4 last:border-b-0 last:pb-0">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream/10 text-[0.68rem] font-extrabold text-gold">
                    {teacher.initials}
                  </span>
                  <div>
                    <p className="text-[0.9rem] font-extrabold text-cream">{teacher.name}</p>
                    <p className="text-[0.72rem] text-cream/55">{teacher.role}</p>
                    <p className="mt-1 text-[0.7rem] text-cream/45">{teacher.qualifications}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/teachers" className="btn btn-ghost-light btn-sm mt-5 w-full">
              Meet the team
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Questions" title="Good to know." />
            <div className="mt-5 flex items-center gap-2">
              <Stars className="h-3.5 w-3.5" />
              <p className="text-[0.74rem] font-semibold text-ink-soft">
                Families rate us 4.9/5 for communication and care.
              </p>
            </div>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="flex flex-col gap-2 border-t border-spruce/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[1.6rem] font-medium text-spruce">Explore other programmes</h2>
          <Link href="/courses" className="inline-flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-spruce hover:text-moss">
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {otherProgrammes.map((other) => (
            <Link
              key={other.slug}
              href={`/courses/${other.slug}`}
              className="group rounded-2xl border border-spruce/10 bg-paper p-5 transition hover:border-spruce/25 hover:shadow-card"
            >
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-moss">
                {other.ages}
              </p>
              <p className="mt-2 font-display text-[1.1rem] font-medium leading-tight text-spruce">
                {other.shortName}
              </p>
              <p className="mt-1.5 flex items-center gap-1 text-[0.7rem] font-bold text-ink-soft transition group-hover:text-spruce">
                View programme
                <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title={
          <>
            Ready to join the
            <br />
            <span className="italic text-gold">{programme.shortName}?</span>
          </>
        }
        description={`Spring 2027 places are open for ages ${programme.ages}. Start with a free placement test and a conversation about the right level.`}
        primary={{ label: "Register your interest", href: "/fees#register" }}
        secondary={{ label: "Ask a question", href: "/contact" }}
      />
    </>
  );
}
