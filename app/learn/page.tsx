import { SITE_URL } from "@/lib/site";
import { CurriculumView } from "@/components/CurriculumView";

export const metadata = {
  title: "Curriculum · 1Claw Academy",
  alternates: { canonical: `${SITE_URL}/learn` },
};

export default function LearnPage() {
  return <CurriculumView />;
}
