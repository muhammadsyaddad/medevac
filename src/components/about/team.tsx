import { Reveal } from "@/components/landing/reveal";
import { team } from "./about-data";

/** Kartu tim: avatar inisial dalam lingkaran charcoal, nama, dan jabatan. */
export function Team() {
  return (
    <ul role="list" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {team.map((member, index) => (
        <li key={member.name}>
          <Reveal delay={index * 0.08} className="h-full">
            <div className="flex h-full flex-col items-center rounded-box bg-panel px-4 py-8 text-center">
              <span
                aria-hidden="true"
                className="grid size-20 place-items-center rounded-full bg-charcoal font-display text-xl font-semibold text-white ring-4 ring-white md:size-24"
              >
                {member.initials}
              </span>
              <h3 className="mt-5 text-sm leading-snug font-semibold tracking-tight text-ink md:text-base">
                {member.name}
              </h3>
              <p className="mt-1 text-xs text-muted">{member.role}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
