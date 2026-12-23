/**
 * Ways to work with SOFT7, and the questions buyers ask before they enquire.
 *
 * DRAFT (18 Dec 2026): written from the services on this site, not from
 * SOFT7. Nothing here states a price, a duration or a guarantee. SOFT7 must
 * confirm which models it offers and every answer before launch; the pages
 * show a visible [CONFIRM] note until then.
 */

export type WayToWork = {
  name: string;
  /** Who it suits, in one line. */
  fit: string;
  /** How it runs. */
  how: string;
};

export const WAYS_TO_WORK: WayToWork[] = [
  {
    name: "Fixed-scope project",
    fit: "For a product or feature you can describe up front.",
    how: "We agree the scope, milestones and price before work starts, then build, test and hand it over.",
  },
  {
    name: "Dedicated team",
    fit: "For products that keep growing after launch.",
    how: "Developers and designers work as part of your team every month, on the priorities you set.",
  },
  {
    name: "Support and maintenance",
    fit: "For software that is already live.",
    how: "We keep it updated, secure and running, and fix issues as they come up.",
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "How does a project start?",
    a: "With a call about the problem you want to solve. We then send a written plan with the scope, milestones and cost, and start once you approve it.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope. The plan we send after the first call gives dates for every milestone, so you know before you commit.",
  },
  {
    q: "How is pricing set?",
    a: "A fixed-scope project has one agreed price. A dedicated team or ongoing support is billed monthly. Either way, you see the cost before work starts.",
  },
  {
    q: "Who owns the code?",
    a: "You do, once the project is paid for. We hand over the source code and access to everything we set up.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes. We can sign one before you share details of your idea.",
  },
  {
    q: "What happens after launch?",
    a: "We can stay on for support and maintenance, keep building with a dedicated team, or hand everything to your own team.",
  },
];
