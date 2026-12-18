import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Quote, Sparkle, ArrowRight, Check } from "@/components/icons";
import { GlobeArt, Seal } from "@/components/art";
import { CtaBand, ProgrammeCard, SectionHeading, Stars, TeacherCard } from "@/components/ui";
import { getAchievements, getHome, getProgrammes, getTeachers, getTimetable } from "@/lib/api";
import type { TimetableEntry } from "@/lib/content";

export const metadata: Metadata = {
  title: "English classes for ages 4 to adult",
  description:
    "Global English Academy in Riverside, London: small-group English classes, GCSE and Cambridge exam preparation, IELTS and adult English. Book a free placement test.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [home, programmes, teachers, timetable, achievements] = await Promise.all([
    getHome(),
    getProgrammes(),
    getTeachers(),
    getTimetable(),
    getAchievements(),
  ]);

  const term = timetable.terms[0];
  const testimonial = home.testimonials[0];
  const featuredClassNames = [
    "Early Readers",
    "Primary Builders",
    "GCSE English Language",
    "Adult General English",
  ];
  const featuredClasses = featuredClassNames
    .map((name) => timetable.entries.find((entry) => entry.className === name))
    .filter((entry): entry is TimetableEntry => Boolean(entry));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 paper-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <div className="pointer-events-none absolute -left-40 top-32 h-96 w-96 rounded-full bg-sage/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

        <div className="container-page relative grid gap-14 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pb-20 lg:pt-16">
          <div className="relative z-10">
            <p className="eyebrow">{home.eyebrow}</p>
            <h1 className="mt-5 font-display text-[3rem] font-medium leading-[0.98] tracking-[-0.038em] text-spruce sm:text-[4.2rem] xl:text-[4.65rem]">
              <span className="block">{home.title[0]}</span>
              <span className="block italic text-moss">{home.title[1]}</span>
              <span className="relative mt-1 inline-block">
                {home.title[2]}
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-[65%] text-gold"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9C70 3 150 2 298 6"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-[1.02rem] leading-relaxed text-ink-soft sm:text-[1.08rem]">
              {home.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={home.primaryCta.href} className="btn btn-primary">
                {home.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={home.secondaryCta.href} className="btn btn-outline">
                {home.secondaryCta.label}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {[
                  { initials: "AO", color: "bg-gold-light text-[#7a5312]" },
                  { initials: "PR", color: "bg-sage text-spruce" },
                  { initials: "JH", color: "bg-clay-light text-[#8d4428]" },
                  { initials: "SM", color: "bg-sky-light text-[#3d6477]" },
                ].map((avatar) => (
                  <span
                    key={avatar.initials}
                    className={`grid h-9 w-9 place-items-center rounded-full border-2 border-cream text-[0.62rem] font-extrabold ${avatar.color}`}
                  >
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <div>
                <Stars className="h-3.5 w-3.5" />
                <p className="mt-1 text-[0.72rem] font-semibold text-ink-soft">{home.trustLine}</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[470px] lg:mr-1">
            <div className="relative overflow-hidden rounded-t-[14rem] rounded-b-[2rem] border border-cream/10 bg-spruce px-7 pb-7 pt-12 shadow-soft sm:px-9 sm:pt-14">
              <GlobeArt className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[440px] -translate-x-1/2 text-cream opacity-45" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-3 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-cream/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {term.status} · {term.name}
                </span>
                <p className="mt-20 font-display text-[2.3rem] font-medium leading-[1.04] tracking-[-0.02em] text-cream sm:text-[2.6rem]">
                  Your voice,
                  <br />
                  in every room.
                </p>
                <p className="mt-3 max-w-xs text-[0.86rem] leading-relaxed text-cream/65">
                  Small classes where everyone speaks, everyone is heard, and progress is
                  noticed.
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {["Speak", "Read", "Write", "Belong"].map((word) => (
                    <span
                      key={word}
                      className="rounded-full border border-cream/15 px-3 py-1 text-[0.68rem] font-semibold text-cream/75"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-8 rounded-2xl border border-cream/15 bg-cream/10 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3 text-cream">
                  <div>
                    <p className="text-[0.58rem] font-bold uppercase tracking-[0.16em] text-cream/55">
                      Next term starts
                    </p>
                    <p className="mt-1 font-display text-[1.3rem] leading-none">{term.starts}</p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream/10 text-gold">
                    <Calendar className="h-4.5 w-4.5" />
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-cream/10 pt-3 text-[0.66rem] text-cream/55">
                  <span>Enrol by {term.enrolBy}</span>
                  <span className="font-extrabold text-gold">Places open</span>
                </div>
              </div>
            </div>

            <div className="absolute -left-5 bottom-16 hidden w-44 -rotate-3 rounded-2xl border border-spruce/10 bg-paper p-4 shadow-card sm:block">
              <Sparkle className="h-5 w-5 text-gold" />
              <p className="mt-2 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-moss">
                Free placement test
              </p>
              <p className="mt-1 font-display text-lg leading-tight text-spruce">
                20 minutes.
                <br />
                No obligation.
              </p>
            </div>

            <Seal className="absolute -right-4 -top-3 h-24 w-24 sm:h-28 sm:w-28" />
          </div>
        </div>

        <div className="relative border-y border-spruce/10 bg-paper/70">
          <div className="container-page flex flex-col items-center gap-2 py-3.5 text-center sm:flex-row sm:justify-center sm:gap-4">
            <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-moss">
              We prepare learners for
            </span>
            <p className="text-[0.72rem] font-semibold text-ink-soft sm:text-[0.78rem]">
              {home.examLine}
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-page py-10 sm:py-12">
        <div className="grid grid-cols-2 gap-y-8 rounded-3xl border border-spruce/10 bg-paper px-5 py-8 shadow-card sm:grid-cols-4 sm:divide-x sm:divide-spruce/10 sm:px-6">
          {home.stats.map((stat) => (
            <div key={stat.label} className="px-2 text-center sm:px-5">
              <p className="font-display text-[2.2rem] font-medium leading-none tracking-[-0.02em] text-spruce sm:text-[2.5rem]">
                {stat.value}
              </p>
              <p className="mx-auto mt-2 max-w-[11rem] text-[0.7rem] font-semibold leading-snug text-ink-soft">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Programmes */}
      <section id="courses" className="container-page scroll-mt-28 pb-20 pt-6 sm:pb-24" data-reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our programmes"
            title="Five pathways. One clear purpose."
            description="From a child's first storybook to an adult's next career move, every programme is built around confidence, clear goals and real progress."
          />
          <Link
            href="/courses"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.78rem] font-extrabold uppercase tracking-[0.12em] text-spruce transition hover:text-moss"
          >
            Compare all courses
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {programmes.map((programme, index) => (
            <div
              key={programme.slug}
              className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <ProgrammeCard programme={programme} index={index} />
            </div>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section id="about" className="scroll-mt-28 border-y border-spruce/10 bg-sage-light/60" data-reveal>
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The GEA way"
              title={
                <>
                  Good teaching is
                  <br />
                  <span className="italic text-moss">personal.</span>
                </>
              }
              description="We are not a language factory. Every class is small enough for the teacher to know exactly what each learner needs next — and brave enough to ask them to try."
            />
            <Link href="/about" className="btn btn-outline mt-7">
              More about our approach
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {home.approach.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-spruce/10 bg-paper/80 p-6 transition hover:border-spruce/20 hover:bg-paper"
              >
                <p className="font-display text-[1.65rem] leading-none text-gold">{item.number}</p>
                <h3 className="mt-4 font-display text-[1.2rem] font-medium leading-snug text-spruce">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-soft">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works + testimonial */}
      <section id="getting-started" className="container-page scroll-mt-28 py-20 sm:py-24" data-reveal>
        <SectionHeading
          align="center"
          eyebrow="Getting started"
          title="Three steps to the right class."
          description="No lengthy forms, no guesswork. Start with a conversation and a short assessment — then we will recommend a class that genuinely fits."
        />

        <div className="relative mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
          <div
            className="pointer-events-none absolute left-[17%] right-[17%] top-7 hidden border-t border-dashed border-spruce/25 lg:block"
            aria-hidden="true"
          />
          {home.steps.map((step) => (
            <div key={step.number} className="relative text-center">
              <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold-light font-display text-xl text-spruce">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-[1.3rem] font-medium text-spruce">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-[0.86rem] leading-relaxed text-ink-soft">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
          <figure className="relative overflow-hidden rounded-3xl border border-spruce/10 bg-paper p-7 shadow-card sm:p-10">
            <Quote className="h-8 w-12 text-gold/70" />
            <blockquote className="mt-5 max-w-3xl font-display text-[1.45rem] font-medium leading-[1.35] tracking-[-0.01em] text-spruce sm:text-[1.7rem]">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="mt-7 flex flex-wrap items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-sage text-[0.72rem] font-extrabold text-spruce">
                {testimonial.initials}
              </span>
              <div>
                <p className="text-sm font-extrabold text-spruce">{testimonial.name}</p>
                <p className="text-[0.72rem] text-ink-soft">
                  {testimonial.role} · {testimonial.programme}
                </p>
              </div>
              <span className="ml-auto hidden sm:block">
                <Stars />
              </span>
            </figcaption>
            <div className="absolute -bottom-10 -right-8 h-36 w-36 rounded-full border border-gold/20" />
            <div className="absolute -bottom-16 -right-14 h-48 w-48 rounded-full border border-gold/10" />
          </figure>

          <aside className="flex flex-col justify-between rounded-3xl bg-spruce p-7 text-cream">
            <div>
              <p className="eyebrow text-cream/55">Free placement test</p>
              <p className="mt-4 font-display text-[1.7rem] font-medium leading-tight">
                20 minutes.
                <br />A real conversation.
              </p>
              <p className="mt-3 text-[0.84rem] leading-relaxed text-cream/65">
                A relaxed assessment for the learner, a clear recommendation for you. No
                obligation to enrol.
              </p>
            </div>
            <Link href="/fees#register" className="btn btn-gold mt-7 w-full">
              Book your test
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </section>

      {/* Timetable */}
      <section id="timetables" className="relative scroll-mt-28 overflow-hidden bg-spruce text-cream" data-reveal>
        <GlobeArt className="pointer-events-none absolute -right-48 -top-48 h-[600px] w-[600px] text-cream opacity-[0.08]" />
        <div className="container-page relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="Timetables"
              title={
                <>
                  A timetable that fits
                  <br />
                  <span className="italic text-gold">real life.</span>
                </>
              }
              description="Weekday evenings, Saturday mornings and adult-only slots. Twelve teaching weeks, capped groups and a teacher who knows your name."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/timetables" className="btn btn-gold">
                See full timetables
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/fees#register" className="btn btn-ghost-light">
                Register for {term.name}
              </Link>
            </div>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-4 border-t border-cream/10 pt-6 text-[0.78rem]">
              <div>
                <p className="text-cream/45">Term dates</p>
                <p className="mt-1 font-bold text-cream/85">{term.starts}</p>
                <p className="text-cream/60">to {term.ends}</p>
              </div>
              <div>
                <p className="text-cream/45">Enrolment deadline</p>
                <p className="mt-1 font-bold text-cream/85">{term.enrolBy}</p>
                <p className="text-gold">{term.status}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-cream/12 bg-cream/[0.06] p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-cream/10 pb-4">
              <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-cream/55">
                Featured classes
              </p>
              <span className="rounded-full bg-gold/15 px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-gold">
                {term.weeks}
              </span>
            </div>
            <ul>
              {featuredClasses.map((entry) => (
                <li
                  key={`${entry.className}-${entry.day}`}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/10 py-4 last:border-b-0"
                >
                  <div>
                    <p className="font-display text-[1.15rem] text-cream">{entry.className}</p>
                    <p className="mt-0.5 text-[0.7rem] text-cream/50">
                      Ages {entry.ages} · {entry.teacher}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[0.78rem] font-extrabold text-gold">{entry.time}</p>
                    <p className="text-[0.66rem] text-cream/50">
                      {entry.day} · {entry.room}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-[0.7rem] text-cream/50">
              <Check className="h-3.5 w-3.5 text-gold" />
              All groups capped at eight learners (six in Early English).
            </p>
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section id="teachers" className="container-page scroll-mt-28 py-20 sm:py-24" data-reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Meet our teachers"
            title="People who teach the person, not the level."
            description="Qualified, curious and genuinely invested in the learners in front of them. Every teacher holds a recognised qualification and an enhanced DBS check."
          />
          <Link
            href="/teachers"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.78rem] font-extrabold uppercase tracking-[0.12em] text-spruce transition hover:text-moss"
          >
            Meet the whole team
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {teachers.slice(0, 3).map((teacher) => (
            <TeacherCard key={teacher.name} teacher={teacher} />
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="container-page scroll-mt-28 pb-20 sm:pb-24" data-reveal>
        <div className="grid gap-10 rounded-[2rem] border border-spruce/10 bg-paper p-7 shadow-card sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-12">
          <div>
            <SectionHeading
              eyebrow="Achievements 2026"
              title={
                <>
                  Progress you can
                  <br />
                  <span className="italic text-moss">point to.</span>
                </>
              }
              description={achievements.intro}
            />
            <Link href="/achievements" className="btn btn-outline mt-7">
              Explore our results
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-spruce/10 bg-spruce/10">
            {achievements.stats.map((stat) => (
              <div key={stat.label} className="bg-paper p-5 sm:p-6">
                <p className="font-display text-[2rem] font-medium leading-none text-spruce sm:text-[2.4rem]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-moss">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-[0.7rem] leading-snug text-ink-soft">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            The right next step is
            <br />
            <span className="italic text-gold">closer than you think.</span>
          </>
        }
        description="Book a free placement test, meet the team and see the classrooms. We will help you choose the programme, level and timetable that fit."
        primary={{ label: "Book a free placement test", href: "/fees#register" }}
        secondary={{ label: "Ask us a question", href: "/contact" }}
      />
    </>
  );
}
