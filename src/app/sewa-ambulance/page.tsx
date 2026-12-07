import { ServicePage } from "@/components/services/service-page";
import { servicePages } from "@/content/service-pages";
import { pageMetadata } from "@/lib/metadata";

const content = servicePages.groundAmbulance;

export const metadata = pageMetadata("Ground Ambulance", content.description);

export default function Page() {
  return <ServicePage content={content} />;
}
