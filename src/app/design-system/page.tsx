import type { Metadata } from "next";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionIntro from "@/components/ui/SectionIntro";
import Media from "@/components/ui/Media";
import Reveal from "@/components/motion/Reveal";
import { FactPlaceholder, MediaPlaceholder } from "@/components/ui/Placeholder";
import { COMPANY } from "@/data/company";
import TokenSwatch from "./TokenSwatch";

/**
 * Internal review page for the Phase 2 design system. Not linked from the
 * navigation and not indexed. Shows both themes side by side using scoped
 * [data-theme] panels, so every token can be checked in one screen.
 */
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

type ThemeName = "dark" | "light";
const THEMES: ThemeName[] = ["dark", "light"];

function ThemePanel({
  theme,
  children,
}: {
  theme: ThemeName;
  children: React.ReactNode;
}) {
  return (
    <div data-theme={theme} className="border border-line bg-surface-0 p-6 sm:p-10">
      <p className="s7-label mb-6 text-ink-muted">{theme} theme</p>
      {children}
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-16 sm:py-24">
      <SectionLabel>{title}</SectionLabel>
      <div className="mt-10">{children}</div>
    </section>
  );
}

const PRIMITIVES: [string, string][] = [
  ["--s7-signal", "logo green · graphics, marks, accents"],
  ["--s7-signal-ink", "text-safe green on ivory"],
  ["--s7-forest-950", ""],
  ["--s7-forest-900", "dark page"],
  ["--s7-forest-850", ""],
  ["--s7-forest-800", ""],
  ["--s7-forest-700", "emerald depth"],
  ["--s7-ivory-50", ""],
  ["--s7-ivory-100", "light page / dark ink"],
  ["--s7-ivory-200", ""],
  ["--s7-ivory-300", ""],
  ["--s7-charcoal", ""],
  ["--s7-graphite", "light body copy"],
  ["--s7-sage-400", "dark muted text"],
  ["--s7-sage-600", "light muted text"],
];

const SEMANTIC = [
  "--surface-0",
  "--surface-1",
  "--surface-2",
  "--surface-3",
  "--ink",
  "--ink-2",
  "--ink-muted",
  "--line-strong",
  "--accent",
  "--accent-text",
  "--cta-bg",
  "--cta-hover-bg",
  "--focus",
];

const CONTRAST: [string, string, string, string][] = [
  ["ink on surface-0", "15.8 : 1", "15.8 : 1", "AA / AAA"],
  ["ink-2 on surface-0", "11.3 : 1", "11.6 : 1", "AA / AAA"],
  ["ink-muted on surface-0 / surface-1", "5.6 / 5.3 : 1", "5.7 / 5.2 : 1", "AA"],
  ["accent-text on surface-0 / surface-1", "8.7 : 1", "5.5 / 5.0 : 1", "AA"],
  ["accent (logo green) on ivory", "n/a", "1.8 : 1", "graphics only, never text"],
  ["cta-fg on cta-bg / hover", "15.8 / 8.7 : 1", "15.8 / 9.1 : 1", "AA / AAA"],
];

const TYPE: { cls: string; name: string; spec: string; sample: string }[] = [
  {
    cls: "text-display-xl font-bold uppercase",
    name: "Display XL",
    spec: "Space Grotesk 700 · 52 → 156px · lh 0.88",
    sample: "Selected work",
  },
  {
    cls: "text-display-l font-bold",
    name: "Display L",
    spec: "Space Grotesk 700 · 40 → 100px · lh 0.92",
    sample: "Selected work. Built with purpose.",
  },
  {
    cls: "text-display-m font-semibold",
    name: "Display M",
    spec: "Space Grotesk 600 · 32 → 62px",
    sample: "Technology built around people and possibilities.",
  },
  {
    cls: "text-display-s font-semibold",
    name: "Display S",
    spec: "Space Grotesk 600 · 24 → 36px",
    sample: "From the first conversation to what comes next.",
  },
  {
    cls: "text-index font-semibold",
    name: "Index",
    spec: "Space Grotesk 600 · 28 → 72px · lh 1",
    sample: "Digital Engineering",
  },
  {
    cls: "text-lead text-ink-2",
    name: "Lead",
    spec: "Inter 400 · 18 → 24px · lh 1.45",
    sample: COMPANY.positioning,
  },
  {
    cls: "text-body text-ink-2",
    name: "Body",
    spec: "Inter 400 · 16px · lh 1.65",
    sample:
      "SOFT7 brings the right people, ideas and technology together to create solutions built around the way your business works.",
  },
  {
    cls: "text-caption text-ink-muted",
    name: "Caption",
    spec: "Inter 400 · 14px · lh 1.5",
    sample: "Web platform · Next.js, Node.js, PostgreSQL",
  },
];

const MOTION: [string, string][] = [
  ["--ease-s7-out", "cubic-bezier(0.16, 1, 0.3, 1) · reveals, settles"],
  ["--ease-s7-in-out", "cubic-bezier(0.65, 0, 0.35, 1) · page and theme transitions"],
  ["--dur-fast", "160ms · hover, focus"],
  ["--dur-base", "320ms · small state changes"],
  ["--dur-slow", "720ms · text reveals, colour shifts"],
  ["--dur-cinematic", "1200ms · image unmasking, page transitions"],
];

const PRINCIPLES: [string, string][] = [
  ["Content first", "Nothing waits on an animation. Text is readable at once; reveals finish within 0.7s and never clip a heading."],
  ["One idea per moment", "Each section gets at most one signature interaction. Everything else is a quiet reveal."],
  ["Follow the user", "Motion answers scroll, hover and click. No autoplaying loops, no moving backgrounds, no scroll hijacking."],
  ["Fine pointers only", "Cursor effects (follow text, photo trail, image distortion) run only with a mouse or trackpad."],
  ["Reduced motion", "Everything is shown complete and in place; theme and page changes are instant."],
];

/** Interactions from the two reference reels and where they are used. */
const REEL_MAP: [string, string, string][] = [
  ["Follow text", "Hero headline, footer “Let’s talk”", "Phase 3, 7"],
  ["Photo trail", "Hero: project images trail the cursor", "Phase 3"],
  ["Dot matrix reveal", "Hero load-in", "Phase 3"],
  ["Grid collage", "Selected work entrance", "Phase 4"],
  ["Liquid distortion", "Project image hover (SVG filter, no WebGL)", "Phase 4"],
  ["Walkthrough zoom", "Project image expands into its case study", "Phase 4, 8"],
  ["Scramble", "Capability rows on hover", "Phase 5"],
  ["Rift transition", "Switching capability groups", "Phase 5"],
  ["Sunset scroll", "About: ivory to forest as you read", "Phase 6"],
  ["Pour scroll", "Approach: the line fills through six stages", "Phase 6"],
  ["Liquid glass", "Navigation on scroll, contact form panel", "Done (nav) · Phase 7"],
];

export default function DesignSystemPage() {
  return (
    <div className="s7-container pb-24 pt-[calc(var(--nav-h)+4rem)]">
      <header className="max-w-3xl">
        <SectionLabel>Phase 2 review</SectionLabel>
        <h1 className="s7-balance mt-8 text-display-l font-bold">
          SOFT7 design system
        </h1>
        <p className="mt-6 text-lead text-ink-2">
          Tokens, type, layout and core components in both themes. Use the
          theme switch in the navigation to check the page itself; the panels
          below always show both.
        </p>
      </header>

      <Block title="Logo">
        <div className="grid gap-6 md:grid-cols-2">
          {THEMES.map((t) => (
            <ThemePanel key={t} theme={t}>
              <div className="flex flex-wrap items-end gap-10">
                <Logo height={48} />
                <Logo height={28} />
                <Logo variant="mark" height={56} />
              </div>
              <p className="mt-8 text-sm text-ink-muted">
                Files from soft7.in, unchanged. Minimum height 24px.
              </p>
            </ThemePanel>
          ))}
        </div>
      </Block>

      <Block title="Colour">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="text-display-s font-semibold">Primitives</h2>
            <p className="mt-3 text-sm text-ink-muted">
              Raw brand values. Only globals.css uses them.
            </p>
            <div className="mt-6">
              {PRIMITIVES.map(([token, note]) => (
                <TokenSwatch key={token} token={token} note={note || undefined} />
              ))}
            </div>
          </div>
          {THEMES.map((t) => (
            <ThemePanel key={t} theme={t}>
              <h2 className="text-display-s font-semibold">Semantic</h2>
              <div className="mt-6">
                {SEMANTIC.map((token) => (
                  <TokenSwatch key={token} token={token} />
                ))}
              </div>
            </ThemePanel>
          ))}
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="s7-label mb-4 text-left text-ink-muted">
              Contrast (WCAG 2.1, computed from the token values)
            </caption>
            <thead>
              <tr className="border-b border-line-strong text-ink">
                <th className="py-3 pr-4 font-semibold">Pair</th>
                <th className="py-3 pr-4 font-semibold">Dark</th>
                <th className="py-3 pr-4 font-semibold">Light</th>
                <th className="py-3 font-semibold">Use</th>
              </tr>
            </thead>
            <tbody className="text-ink-2">
              {CONTRAST.map(([pair, d, l, use]) => (
                <tr key={pair} className="border-b border-line">
                  <td className="py-3 pr-4">{pair}</td>
                  <td className="py-3 pr-4 tabular-nums">{d}</td>
                  <td className="py-3 pr-4 tabular-nums">{l}</td>
                  <td className="py-3">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block title="Typography">
        <div className="space-y-14">
          {TYPE.map((t) => (
            <div key={t.name} className="s7-grid gap-y-4">
              <div className="col-span-4 md:col-span-2 lg:col-span-3">
                <div className="font-display font-semibold text-ink">{t.name}</div>
                <div className="mt-1 text-sm text-ink-muted">{t.spec}</div>
              </div>
              <p
                className={`s7-balance col-span-4 md:col-span-6 lg:col-span-9 ${t.cls}`}
              >
                {t.sample}
              </p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Components">
        <div className="grid gap-6 md:grid-cols-2">
          {THEMES.map((t) => (
            <ThemePanel key={t} theme={t}>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="#">Explore what we do</Button>
                <Button href="#" variant="secondary">
                  Let&apos;s talk
                </Button>
                <Button href="#" variant="text">
                  All capabilities
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button size="lg">Large primary</Button>
                <Button disabled variant="secondary">
                  Disabled
                </Button>
              </div>

              <div className="mt-10 space-y-6">
                <SectionLabel>Selected work</SectionLabel>
                <p className="text-ink-2">
                  Office: <FactPlaceholder what="office address" />
                </p>
                <MediaPlaceholder label="SOFT7 team at work" ratio="16 / 9" />
                <p className="text-sm text-ink-muted">
                  Primary button copy on the site: “Explore our work”.
                </p>
              </div>
            </ThemePanel>
          ))}
        </div>
      </Block>

      <Block title="Editorial layout">
        <SectionIntro
          title="Selected work. Built with purpose."
        >
          Every homepage section opens the same way: an optional label in a
          narrow column (left out when it would repeat the headline), headline
          and intro in the wide one. 3 + 9 of 12 columns
          from 1024px, stacked below.
        </SectionIntro>
      </Block>

      <Block title="Media">
        <p className="max-w-2xl text-ink-2">
          Square corners, fixed ratios, no rounded cards. Dark theme sets
          images flush and slightly toned down; light theme frames them with
          a hairline. Hover the frames for the slow zoom. Real project
          screenshots replace the placeholders as SOFT7 supplies them.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {THEMES.map((t) => (
            <ThemePanel key={t} theme={t}>
              <div className="grid grid-cols-5 gap-4">
                <Media
                  className="col-span-5"
                  ratio="16 / 9"
                  hover
                  placeholder="lead project, full-width hero shot"
                />
                <Media
                  className="col-span-3"
                  ratio="4 / 3"
                  hover
                  placeholder="project detail"
                />
                <Media
                  className="col-span-2 self-end"
                  ratio="3 / 4"
                  hover
                  placeholder="mobile screen"
                />
              </div>
              <p className="mt-4 text-caption text-ink-muted">
                16:9 lead · 4:3 detail · 3:4 mobile · 4:5 portrait
              </p>
            </ThemePanel>
          ))}
        </div>
      </Block>

      <Block title="Layout grid">
        <p className="max-w-2xl text-ink-2">
          4 columns on phones, 8 on tablets, 12 from 1024px. Max width 1440px,
          fluid gutters (20 → 48px). Sections breathe with 80 → 176px of
          vertical space.
        </p>
        <div className="s7-grid mt-8 h-40" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={`bg-accent/15 ${i >= 4 ? "hidden md:block" : ""} ${
                i >= 8 ? "md:hidden lg:block" : ""
              }`}
            />
          ))}
        </div>
      </Block>

      <Block title="Motion">
        <div className="grid gap-x-10 md:grid-cols-2">
          {MOTION.map(([token, use]) => (
            <div key={token} className="border-t border-line py-4">
              <div className="font-display font-semibold">{token}</div>
              <div className="text-sm text-ink-muted">{use}</div>
            </div>
          ))}
        </div>
        <dl className="mt-12 grid gap-x-10 md:grid-cols-2">
          {PRINCIPLES.map(([name, rule]) => (
            <div key={name} className="border-t border-line py-5">
              <dt className="font-display font-semibold text-ink">{name}</dt>
              <dd className="mt-1 text-ink-2">{rule}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {(["up", "fade", "mask"] as const).map((v, i) => (
            <Reveal key={v} variant={v} delay={i * 90}>
              {v === "mask" ? (
                <Media ratio="4 / 3" placeholder="reveal: mask (images)" />
              ) : (
                <div className="flex aspect-[4/3] items-end bg-surface-2 p-5">
                  <span className="s7-label text-ink-muted">reveal: {v}</span>
                </div>
              )}
            </Reveal>
          ))}
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="s7-label mb-4 text-left text-ink-muted">
              Reference-reel interactions and where they live
            </caption>
            <thead>
              <tr className="border-b border-line-strong text-ink">
                <th className="py-3 pr-4 font-semibold">Interaction</th>
                <th className="py-3 pr-4 font-semibold">Where</th>
                <th className="py-3 font-semibold">Phase</th>
              </tr>
            </thead>
            <tbody className="text-ink-2">
              {REEL_MAP.map(([name, where, phase]) => (
                <tr key={name} className="border-b border-line">
                  <td className="py-3 pr-4 font-medium text-ink">{name}</td>
                  <td className="py-3 pr-4">{where}</td>
                  <td className="py-3">{phase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block title="Company facts">
        <p className="max-w-2xl text-ink-2">
          Every fact stays a visible placeholder until SOFT7 confirms it in
          writing.
        </p>
        <dl className="mt-8 grid gap-x-10 md:grid-cols-2">
          {(
            [
              ["Email", COMPANY.email],
              ["Phone", COMPANY.phone],
              ["Address", COMPANY.address],
              ["Founded", COMPANY.founded],
              ["Partnerships", COMPANY.partnerships],
              ["Social links", COMPANY.socials],
            ] as const
          ).map(([label, fact]) => (
            <div key={label} className="border-t border-line py-4">
              <dt className="s7-label text-ink-muted">{label}</dt>
              <dd className="mt-2">
                {fact.status === "verified" ? (
                  fact.value
                ) : (
                  <FactPlaceholder what={fact.label} />
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Block>
    </div>
  );
}
