import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Sparkle } from "@/components/icons";
import { FaqList, PageHero, SectionHeading } from "@/components/ui";
import { RegistrationForm } from "@/components/registration-form";
import { getFees, getProgrammes, getSite } from "@/lib/api";
import { formatFee } from "@/lib/content";

export const metadata: Metadata = {
  title: "Fees & registration",
  description:
    "Transparent 2026–27 term fees for every Global English Academy programme, sibling and early-bird discounts, payment plans and the registration form for Spring 2027.",
  alternates: { canonical: "/fees" },
};

export default async function FeesPage() {
  const [fees, programmes, site] = await Promise.all([getFees(), getProgrammes(), getSite()]);

  return (
    <>
      <PageHero
        eyebrow="Fees & registration"
        title={
          <>
            Clear fees.
            <br />
            <span className="italic text-moss">No surprises.</span>
          </>
        }
        description="One term at a time, with materials included and every discount published. Register below to book a free placement test — no payment is taken online."
        aside={
          <div className="rounded-3xl border border-spruce/10 bg-paper p-6 shadow-card">
            <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-moss">
              Spring 2027
            </p>
            <p className="mt-3 font-display text-[1.6rem] font-medium leading-tight text-spruce">
              Enrolment is open.
            </p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">
              Classes start 11 January 2027. Register by 4 January to secure your preferred time.
            </p>
            <Link href="#register" className="btn btn-primary btn-sm mt-5 w-full">
              Go to registration
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <p className="mt-3 text-center text-[0.68rem] text-ink-soft">
              Registration fee {formatFee(fees.registrationFee)} · waived for returning families
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#register" className="btn btn-primary">
            Register your interest
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={`tel:${site.phoneHref}`} className="btn btn-outline">
            Call {site.phone}
          </a>
        </div>
      </PageHero>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="2026–27 fees"
          title="Group programme fees."
          description={fees.perTermNote}
        />
        <div className="mt-9 overflow-hidden rounded-3xl border border-spruce/10 bg-paper">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[46rem] text-left text-[0.86rem]">
              <thead>
                <tr className="bg-cream/80 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-moss">
                  <th scope="col" className="px-6 py-4">Programme</th>
                  <th scope="col" className="px-4 py-4">Ages</th>
                  <th scope="col" className="px-4 py-4">Lessons</th>
                  <th scope="col" className="px-4 py-4">Per term</th>
                  <th scope="col" className="px-4 py-4">Annual plan</th>
                  <th scope="col" className="px-6 py-4 text-right">Choose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-spruce/8">
                {programmes.map((programme) => {
                  const annualSaving = programme.fee * 3 - programme.annualFee;
                  return (
                    <tr key={programme.slug} className="transition hover:bg-cream/40">
                      <th scope="row" className="px-6 py-5 text-left">
                        <span className="block font-display text-[1.05rem] font-medium text-spruce">
                          {programme.name}
                        </span>
                        <span className="mt-0.5 block text-[0.7rem] font-medium text-ink-soft">
                          {programme.classSize}
                        </span>
                      </th>
                      <td className="px-4 py-5 text-ink-soft">{programme.ages}</td>
                      <td className="max-w-[11rem] px-4 py-5 text-[0.8rem] text-ink-soft">
                        {programme.lessons}
                      </td>
                      <td className="px-4 py-5">
                        <span className="font-display text-[1.25rem] font-medium text-spruce">
                          {formatFee(programme.fee)}
                        </span>
                      </td>
                      <td className="px-4 py-5">
                        <span className="font-bold text-spruce">{formatFee(programme.annualFee)}</span>
                        <span className="mt-0.5 block text-[0.68rem] font-semibold text-moss">
                          Save {formatFee(annualSaving)} (5%)
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <Link
                          href={`/courses/${programme.slug}`}
                          className="inline-flex items-center gap-1 text-[0.72rem] font-extrabold text-spruce hover:text-moss"
                        >
                          Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2 border-t border-spruce/10 bg-cream/40 px-6 py-4 text-[0.74rem] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
            <p>
              One-off registration fee: <strong className="text-spruce">{formatFee(fees.registrationFee)}</strong>.
              Includes your placement test and first learning plan.
            </p>
            <p>External exam entries are charged separately.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-sage-light/60">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Ways to pay"
            title="Choose what suits your family."
            description="Fees are per term. There is no joining contract and no hidden admin fee."
          />
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {fees.plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-6 ${
                  index === 1 ? "border-gold/50 bg-gold-light/40" : "border-spruce/10 bg-paper"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[1.2rem] font-medium text-spruce">{plan.name}</h3>
                  <span className="rounded-full bg-paper/80 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-moss">
                    {plan.saving}
                  </span>
                </div>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">{plan.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-spruce/10 bg-paper p-6">
              <h3 className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-moss">
                Included in every enrolment
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {fees.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-spruce/10 bg-paper p-6">
              <h3 className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-moss">
                Charged separately
              </h3>
              <ul className="mt-4 grid gap-2.5">
                {fees.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-clay" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.72rem] leading-relaxed text-ink-soft">
                Private tuition is quoted after a consultation. Exam entry fees depend on the board
                and are paid directly to the exam centre.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Fairer fees"
          title="Support when it matters."
          description="We would rather a learner joined than missed out over timing or circumstance. These discounts are applied automatically when you tell us you qualify."
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {fees.discounts.map((discount) => (
            <div key={discount.title} className="flex gap-4 rounded-2xl border border-spruce/10 bg-paper p-5">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-light text-[#7a5312]">
                <Sparkle className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-[1.1rem] font-medium text-spruce">{discount.title}</h3>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-soft">{discount.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-gold/30 bg-gold-light/40 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7a5312]">
              Scholarship places
            </p>
            <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-ink-soft">
              {fees.scholarshipNote}
            </p>
          </div>
          <a
            href={`mailto:${site.admissionsEmail}?subject=Scholarship%20application`}
            className="btn btn-primary btn-sm mt-4 shrink-0 sm:mt-0"
          >
            Request a pack
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-paper/60">
        <div className="container-page py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <SectionHeading
              eyebrow="The small print"
              title="Policies, plainly put."
              description="No one should need a lawyer to understand a term of English lessons. If anything here is unclear, ask us."
            />
            <FaqList
              items={fees.policies.map((policy) => ({
                question: policy.title,
                answer: policy.detail,
              }))}
            />
          </div>
        </div>
      </section>

      <section id="register" className="scroll-mt-24">
        <div className="container-page py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="Registration"
                title="Book a free placement test."
                description="Tell us a little about the learner. We will reply within one working day to arrange a relaxed 20-minute assessment and recommend the right class."
              />
              <div className="mt-7 grid gap-3">
                {[
                  "No payment is taken online.",
                  "A real teacher carries out the assessment.",
                  "You receive a clear recommendation, in writing.",
                  "No obligation to enrol afterwards.",
                ].map((item) => (
                  <p key={item} className="flex items-start gap-2.5 text-[0.86rem] text-ink-soft">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-light text-spruce">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </p>
                ))}
              </div>
              <div className="mt-7 rounded-2xl bg-sage-light/70 p-5">
                <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-moss">
                  Prefer to talk?
                </p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="mt-2 block font-display text-[1.4rem] text-spruce hover:text-moss"
                >
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.admissionsEmail}`}
                  className="mt-1 block break-all text-[0.8rem] font-semibold text-ink-soft hover:text-spruce"
                >
                  {site.admissionsEmail}
                </a>
                <p className="mt-2 text-[0.72rem] text-ink-soft">
                  Mon–Fri 9:00–19:30 · Sat 9:00–16:00
                </p>
              </div>
            </div>
            <RegistrationForm />
          </div>
        </div>
      </section>
    </>
  );
}
