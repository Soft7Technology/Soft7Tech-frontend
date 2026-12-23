import Hero from "@/components/sections/Hero";
import WorkArchiveLoop from "@/components/work/WorkArchiveLoop";
import Capabilities from "@/components/sections/Capabilities";
import About from "@/components/sections/About";
import Approach from "@/components/sections/Approach";
import SunsetScroll from "@/components/motion/SunsetScroll";
import Contact from "@/components/sections/Contact";

/**
 * Homepage, rebuilt section by section (editorial direction).
 * The old sections (fake metrics, stock imagery, partner claims) are no
 * longer rendered; their files stay until they are deleted. The footer
 * (07) is in the layout.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkArchiveLoop />
      <Capabilities />
      {/* About and Approach share one sunset: the page turns to the
          opposite theme as they arrive. */}
      <SunsetScroll>
        <About />
        <Approach />
      </SunsetScroll>
      <Contact />
    </>
  );
}
