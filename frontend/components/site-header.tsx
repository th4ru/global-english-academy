"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Close, Mail, Menu, Phone } from "@/components/icons";
import { Logo } from "@/components/logo";
import { site } from "@/lib/content";

type NavLink = { href: string; label: string; sectionId?: string };

const navLinks: NavLink[] = [
  { href: "/about", label: "About us", sectionId: "about" },
  { href: "/courses", label: "Our courses", sectionId: "courses" },
  { href: "/teachers", label: "Meet our teachers", sectionId: "teachers" },
  { href: "/timetables", label: "Timetables", sectionId: "timetables" },
  { href: "/fees", label: "Fees & registration" },
  { href: "/resources", label: "Student resources" },
  { href: "/achievements", label: "Achievements", sectionId: "achievements" },
  { href: "/contact", label: "Contact us" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Scroll-spy for homepage sections.
  useEffect(() => {
    if (!isHome) {
      setActiveSection(null);
      return;
    }

    const sectionIds = navLinks.map((link) => link.sectionId).filter(Boolean) as string[];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));

    const onTop = () => {
      if (window.scrollY < 120) setActiveSection(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [isHome]);

  function linkHref(link: NavLink) {
    if (isHome && link.sectionId) return `/#${link.sectionId}`;
    return link.href;
  }

  function linkIsActive(link: NavLink) {
    if (isHome) return activeSection === link.sectionId;
    return isActive(pathname, link.href);
  }

  function handleNavClick(event: React.MouseEvent<HTMLAnchorElement>, link: NavLink) {
    if (!isHome || !link.sectionId) return;
    const el = document.getElementById(link.sectionId);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", `/#${link.sectionId}`);
    setActiveSection(link.sectionId);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-spruce text-cream">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.66rem] font-semibold sm:text-[0.7rem]">
          <Link
            href="/fees#register"
            className="flex min-w-0 items-center gap-2 truncate transition hover:text-gold"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
            <span className="truncate">{site.announcement}</span>
          </Link>
          <div className="hidden shrink-0 items-center gap-5 sm:flex">
            <a
              href={`tel:${site.phoneHref}`}
              className="flex items-center gap-1.5 transition hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5" />
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="hidden items-center gap-1.5 transition hover:text-gold lg:flex"
            >
              <Mail className="h-3.5 w-3.5" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-b bg-cream/92 backdrop-blur-md transition-all duration-300 ${
          scrolled || open
            ? "border-spruce/10 shadow-[0_14px_35px_-30px_rgba(18,63,55,0.55)]"
            : "border-transparent"
        }`}
      >
        <div className="container-page flex h-[4.4rem] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="shrink-0 rounded-xl"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = linkIsActive(link);
              return (
                <Link
                  key={link.href}
                  href={linkHref(link)}
                  aria-current={active ? (isHome ? "true" : "page") : undefined}
                  onClick={(event) => handleNavClick(event, link)}
                  className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[0.77rem] font-bold transition ${
                    active
                      ? "bg-spruce/8 text-spruce shadow-[inset_0_-2px_0_var(--color-gold)]"
                      : "text-ink-soft hover:bg-spruce/5 hover:text-spruce"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/fees#register"
              className="btn btn-primary btn-sm hidden sm:inline-flex xl:ml-2"
            >
              Register
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-spruce/15 text-spruce transition hover:bg-spruce/5 xl:hidden"
            >
              {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`overflow-hidden border-spruce/10 bg-cream transition-[max-height,opacity] duration-300 xl:hidden ${
            open ? "max-h-[calc(100vh-6rem)] border-t opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav
            className="container-page grid gap-1 py-4 sm:grid-cols-2"
            aria-label="Mobile navigation"
          >
            <Link
              href="/"
              onClick={(event) => {
                if (isHome) {
                  event.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  window.history.pushState(null, "", "/");
                  setActiveSection(null);
                  setOpen(false);
                }
              }}
              className={`rounded-xl px-4 py-3 text-sm font-bold transition ${
                pathname === "/" && !activeSection ? "bg-spruce text-cream" : "text-spruce hover:bg-spruce/5"
              }`}
            >
              Home
            </Link>
            {navLinks.map((link) => {
              const active = linkIsActive(link);
              return (
                <Link
                  key={link.href}
                  href={linkHref(link)}
                  aria-current={active ? (isHome ? "true" : "page") : undefined}
                  onClick={(event) => handleNavClick(event, link)}
                  className={`rounded-xl px-4 py-3 text-sm font-bold transition ${
                    active ? "bg-spruce text-cream" : "text-spruce hover:bg-spruce/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-spruce/10 pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1 text-xs font-semibold text-ink-soft">
                <a href={`tel:${site.phoneHref}`} className="hover:text-spruce">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="hover:text-spruce">
                  {site.email}
                </a>
              </div>
              <Link href="/fees#register" className="btn btn-primary btn-sm w-full sm:w-auto">
                Book a placement test
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
