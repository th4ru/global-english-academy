import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "@/components/icons";
import { CtaBand, PageHero, SectionHeading, TeacherCard } from "@/components/ui";
import { getTeachers } from "@/lib/api";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meet our teachers",
  description:
    "Meet the qualified, DBS-checked teachers behind Global English Academy — specialists in early years, primary, secondary, exam preparation and adult English.",
  alternates: { canonical: "/teachers" },
};

export default async function TeachersPage() {
  const teachers = await getTeachers();

  return (
    <>
      <PageHero
        eyebrow="Meet our teachers"
        title={
          <>
            Language teachers.
            <br />
            <span className="italic text-moss">Confidence builders.</span>
          </>
        }
        description="Eight teachers, one shared belief: that the person in front of you matters more than the syllabus. Every teacher here is qualified, DBS checked and genuinely curious about how people learn."
        aside={
          <div className="rounded-3xl border border-spruce/10 bg-paper p-6 shadow-card">
            <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-moss">
              The standard we keep
            </p>
            <ul className="mt-4 grid gap-3">
              {[
                "Recognised teaching qualification (CELTA, DELTA, PGCE or equivalent)",
                "Enhanced DBS check and safeguarding training",
                "Regular observation and professional development",
                "A named teacher for every family",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-ink-soft">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-light text-spruce">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/fees#register" className="btn btn-primary">
            Book a placement test
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/courses" className="btn btn-outline">
            Explore programmes
          </Link>
        </div>
      </PageHero>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="The team"
          title="Meet the people in the room."
          description="Each teacher brings their own specialisms, accents and stories. Click through to a programme to see who might be teaching your class."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.name} teacher={teacher} />
          ))}
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-sage-light/60">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <figure>
            <Quote className="h-8 w-12 text-gold/70" />
            <blockquote className="mt-5 font-display text-[1.7rem] font-medium leading-[1.35] text-spruce sm:text-[2rem]">
              “We hire for warmth and curiosity first, then for qualifications. You can teach a
              technique. You cannot teach someone to care.”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-[0.68rem] font-extrabold text-spruce-dark">
                AO
              </span>
              <div>
                <p className="text-[0.85rem] font-extrabold text-spruce">Amara Okafor</p>
                <p className="text-[0.72rem] text-ink-soft">Founder & Academic Director</p>
              </div>
            </figcaption>
          </figure>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Observed, not assumed",
                detail:
                  "Every teacher is observed each term and given coaching. Good teaching is a practice, not a performance.",
              },
              {
                title: "Same teacher, same term",
                detail:
                  "Your teacher stays with your group for the whole term, so nobody has to start again from zero.",
              },
              {
                title: "Feedback that lands",
                detail:
                  "Teachers write the termly reports themselves. You will never receive a generic template about your child.",
              },
              {
                title: "Real development time",
                detail:
                  "Teachers get paid planning time and a shared library of resources. Preparation is part of the job, not an extra.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-spruce/10 bg-paper p-5">
                <h2 className="font-display text-[1.1rem] font-medium text-spruce">{item.title}</h2>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-ink-soft">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-8 rounded-3xl bg-spruce p-7 text-cream sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="eyebrow text-cream/55">Join the team</p>
            <h2 className="mt-4 font-display text-[2rem] font-medium leading-tight sm:text-[2.4rem]">
              Great teachers, always welcome.
            </h2>
            <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-cream/65">
              We are always glad to meet thoughtful English teachers, especially those with
              experience in early years, exam preparation or adult English. Send us a short note and
              your CV.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${site.email}?subject=Teaching%20with%20Global%20English%20Academy`}
              className="btn btn-gold"
            >
              Introduce yourself
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="text-center text-[0.7rem] text-cream/45">
              {site.email} · We reply to every application.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Better teaching starts
            <br />
            <span className="italic text-gold">with a conversation.</span>
          </>
        }
        description="Book a free placement test and meet the teacher who would be working with you or your child."
        primary={{ label: "Book a placement test", href: "/fees#register" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
