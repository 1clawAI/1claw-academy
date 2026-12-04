import { SITE_URL } from "@/lib/site";
import { CurriculumView } from "@/components/CurriculumView";

export const metadata = {
  title: "Curriculum · 1Claw Academy",
  description:
    "Every track and lesson in 1Claw Academy: security foundations, the agent threat model, then hands-on defences for AI agents built with 1Claw.",
  alternates: { canonical: `${SITE_URL}/learn` },
};

export default function LearnPage() {
  return <CurriculumView />;
}
