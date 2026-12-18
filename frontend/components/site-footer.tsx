import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  YouTube,
} from "@/components/icons";
import { Logo } from "@/components/logo";
import { programmes, site } from "@/lib/content";

const explore = [
  { href: "/about", label: "About us" },
  { href: "/courses", label: "Our courses" },
  { href: "/teachers", label: "Meet our teachers" },
  { href: "/timetables", label: "Class timetables" },
  { href: "/achievements", label: "Achievements" },
];

const useful = [
  { href: "/fees", label: "Fees & registration" },
  { href: "/resources", label: "Student resources" },
  { href: "/contact", label: "Contact us" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms & policies" },
];

function SocialIcon({ label }: { label: string }) {
  const className = "h-4 w-4";
  if (label === "Instagram") return <Instagram className={className} />;
  if (label === "Facebook") return <Facebook className={className} />;
  return <YouTube className={className} />;
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-spruce-dark text-cream">
      <div className="absolute inset-0 paper-grid opacity-[0.05]" />
      <div className="pointer-events-none absolute -bottom-20 -right-8 select-none font-display text-[15rem] leading-none text-cream/[0.035] sm:text-[22rem]">
        GEA
      </div>
      <div className="container-page relative py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.85fr_0.85fr_1.1fr] lg:gap-12">
          <div>
            <Link href="/" aria-label={`${site.name} — home`} className="inline-block rounded-xl">
              <Logo light />
            </Link>
            <p className="mt-5 max-w-sm font-display text-[1.35rem] leading-snug text-cream/90">
              Learn English. Build confidence. Achieve excellence.
            </p>
            <p className="mt-3 max-w-sm text-[0.83rem] leading-relaxed text-cream/55">
              A warm, independent academy in Riverside, teaching learners aged 4 to adult since
              2012.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {site.social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${site.name} on ${social.label}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-gold">
              Explore
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.84rem] text-cream/65 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-gold">
              Programmes
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {programmes.map((programme) => (
                <li key={programme.slug}>
                  <Link
                    href={`/courses/${programme.slug}`}
                    className="text-[0.84rem] text-cream/65 transition hover:text-cream"
                  >
                    {programme.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-gold">
              Visit us
            </h2>
            <ul className="mt-4 grid gap-3 text-[0.84rem] text-cream/65">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
                <span>
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city} {site.address.postcode}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-center gap-2.5 transition hover:text-cream"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold/80" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 break-all transition hover:text-cream"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold/80" />
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-cream/10 bg-cream/5 px-3 py-2 text-[0.72rem] font-semibold text-cream/60">
              Mon–Fri 9:00–19:30 · Sat 9:00–16:00
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/10 pt-6 text-[0.72rem] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition hover:text-cream">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-cream">
              Terms
            </Link>
            <Link href="/contact" className="transition hover:text-cream">
              Accessibility
            </Link>
            <span className="hidden sm:inline">Riverside, London</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
