import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { getFees, getSite } from "@/lib/api";
import { formatFee } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms & policies",
  description:
    "Enrolment terms, payment and refund policy, missed lesson arrangements, class changes and safeguarding commitments at Global English Academy.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const [site, fees] = await Promise.all([getSite(), getFees()]);

  return (
    <>
      <PageHero
        eyebrow="Terms & policies"
        title="The agreement, in plain English."
        description="These terms apply to group classes at Global English Academy. We have written them to be read, not to hide behind. If something is unclear, ask before you enrol."
      >
        <p className="text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-moss">
          Effective from 1 September 2026
        </p>
      </PageHero>

      <section className="container-page py-14 sm:py-18">
        <div className="prose-gea max-w-3xl">
          <h2>1. Enrolment</h2>
          <p>
            A place is confirmed when we have received a completed registration, agreed a programme
            and level, and received payment or an agreed payment plan. Places are held for seven
            days after confirmation. Registration includes a non-refundable registration fee of{" "}
            {formatFee(fees.registrationFee)}, waived for learners returning within 12 months.
          </p>
          <p>
            Placement is based on a friendly assessment and our professional judgement. We may
            recommend a different programme or level from the one originally requested so that a
            learner is appropriately challenged and supported.
          </p>

          <h2>2. Fees and payment</h2>
          <p>
            Group fees are published on our fees page and are payable per 12-week term in advance.
            Annual plans, monthly instalments and published discounts are subject to availability
            and must be agreed with us in writing. External examination entry fees and one-to-one
            tuition are charged separately.
          </p>
          <p>
            If a payment is overdue by more than 14 days, we may suspend a place after contacting
            you. We will always try to resolve payment difficulties privately and agree a plan
            before taking that step.
          </p>

          <h2>3. Cancellations and refunds</h2>
          <p>
            You may cancel up to 14 days before the first lesson of a term for a full refund less
            the registration fee. After that, we refund the unused full weeks of the term on a
            pro-rata basis, less an administration charge of £25. Refunds are made to the original
            payment method within 14 working days of agreement.
          </p>
          <p>
            If we cancel a class and cannot offer a suitable alternative, we refund the affected
            lessons in full.
          </p>

          <h2>4. Missed lessons</h2>
          <p>
            Please tell us in advance if a learner cannot attend. We will share lesson notes and
            homework. Learners may attend a catch-up workshop during the same term where a suitable
            group has space. Individual missed lessons are not refunded or carried over.
          </p>

          <h2>5. Changing class</h2>
          <p>
            If the level or timetable is not right, speak to us within the first two weeks. We will
            move the learner at no extra cost, subject to availability. Later changes are considered
            case by case.
          </p>

          <h2>6. Safeguarding and conduct</h2>
          <p>
            All teachers hold enhanced DBS checks and receive safeguarding training. Our designated
            safeguarding lead is Hannah Cohen. We expect learners and families to treat staff and
            each other with respect. We may end an enrolment, with a pro-rata refund of unused
            lessons, where behaviour seriously affects the safety or learning of others.
          </p>

          <h2>7. Photographs and work</h2>
          <p>
            We may photograph classroom activities or display examples of work for academy
            communications only with your separate written consent. Consent is optional and can be
            withdrawn at any time. We never publish a child&rsquo;s full name beside an image without
            permission.
          </p>

          <h2>8. Examinations</h2>
          <p>
            We prepare learners for external examinations but are not an examination centre. Entries
            are made through approved centres, and their deadlines, fees and regulations apply.
            Results depend on many factors, including attendance and independent practice; we do not
            guarantee a particular grade.
          </p>

          <h2>9. Liability</h2>
          <p>
            We take reasonable care of learners and their property while on our premises. We are not
            liable for loss or damage that is not caused by our negligence, or for circumstances
            beyond our reasonable control. Nothing in these terms limits liability that cannot be
            limited by law.
          </p>

          <h2>10. Complaints</h2>
          <p>
            If something is not right, please tell your teacher or email {site.email}. We will
            acknowledge a complaint within two working days and aim to resolve it within ten. If you
            are not satisfied, you can ask for the matter to be reviewed by the Academic Director.
          </p>

          <h2>11. Contact</h2>
          <p>
            {site.name}, {site.address.line1}, {site.address.line2}, {site.address.city}{" "}
            {site.address.postcode}. Email {site.email} or call {site.phone}.
          </p>

          <div className="not-prose mt-9 flex flex-wrap gap-3">
            <Link href="/fees" className="btn btn-primary">
              View fees
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
