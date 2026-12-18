import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { GlobeArt } from "@/components/art";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <GlobeArt className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] text-spruce opacity-[0.08]" />
      <div className="container-page relative flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow justify-center">Page not found</p>
        <p className="mt-5 font-display text-[6rem] font-medium leading-none tracking-[-0.04em] text-spruce sm:text-[9rem]">
          404
        </p>
        <h1 className="mt-4 max-w-xl font-display text-[2rem] font-medium leading-tight text-spruce sm:text-[2.6rem]">
          This page seems to have wandered off.
        </h1>
        <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
          The link may be old, or the page may have moved. Let us get you back to something useful.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/courses" className="btn btn-outline">
            Browse courses
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
