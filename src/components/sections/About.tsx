import ExplodedStack from "@/components/motion/ExplodedStack";
import SectionIntro from "@/components/ui/SectionIntro";

/**
 * Homepage 04: About, kept short: the intro and the interactive layers.
 * The fuller story (facts, team, process on a real project) is on /about.
 * Sits inside SunsetScroll with Approach, so its background is transparent.
 */
export default function About({ titleAs = "h2" }: { titleAs?: "h1" | "h2" }) {
  // One level below the section title, wherever the section is used.
  const Sub = titleAs === "h1" ? "h2" : "h3";
  return (
    <section id="about" aria-labelledby="about-title" className="s7-section">
      <div className="s7-container">
        <SectionIntro titleId="about-title" titleAs={titleAs} title="Technology built around people and possibilities.">
          <p>
            SOFT7 is a technology company. We plan, design and build software for businesses, and
            we run products of our own, so we know what it takes to keep one working long after
            launch.
          </p>
        </SectionIntro>

        {/* Exploded view: the layers of a product, which SOFT7 builds and runs. */}
        <div className="s7-split mt-16 sm:mt-24">
          <Sub className="self-start font-display text-display-s font-bold text-ink lg:pt-4">
            Every layer, one team.
          </Sub>
          <ExplodedStack />
        </div>

      </div>
    </section>
  );
}
