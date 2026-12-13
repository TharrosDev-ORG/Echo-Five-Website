import type { Metadata } from "next";
import { pages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactAside from "@/components/contact/ContactAside";
import DirectLine from "@/components/contact/DirectLine";

const page = pages.contact;

export const metadata: Metadata = pageMetadata(page.path, page.title, page.description);

/** Contact is the ask itself, so it ends on the form rather than <Closing />. */
export default function ContactPage() {
  return (
    <>
      <PageHero index={page.index} heading={page.heading} lead={page.lead} aside={<DirectLine />} />

      <section className="tone-stone band-tight">
        <div className="wrap">
          <div className="grid-12 gap-y-20">
            <div className="col-span-12 min-[1200px]:col-span-7">
              <ContactForm />
            </div>
            <div className="col-span-12 min-[1200px]:col-span-4 min-[1200px]:col-start-9 min-[1200px]:pt-4">
              <ContactAside />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
