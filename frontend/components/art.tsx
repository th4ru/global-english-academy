export function GlobeArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" aria-hidden="true">
      <circle cx="210" cy="210" r="176" stroke="currentColor" strokeOpacity="0.16" />
      <circle cx="210" cy="210" r="132" stroke="currentColor" strokeOpacity="0.22" />
      <ellipse cx="210" cy="210" rx="60" ry="132" stroke="currentColor" strokeOpacity="0.2" />
      <ellipse cx="210" cy="210" rx="106" ry="132" stroke="currentColor" strokeOpacity="0.12" />
      <path d="M78 164h264M78 256h264" stroke="currentColor" strokeOpacity="0.18" />
      <path d="M92 126h236M92 294h236" stroke="currentColor" strokeOpacity="0.1" />
      <path
        d="M210 78c-32 27-48 63-48 132s16 105 48 132c32-27 48-63 48-132s-16-105-48-132Z"
        stroke="currentColor"
        strokeOpacity="0.24"
      />
      <circle cx="292" cy="118" r="4" fill="#E3A63C" />
      <circle cx="118" cy="284" r="3" fill="#E3A63C" fillOpacity="0.7" />
      <path d="m292 118 26-18" stroke="#E3A63C" strokeOpacity="0.5" />
    </svg>
  );
}

export function Seal({ className = "" }: { className?: string }) {
  return (
    <div className={`grid place-items-center rounded-full bg-gold text-spruce-dark shadow-soft ${className}`}>
      <svg viewBox="0 0 140 140" className="h-full w-full" aria-hidden="true">
        <defs>
          <path id="seal-circle" d="M70,70 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" />
        </defs>
        <g className="animate-spin-slow" style={{ transformOrigin: "50% 50%" }}>
          <text className="fill-spruce-dark text-[10.5px] font-extrabold uppercase" letterSpacing="3.1">
            <textPath href="#seal-circle" startOffset="0%">
              Learn · Build · Achieve · Learn · Build · Achieve ·
            </textPath>
          </text>
        </g>
        <circle cx="70" cy="70" r="31" fill="none" stroke="#092A24" strokeOpacity="0.2" />
        <path
          d="M70 52c1.7 8.4 6.5 13.2 14.9 14.9-8.4 1.7-13.2 6.5-14.9 14.9-1.7-8.4-6.5-13.2-14.9-14.9 8.4-1.7 13.2-6.5 14.9-14.9Z"
          fill="#123F37"
        />
        <text
          x="70"
          y="92"
          textAnchor="middle"
          className="fill-spruce-dark text-[7px] font-extrabold uppercase"
          letterSpacing="1.5"
        >
          Since 2012
        </text>
      </svg>
    </div>
  );
}

export function MapArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      role="img"
      aria-label="Illustrated map showing Global English Academy on Kingsway Court, near Riverside station"
    >
      <rect width="640" height="420" fill="#EEF3E8" />
      <path
        d="M-20 300C80 260 120 330 210 300s120-14 190-50 120-30 260 10v180H-20V300Z"
        fill="#CFE0DD"
      />
      <path
        d="M-10 286C90 246 130 316 220 286s120-14 190-50 120-30 250 6"
        stroke="#8FB4B1"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
      />
      <g fill="#E4EBDD">
        <rect x="34" y="40" width="116" height="86" rx="8" />
        <rect x="174" y="30" width="130" height="70" rx="8" />
        <rect x="330" y="42" width="92" height="108" rx="8" />
        <rect x="454" y="34" width="148" height="96" rx="8" />
        <rect x="36" y="168" width="128" height="70" rx="8" />
        <rect x="196" y="150" width="104" height="88" rx="8" />
        <rect x="450" y="170" width="152" height="74" rx="8" />
        <rect x="40" y="336" width="150" height="54" rx="8" fill="#DCE7D9" />
        <rect x="480" y="322" width="124" height="68" rx="8" fill="#DCE7D9" />
      </g>
      <g stroke="#FFFDF7" strokeWidth="14" fill="none">
        <path d="M0 142h640" />
        <path d="M0 258h640" />
        <path d="M314 0v420" />
        <path d="M150 142v120M430 142v116" />
      </g>
      <g stroke="#F7E7C5" strokeWidth="4" fill="none" strokeDasharray="2 12" strokeLinecap="round">
        <path d="M0 142h640M0 258h640M314 0v420" />
      </g>
      <text x="40" y="132" fill="#56765F" fontSize="11" fontWeight="700" letterSpacing="2">
        KINGSWAY ROAD
      </text>
      <text x="330" y="248" fill="#56765F" fontSize="11" fontWeight="700" letterSpacing="1.5">
        RIVERSIDE STATION
      </text>
      <g transform="translate(330 150)">
        <circle cx="0" cy="0" r="52" fill="#E3A63C" fillOpacity="0.12" />
        <circle cx="0" cy="0" r="34" fill="#E3A63C" fillOpacity="0.2" />
        <path
          d="M0 18c0 0 15-13.8 15-25a15 15 0 1 0-30 0c0 11.2 15 25 15 25Z"
          fill="#123F37"
        />
        <circle cx="0" cy="-7" r="5.4" fill="#FAF6EC" />
        <rect x="-50" y="30" width="100" height="30" rx="15" fill="#123F37" />
        <text
          x="0"
          y="49"
          textAnchor="middle"
          fill="#FAF6EC"
          fontSize="10"
          fontWeight="800"
          letterSpacing="1.4"
        >
          GEA
        </text>
      </g>
      <g transform="translate(500 290)">
        <rect width="90" height="26" rx="13" fill="#FFFDF7" stroke="#CDDCCB" />
        <text x="45" y="17" textAnchor="middle" fill="#4A5D54" fontSize="9" fontWeight="700">
          6 MIN WALK
        </text>
      </g>
    </svg>
  );
}

export function Laurel({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden="true">
      <path
        d="M54 72C34 64 22 48 22 28c0-8 2-14 4-19M66 72c20-8 32-24 32-44 0-8-2-14-4-19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g fill="currentColor">
        <ellipse cx="25" cy="58" rx="7" ry="3.2" transform="rotate(-35 25 58)" />
        <ellipse cx="20" cy="46" rx="7" ry="3.2" transform="rotate(-60 20 46)" />
        <ellipse cx="19" cy="33" rx="7" ry="3.2" transform="rotate(-80 19 33)" />
        <ellipse cx="23" cy="21" rx="6" ry="2.8" transform="rotate(-100 23 21)" />
        <ellipse cx="95" cy="58" rx="7" ry="3.2" transform="rotate(35 95 58)" />
        <ellipse cx="100" cy="46" rx="7" ry="3.2" transform="rotate(60 100 46)" />
        <ellipse cx="101" cy="33" rx="7" ry="3.2" transform="rotate(80 101 33)" />
        <ellipse cx="97" cy="21" rx="6" ry="2.8" transform="rotate(100 97 21)" />
      </g>
      <path d="M60 20v26M53 27h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
