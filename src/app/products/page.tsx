import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import ProductsStage from "@/components/products/ProductsStage";
import { PROJECTS } from "@/data/projects";

export const metadata = {
  title: "Products",
  description:
    "Software SOFT7 builds and runs itself: WhatsApp Business API automation (app.soft7.in) and Collabix team & task management.",
};

const PRODUCTS = PROJECTS.filter((p) => p.kind === "In-house product");

function ScrollRevealHeading({ text }: { text: string }) {
  const words = text.split(" ");
  let charCounter = 0;

  return (
    <h2 className="font-display text-display-l font-bold uppercase text-ink leading-[1.02]">
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.26em]">
          {word.split("").map((ch, cIdx) => {
            const ci = charCounter++;
            return (
              <span
                key={`${wIdx}-${cIdx}`}
                aria-hidden="true"
                style={{ "--ci": ci } as React.CSSProperties}
                className="s7-css-char"
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </h2>
  );
}

/**
 * /products:
 * - Top: Dribbble 27797370 Hero + 4-column bento showcase
 * - Rest of page built with Prismic CSS scroll effects (#16, #17, #18, #29):
 *   #18 Character-by-character CSS text reveal
 *   #16 3D spatial scroll zoom on flagship visual
 *   #17 Sliding text with changing background on scroll
 *   #29 CSS Subgrid synchronized scroll rows
 */
export default function ProductsPage() {
  const whatsappProduct = PRODUCTS[0];
  const collabixProduct = PRODUCTS[1];

  return (
    <>
      {/* TOP HERO + 4-COLUMN BENTO (Dribbble 27797370) */}
      <section className="bg-surface-0 pt-[calc(var(--nav-h)+3rem)] pb-16 sm:pb-24">
        <div className="s7-container">
          <ProductsStage products={PRODUCTS} />
        </div>
      </section>

      {/* #18 CHARACTER SCROLL REVEAL + #16 3D SPATIAL SCROLL ZOOM + #29 SUBGRID */}
      {whatsappProduct && (
        <section
          id="product-details"
          aria-labelledby={`${whatsappProduct.slug}-title`}
          className="s7-section bg-surface-0 border-t border-line scroll-mt-[var(--nav-h)] overflow-x-clip"
        >
          <div className="s7-container space-y-14 sm:space-y-20">
            <div className="max-w-3xl space-y-5">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
                01 &middot; In-House Platform
              </div>
              <ScrollRevealHeading text="Built to run. Ready to adopt." />
              <p className="text-lead text-ink-2 max-w-[50ch]">
                {whatsappProduct.summary}
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* #16: 3D Spatial Scroll Zoom Visual */}
              <div className="lg:col-span-6">
                <div className="s7-css-spatial-zoom relative aspect-[4/3] overflow-hidden border border-line-strong bg-[#081C15]">
                  {whatsappProduct.photo && (
                    <Image
                      src={whatsappProduct.photo.src}
                      alt={whatsappProduct.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>
              </div>

              {/* #29: CSS Scroll Animation with Subgrid */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <h3
                    id={`${whatsappProduct.slug}-title`}
                    className="font-display text-display-m font-bold text-ink"
                  >
                    {whatsappProduct.name}
                  </h3>
                  <p className="mt-2 text-base text-ink-2">
                    {whatsappProduct.headline}
                  </p>
                </div>

                <ul className="s7-css-subgrid-parent border-t border-line">
                  {whatsappProduct.features.map((feat, idx) => (
                    <li
                      key={feat}
                      style={{ "--ri": idx } as React.CSSProperties}
                      className="s7-css-subgrid-row border-b border-line"
                    >
                      <Link
                        href={`/work/${whatsappProduct.slug}#chapter-${idx}`}
                        className="group contents"
                      >
                        <span className="py-4 font-mono text-xs font-semibold text-accent-text">
                          0{idx + 1}
                        </span>
                        <span className="py-4 text-sm sm:text-base font-medium text-ink group-hover:text-accent-text transition-colors">
                          {feat}
                        </span>
                        <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-accent-text group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Button href="/contact" size="lg">
                    Book a demo
                  </Button>
                  <a
                    href="https://app.soft7.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-body font-semibold text-accent-text hover:underline"
                  >
                    Launch app.soft7.in <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link
                    href={`/work/${whatsappProduct.slug}`}
                    className="text-body font-semibold text-ink underline decoration-1 underline-offset-[6px] hover:text-accent-text"
                  >
                    How we built it
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* #17 SLIDING TEXT WITH CHANGING BACKGROUND + #29 SUBGRID (Collabix) */}
      {collabixProduct && (
        <section
          aria-labelledby={`${collabixProduct.slug}-title`}
          className="s7-css-slide-band s7-section border-t border-line overflow-x-clip"
        >
          <div className="s7-container grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 s7-css-slide-text space-y-6">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
                02 &middot; Team &amp; Task Suite
              </div>
              <h3
                id={`${collabixProduct.slug}-title`}
                className="font-display text-display-m font-bold text-ink"
              >
                {collabixProduct.name}
              </h3>
              <p className="text-lead text-ink">{collabixProduct.headline}</p>
              <p className="text-body text-ink-2 max-w-[46ch]">
                {collabixProduct.summary}
              </p>

              <ul className="s7-css-subgrid-parent border-t border-line pt-2">
                {collabixProduct.features.map((feat, idx) => (
                  <li
                    key={feat}
                    style={{ "--ri": idx } as React.CSSProperties}
                    className="s7-css-subgrid-row border-b border-line"
                  >
                    <Link
                      href={`/work/${collabixProduct.slug}#chapter-${idx}`}
                      className="group contents"
                    >
                      <span className="py-3.5 font-mono text-xs font-semibold text-accent-text">
                        0{idx + 1}
                      </span>
                      <span className="py-3.5 text-sm sm:text-base font-medium text-ink group-hover:text-accent-text transition-colors">
                        {feat}
                      </span>
                      <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-accent-text group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button href="/contact" size="lg">
                  Book a demo
                </Button>
                <Link
                  href={`/work/${collabixProduct.slug}`}
                  className="text-body font-semibold text-ink underline decoration-1 underline-offset-[6px] hover:text-accent-text"
                >
                  How we built it
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="s7-css-spatial-zoom relative aspect-[4/3] overflow-hidden border border-line-strong bg-[#081C15]">
                {collabixProduct.photo && (
                  <Image
                    src={collabixProduct.photo.src}
                    alt={collabixProduct.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CLOSING CAPABILITIES INVITATION */}
      <section className="s7-section border-t border-line bg-surface-0">
        <div className="s7-container s7-split">
          <span aria-hidden="true" />
          <div>
            <p className="max-w-[20ch] font-display text-display-m font-bold text-ink">
              Need something these don&apos;t do? We build that too.
            </p>
            <div className="mt-10">
              <Button href="/services" variant="secondary" size="lg">
                See capabilities
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
