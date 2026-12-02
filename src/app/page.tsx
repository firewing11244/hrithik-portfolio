import { PortfolioClient } from "@/components/PortfolioClient";
import { getProjectEntries, getResearchEntries } from "@/lib/content";

export default function Home() {
  const researchItems = getResearchEntries();
  const projectItems = getProjectEntries();

  return (
    <PortfolioClient
      researchItems={researchItems}
      projectItems={projectItems}
    />
  );
}
