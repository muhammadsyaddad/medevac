import { HospitalPage } from "@/components/hospital/hospital-page";
import { hospitalSubtitle, malaysia } from "@/content/hospitals";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  `Rumah Sakit Rekanan di ${malaysia.name}`,
  `Akses ${malaysia.access} ke layanan medis di ${malaysia.name}. ${hospitalSubtitle}`,
);

export default function Page() {
  return <HospitalPage country={malaysia} />;
}
