import { ServicePage } from "@/components/services/service-page";
import { servicePages } from "@/content/service-pages";
import { pageMetadata } from "@/lib/metadata";

const content = servicePages.commercialStretcher;

export const metadata = pageMetadata("Commercial Stretcher", content.description);

export default function Page() {
  return <ServicePage content={content} />;
}
