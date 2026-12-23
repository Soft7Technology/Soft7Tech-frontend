/**
 * SOFT7 company facts for the redesigned site.
 *
 * RULE: a fact is "placeholder" until SOFT7 confirms it in writing. Then set
 * status "verified" with its value, the source and the date. Components show
 * placeholders visibly (<FactPlaceholder />), never a guessed value.
 *
 * The old `soft7Data.ts` still feeds the not-yet-redesigned sections; its
 * metrics, partner badge and case studies are unverified and must not be
 * carried over here.
 */

export type Fact =
  | { status: "verified"; value: string; source: string; confirmedOn: string }
  | { status: "placeholder"; label: string };

const ph = (label: string): Fact => ({ status: "placeholder", label });

/** Display text for a fact; placeholders render as "[CONFIRM: ...]". */
export function factText(f: Fact): string {
  return f.status === "verified" ? f.value : `[CONFIRM: ${f.label}]`;
}

export const COMPANY = {
  name: "SOFT7 Technology",
  shortName: "SOFT7",

  // Positioning lines come from the approved creative brief.
  statement: "Ideas deserve better technology.",
  positioning:
    "We combine strategy, creativity and engineering to build digital experiences, intelligent systems and scalable technology solutions that help businesses evolve.",

  email: ph("business email"),
  phone: ph("business phone"),
  address: ph("office address"),
  city: ph("city / location line"),
  founded: ph("year founded"),
  partnerships: ph("verified partnerships"),
  achievements: ph("verified achievements"),
  socials: ph("social profile links"),
  leadRecipient: ph("who receives website enquiries"),
  domain: ph("site domain"),
} as const;
