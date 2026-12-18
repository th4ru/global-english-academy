import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "@/components/icons";
import { MapArt } from "@/components/art";
import { FaqList, PageHero, SectionHeading } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { getContact, getSite } from "@/lib/api";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Get in touch with Global English Academy in Riverside, London. Visit, call, email or send an enquiry — we reply within one working day.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [contact, site] = await Promise.all([getContact(), getSite()]);

  return (
    <>
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        description={contact.intro}
      />

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="grid content-start gap-4">
            <div className="rounded-3xl border border-spruce/10 bg-paper p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-light text-[#7a5312]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-[1.25rem] font-medium text-spruce">Visit us</h2>
                  <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-soft">
                    {site.address.line1}, {site.address.line2}
                    <br />
                    {site.address.city} {site.address.postcode}
                    <br />
                    {site.address.country}
                  </p>
                  <p className="mt-2 text-[0.74rem] text-ink-soft">
                    Step-free access at the main entrance.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-spruce/10 bg-paper p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-sage-light text-spruce">
                  <Phone className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-[1.15rem] font-medium text-spruce">Call us</h2>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="mt-1.5 block text-[0.86rem] font-bold text-ink-soft transition hover:text-spruce"
                >
                  {site.phone}
                </a>
              </div>

              <div className="rounded-3xl border border-spruce/10 bg-paper p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-sky-light text-[#3d6477]">
                  <Mail className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-[1.15rem] font-medium text-spruce">Email us</h2>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1.5 block break-all text-[0.82rem] font-bold text-ink-soft transition hover:text-spruce"
                >
                  {site.email}
                </a>
                <a
                  href={`mailto:${site.admissionsEmail}`}
                  className="mt-1 block break-all text-[0.78rem] text-ink-soft transition hover:text-spruce"
                >
                  {site.admissionsEmail} (admissions)
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-spruce/10 bg-paper p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-moss">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <h2 className="font-display text-[1.25rem] font-medium text-spruce">Opening hours</h2>
                  <dl className="mt-2 grid gap-1.5 text-[0.84rem]">
                    {site.hours.map((entry) => (
                      <div key={entry.days} className="flex items-center justify-between gap-4 border-b border-spruce/8 pb-1.5 last:border-b-0 last:pb-0">
                        <dt className="text-ink-soft">{entry.days}</dt>
                        <dd className="font-bold text-spruce">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-[0.72rem] leading-relaxed text-ink-soft">
                    Lessons run until 20:30 on weekday evenings. Please arrive a few minutes early
                    for your first visit.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-spruce p-6 text-cream">
              <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-gold">
                Ready to enrol?
              </p>
              <p className="mt-2 font-display text-[1.35rem] leading-tight">
                Skip the queue and register online.
              </p>
              <Link href="/fees#register" className="btn btn-gold btn-sm mt-4 w-full">
                Book a placement test
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <EnquiryForm />
        </div>
      </section>

      <section className="border-y border-spruce/10 bg-paper/60">
        <div className="container-page py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-spruce/10 shadow-card">
              <MapArt className="h-auto w-full" />
            </div>
            <div>
              <SectionHeading
                eyebrow="Finding us"
                title="Six minutes from Riverside station."
                description="We are on the first floor of Kingsway Court, above the small parade of shops. Look for the green door."
              />
              <div className="mt-6 grid gap-3">
                {contact.transport.map((item) => (
                  <div key={item.title} className="rounded-xl border border-spruce/10 bg-paper p-4">
                    <h3 className="text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-moss">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-soft">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeading
            eyebrow="Before you ask"
            title="A few quick answers."
            description="If your question is not here, the enquiry form above is the fastest way to reach a person."
          />
          <FaqList items={contact.faqs} />
        </div>
      </section>
    </>
  );
}
