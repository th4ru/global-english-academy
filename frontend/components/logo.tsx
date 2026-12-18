import { site } from "@/lib/content";

export function Logomark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#123F37" />
      <circle cx="24" cy="24" r="15.5" fill="none" stroke="#FAF6EC" strokeOpacity="0.55" strokeWidth="1" />
      <ellipse cx="24" cy="24" rx="7" ry="15.5" fill="none" stroke="#FAF6EC" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M8.8 20.5h30.4M8.8 27.5h30.4" stroke="#FAF6EC" strokeOpacity="0.55" strokeWidth="1" />
      <path
        d="M24 8.5c-4.8 4-7.2 9.1-7.2 15.5S19.2 35.5 24 39.5c4.8-4 7.2-9.1 7.2-15.5S28.8 12.5 24 8.5Z"
        fill="none"
        stroke="#FAF6EC"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <circle cx="33" cy="15" r="3.6" fill="#E3A63C" />
      <path d="M33 13.4v3.2M31.4 15h3.2" stroke="#123F37" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Logomark className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      <span className="flex flex-col">
        <span
          className={`font-display text-[1.32rem] font-semibold leading-none tracking-[-0.02em] ${
            light ? "text-cream" : "text-spruce"
          }`}
        >
          Global
        </span>
        <span
          className={`mt-1 text-[0.55rem] font-extrabold uppercase leading-none tracking-[0.19em] ${
            light ? "text-cream/65" : "text-moss"
          }`}
        >
          English Academy
        </span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
