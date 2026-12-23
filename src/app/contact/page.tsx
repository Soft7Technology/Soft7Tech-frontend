import ContactPageView from "@/components/sections/ContactPageView";
import Faq from "@/components/sections/Faq";

export const metadata = {
  title: "Contact",
  description: "Tell SOFT7 what you want to build. We reply by email.",
};

/** /contact: Dribbble 22070946-inspired Contact layout + FAQ. */
export default function ContactPage() {
  return (
    <>
      <ContactPageView />
      <Faq />
    </>
  );
}
