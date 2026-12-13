import type { Metadata } from "next";
import { pages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/site/PageHero";
import Closing from "@/components/site/Closing";
import AboutNav from "@/components/about/AboutNav";
import FirmStory from "@/components/about/FirmStory";
import Founder from "@/components/about/Founder";
import CredentialLedger from "@/components/about/CredentialLedger";
import ClientIndex from "@/components/about/ClientIndex";

const page = pages.about;

export const metadata: Metadata = pageMetadata(page.path, page.title, page.description);

export default function AboutPage() {
  return (
    <>
      <PageHero index={page.index} heading={page.heading} lead={page.lead} aside={<AboutNav />} />
      <FirmStory />
      <Founder />
      <CredentialLedger />
      <ClientIndex />
      <Closing />
    </>
  );
}
