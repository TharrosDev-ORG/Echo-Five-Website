import { pages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/site/PageHero";
import Talk from "@/components/site/Talk";
import Closing from "@/components/site/Closing";
import Contents from "@/components/approach/Contents";
import Problem from "@/components/approach/Problem";
import Method from "@/components/approach/Method";
import Engagement from "@/components/approach/Engagement";

export const metadata = pageMetadata(pages.approach.path, pages.approach.title, pages.approach.description);

/**
 * /approach: why rollouts stall, the Prosci ADKAR method stage by stage, how
 * an engagement runs, the conference talk, and the ask.
 */
export default function ApproachPage() {
  const page = pages.approach;
  return (
    <>
      <PageHero index={page.index} heading={page.heading} lead={page.lead} aside={<Contents />} />
      <Problem />
      <Method />
      <Engagement />
      <Talk tone="paper" />
      <Closing />
    </>
  );
}
