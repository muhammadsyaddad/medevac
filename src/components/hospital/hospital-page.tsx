import Link from "next/link";
import { Reveal } from "@/components/landing/reveal";
import { ButtonLink } from "@/components/site/button-link";
import { CheckList } from "@/components/site/check-list";
import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { RedBand } from "@/components/site/red-band";
import { Section } from "@/components/site/section";
import { WhyUs } from "@/components/site/why-us";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { Icon } from "@/components/ui/icons";
import {
  coordinationServices,
  hospitalSubtitle,
  malaysia,
  referralSteps,
  singapore,
  type Hospital,
  type HospitalCountry,
} from "@/content/hospitals";
import { services } from "@/content/services";
import { chatHref, site } from "@/lib/site";

function HospitalCard({ hospital, airport }: { hospital: Hospital; airport: string }) {
  const distance = hospital.distance.includes("dari")
    ? hospital.distance
    : `${hospital.distance} dari ${airport}`;
  const body = (
    <>
      <h3 className="text-lg leading-snug font-semibold tracking-tight text-ink">
        {hospital.name}
      </h3>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
        <Icon name="pin" className="size-4 text-brand" />
        {hospital.city}
      </p>
      <ul role="list" aria-label="Spesialisasi" className="mt-4 flex flex-wrap gap-1.5">
        {hospital.specialties.map((specialty) => (
          <li
            key={specialty}
            className="rounded-box bg-white px-2 py-1 text-[11px] font-medium text-ink"
          >
            {specialty}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <Icon name="plane" className="size-4 text-brand" />
          {distance}
        </p>
        {hospital.href ? (
          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
            Selengkapnya
            <ArrowCircle className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </span>
        ) : null}
      </div>
    </>
  );
  const cardClass = "group flex h-full flex-col rounded-box bg-panel p-6";
  return hospital.href ? (
    <Link
      href={hospital.href}
      className={`${cardClass} transition-colors hover:bg-[#ececec] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal`}
    >
      {body}
    </Link>
  ) : (
    <div className={cardClass}>{body}</div>
  );
}

export function HospitalPage({ country }: { country: HospitalCountry }) {
  const other = country.href === singapore.href ? malaysia : singapore;
  return (
    <>
      <PageHero
        kicker="Rumah Sakit Rekanan"
        title={`Rumah Sakit Rekanan di ${country.name}`}
        subtitle={hospitalSubtitle}
        image={country.image}
        alt={country.alt}
      >
        <ButtonLink href={chatHref} variant="light" size="sm">
          {site.ctaLabel}
        </ButtonLink>
        <ButtonLink href="/contact" variant="dark" size="sm">
          Minta Perkiraan Biaya
        </ButtonLink>
      </PageHero>

      <Section
        eyebrow={`Rujukan ${country.name}`}
        title={`Akses ${country.access} ke Layanan Medis di ${country.name}`}
        intro={
          <>
            <p>
              Kami membantu pasien mendapatkan dokter spesialis, pemeriksaan, dan
              rawat inap di {country.name}. Tim mendampingi dari penyiapan dokumen
              sampai pasien diterima rumah sakit.
            </p>
            <p className="mt-3">{country.medicalTeam}.</p>
          </>
        }
      >
        <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {country.hospitals.map((hospital, index) => (
            <li key={hospital.name} className="min-w-0">
              <Reveal delay={(index % 4) * 0.08} className="h-full">
                <HospitalCard hospital={hospital} airport={country.airport} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted">
          Jarak adalah perkiraan. Jadwal dan ketersediaan kamar mengikuti kebijakan
          rumah sakit. Jaringan rumah sakit kami terus bertambah.
        </p>
      </Section>

      <WhyUs
        eyebrow="Proses Rujukan"
        title="Rujukan Rapi dari Indonesia sampai Kamar Pasien"
        intro={
          <p>
            {country.scheduleHelp}. Kami menghubungkan dokter perujuk dengan dokter
            penerima, menyiapkan administrasi, dan mengatur perpindahan pasien.
          </p>
        }
        points={referralSteps(country)}
        quote={`Koordinator medis kami siap 24 jam, sehingga kamar dan dokter penerima di ${country.name} sudah siap saat pasien tiba.`}
        image="/images/patient-monitor.jpg"
        alt="Monitor tanda vital menampilkan grafik di layar"
        position="object-[55%_50%]"
        reverse
      />

      <Section
        eyebrow="Koordinasi"
        title="Yang Kami Urus untuk Anda"
        intro={`Dari jadwal dokter hingga ambulans darat di ${country.name}.`}
      >
        <CheckList items={coordinationServices(country.name)} variant="grid" />
        <p className="mt-4 text-xs text-muted">*Mengikuti ketersediaan rumah sakit.</p>
      </Section>

      <RedBand
        title="Jelajahi Rujukan dan Layanan Lain"
        links={[
          { label: `Rumah Sakit ${other.name}`, href: other.href },
          ...services.map((service) => ({ label: service.title, href: service.href })),
        ]}
      />

      <CtaBanner
        title="Hubungi Koordinator Medis Kami"
        text={`Butuh pengobatan di ${country.name}? Kami siap membantu 24 jam, sampai pasien tiba di rumah sakit tujuan.`}
      />
    </>
  );
}
