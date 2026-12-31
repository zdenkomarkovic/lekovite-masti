import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { projectId } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!projectId) {
    return <p>Nedostaje NEXT_PUBLIC_SANITY_PROJECT_ID.</p>;
  }
  return <NextStudio config={config} />;
}
