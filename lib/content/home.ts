/** Home page copy. Sections reuse data from the other content modules. */
import { site } from "@/lib/site";

export const hero = {
  context: "Microsoft\u00A0365 change management for Canadian public sector and enterprise",
  credentials: ["30+ years", "Secret Level II cleared", "Prosci ADKAR certified"],
  headline: ["Change that lands.", "Tools that get used."],
  sub: "We help government and enterprise organizations move to Microsoft 365 and actually adopt it. Strategy, communications, training, and technical writing, delivered end to end.",
  cta: { primary: "Start a conversation", secondary: "How we work" },
};

export const homeMeta = {
  title: `${site.name} · Microsoft 365 change management`,
  description: site.description,
};
