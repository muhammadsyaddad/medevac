import { HospitalPage } from "@/components/hospital/hospital-page";
import { hospitalSubtitle, singapore } from "@/content/hospitals";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  `Rumah Sakit Rekanan di ${singapore.name}`,
  `Akses ${singapore.access} ke layanan medis di ${singapore.name}. ${hospitalSubtitle}`,
);

export default function Page() {
  return <HospitalPage country={singapore} />;
}
