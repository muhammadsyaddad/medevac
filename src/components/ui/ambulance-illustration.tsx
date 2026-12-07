import { useId } from "react";

/** Ilustrasi ambulans tampak samping untuk hero merah. Dekoratif. */
export function AmbulanceIllustration({ className = "" }: { className?: string }) {
  const id = useId();
  const body = `${id}-body`;
  const glass = `${id}-glass`;
  const tyre = `${id}-tyre`;
  return (
    <svg viewBox="0 0 900 360" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.75" stopColor="#f1f1f1" />
          <stop offset="1" stopColor="#d9d9d9" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fd3ef" />
          <stop offset="1" stopColor="#3d6f93" />
        </linearGradient>
        <radialGradient id={tyre} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.55" stopColor="#c9c9c9" />
          <stop offset="0.6" stopColor="#2a2a2a" />
          <stop offset="1" stopColor="#141414" />
        </radialGradient>
      </defs>

      {/* bayangan */}
      <ellipse cx="460" cy="320" rx="420" ry="18" fill="rgb(0 0 0 / 0.28)" />

      {/* lampu sirene */}
      <g className="ambulance-siren">
        <rect x="190" y="44" width="40" height="22" rx="6" fill="#ff3b30" />
        <rect x="236" y="44" width="40" height="22" rx="6" fill="#3b82f6" />
      </g>
      <rect x="182" y="62" width="102" height="10" rx="4" fill="#2b2b2b" />

      {/* bodi: kabin + boks */}
      <path
        fill={`url(#${body})`}
        d="M330 40H840Q870 40 870 70V270Q870 285 855 285H96Q72 285 72 262V214Q72 192 86 176L150 100Q176 72 212 72H330Z"
      />
      {/* garis atap boks */}
      <path fill="#e8e8e8" d="M330 40H840Q870 40 870 70V78H330Z" />

      {/* kaca kabin */}
      <path fill={`url(#${glass})`} d="M300 94H214Q196 94 184 108L128 172H300Z" />
      <path fill="rgb(255 255 255 / 0.35)" d="M232 94H258L198 172H172Z" />

      {/* jendela boks */}
      <rect x="360" y="100" width="96" height="56" rx="8" fill={`url(#${glass})`} />

      {/* salib */}
      <path
        fill="#e5392b"
        d="M592 82H632V122H672V162H632V202H592V162H552V122H592Z"
      />

      {/* garis merah */}
      <path fill="#e5392b" d="M74 212H870V238H74Z" />
      <path fill="#1e1e1e" d="M74 244H870V250H74Z" />
      <path fill="#c6f432" d="M74 250H870V254H74Z" />

      {/* pintu */}
      <path fill="none" stroke="#cfcfcf" strokeWidth="3" d="M318 76V270M780 76V270M700 76V206" />
      <rect x="290" y="186" width="20" height="5" rx="2.5" fill="#bdbdbd" />
      <rect x="806" y="186" width="20" height="5" rx="2.5" fill="#bdbdbd" />

      {/* lampu depan + bumper */}
      <path fill="#ffd54a" d="M74 188Q76 180 86 178H104V196H74Z" />
      <rect x="58" y="258" width="64" height="22" rx="8" fill="#2b2b2b" />
      <rect x="836" y="258" width="44" height="22" rx="8" fill="#2b2b2b" />
      <rect x="862" y="96" width="10" height="34" rx="3" fill="#ff3b30" />

      {/* lengkung roda */}
      <path fill="#1e1e1e" d="M142 285A68 68 0 0 1 278 285ZM642 285A68 68 0 0 1 778 285Z" />

      {/* roda */}
      <g className="ambulance-wheel" style={{ transformOrigin: "210px 290px" }}>
        <circle cx="210" cy="290" r="52" fill={`url(#${tyre})`} />
        <path stroke="#8a8a8a" strokeWidth="6" strokeLinecap="round" d="M210 268V312M188 290H232" />
      </g>
      <g className="ambulance-wheel" style={{ transformOrigin: "710px 290px" }}>
        <circle cx="710" cy="290" r="52" fill={`url(#${tyre})`} />
        <path stroke="#8a8a8a" strokeWidth="6" strokeLinecap="round" d="M710 268V312M688 290H732" />
      </g>
    </svg>
  );
}
