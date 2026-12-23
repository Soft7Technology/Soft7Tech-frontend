import CapabilityAreas from "@/components/sections/CapabilityAreas";
import SvcAbout from "@/components/sections/svc/SvcAbout";
import SvcAdvantage from "@/components/sections/svc/SvcAdvantage";
import SvcClosing from "@/components/sections/svc/SvcClosing";
import SvcFaq from "@/components/sections/svc/SvcFaq";
import SvcFeatured from "@/components/sections/svc/SvcFeatured";
import SvcHero from "@/components/sections/svc/SvcHero";
import SvcMarquee from "@/components/sections/svc/SvcMarquee";
import SvcPartners from "@/components/sections/svc/SvcPartners";
import SvcStatement from "@/components/sections/svc/SvcStatement";
import SvcTestimonial from "@/components/sections/svc/SvcTestimonial";

export const metadata = {
  title: "Capabilities",
  description:
    "Nine services in four areas: digital engineering, intelligent automation, business systems and digital infrastructure.",
};

/**
 * /services (Capabilities), laid out section for section after the
 * Aesthetic Labs reference the client chose: hero, statement, about,
 * featured work, the capability list, the "Why SOFT7" band, advantages,
 * clients, testimonial, FAQ and a closing. SOFT7's content, photos and
 * colours; anything unconfirmed is a visible [CONFIRM].
 */
export default function CapabilitiesPage() {
  return (
    <>
      <SvcHero />
      <SvcStatement />
      <SvcAbout />
      <SvcFeatured />
      <CapabilityAreas />
      <SvcMarquee />
      <SvcAdvantage />
      <SvcPartners />
      <SvcTestimonial />
      <SvcFaq />
      <SvcClosing />
    </>
  );
}
