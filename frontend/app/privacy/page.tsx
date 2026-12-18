import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { getSite } from "@/lib/api";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Global English Academy collects, uses and protects personal information submitted through this website and during enrolment.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const site = await getSite();

  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Your information, handled with care."
        description="We collect only what we need to answer enquiries, arrange placement tests and teach well. This page explains what that means in practice."
      >
        <p className="text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-moss">
          Last updated: December 2026
        </p>
      </PageHero>

      <section className="container-page py-14 sm:py-18">
        <div className="prose-gea max-w-3xl">
          <h2>Who we are</h2>
          <p>
            {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is an independent English academy at{" "}
            {site.address.line1}, {site.address.line2}, {site.address.city} {site.address.postcode}.
            We are the data controller for the personal information described here. You can contact
            us at {site.email} or {site.phone}.
          </p>

          <h2>Information we collect</h2>
          <p>When you use our website or register with us, we may collect:</p>
          <ul>
            <li>
              Contact details you enter in an enquiry or registration form: name, email address,
              telephone number and the learner&rsquo;s name.
            </li>
            <li>
              Information about the programme, preferred start term and times, and anything you
              choose to tell us in a message.
            </li>
            <li>
              Notes from a placement test or lesson, attendance records and progress reports once a
              learner enrols.
            </li>
            <li>
              Basic technical information needed to serve the website securely, such as server logs.
              We do not use advertising trackers or sell data.
            </li>
          </ul>

          <h2>How we use it</h2>
          <ul>
            <li>To respond to enquiries and arrange placement tests.</li>
            <li>To confirm registrations, timetables and fees.</li>
            <li>To teach, assess progress and communicate with parents or guardians.</li>
            <li>To meet safeguarding, accounting and legal obligations.</li>
            <li>To improve our programmes and website, using aggregated information where possible.</li>
          </ul>

          <h2>Our lawful bases</h2>
          <p>
            We rely on consent for marketing communications, on the performance of a contract for
            enrolment and teaching, on legal obligations for records we must keep, and on our
            legitimate interests in running a safe and effective academy. You can withdraw consent
            at any time by contacting us.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Enquiry records are kept for up to 12 months. Registration and learner records are kept
            for the period of study and up to six years afterwards where needed for legal,
            safeguarding or accounting reasons. You can ask us to delete information earlier where
            we do not have a legal duty to retain it.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We share personal information only where necessary: with teachers and staff who need it
            to teach or support a learner, with our secure website and email providers, with
            examination centres where you ask us to help with an entry, and with authorities where
            the law requires it. We do not sell personal information.
          </p>

          <h2>Cookies</h2>
          <p>
            This website uses only the cookies and local storage needed for it to function securely.
            We do not use advertising cookies or third-party analytics trackers. External sites we
            link to (for example BBC Learning English) have their own policies, which we do not
            control.
          </p>

          <h2>Your rights</h2>
          <p>
            Under UK data protection law you can ask to see the information we hold about you, ask
            us to correct or delete it, object to certain processing, or request a portable copy.
            Email {site.email} and we will respond within one month. If you are not satisfied, you
            can complain to the Information Commissioner&rsquo;s Office (ico.org.uk).
          </p>

          <h2>Children</h2>
          <p>
            Most of our learners are children. We ask a parent or guardian to provide contact
            details and consent for learners under 18. We only collect information about a child
            that is relevant to their learning, safety and communication with their family. Learners
            are never asked to create a public profile.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we make a material change, we will update this page and, where appropriate, tell
            enrolled families by email. The date at the top shows when it was last reviewed.
          </p>
        </div>
      </section>
    </>
  );
}
