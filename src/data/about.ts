/**
 * /about content: company timeline, a week working with SOFT7, and who
 * works on each kind of project.
 *
 * DRAFT (18 Dec 2026), written from the site's own copy, not from SOFT7.
 * Years are placeholders. SOFT7 must confirm the milestones, the weekly
 * routine and the team structure; each section shows a visible [CONFIRM]
 * note until then.
 */

export type Milestone = {
  /** What the [CONFIRM] year placeholder asks for; "today" shows as Today. */
  yearLabel: string;
  title: string;
  text: string;
};

export const MILESTONES: Milestone[] = [
  {
    yearLabel: "year",
    title: "SOFT7 Technology is founded",
    text: "We start planning, designing and building software for businesses.",
  },
  {
    yearLabel: "year",
    title: "Our first product of our own",
    text: "We start running software we built ourselves, not only building it for clients.",
  },
  {
    yearLabel: "today",
    title: "70+ projects delivered",
    text: "Web apps, mobile apps, CRMs and automation for startups and growing businesses.",
  },
];

export type WeekBeat = { when: string; title: string; text: string };

export const WEEK: WeekBeat[] = [
  {
    when: "Monday",
    title: "Plan",
    text: "We agree the week's priorities with you, so you know what will be ready by Friday.",
  },
  {
    when: "Midweek",
    title: "Build",
    text: "You can follow every task on a shared board, and ask about any of them.",
  },
  {
    when: "Friday",
    title: "Demo",
    text: "You see working software, not a status report, and tell us what to change.",
  },
  {
    when: "Every day",
    title: "One contact",
    text: "One person on our side who knows your project and answers your messages.",
  },
];

export type Role = { id: string; name: string; does: string };

export const ROLES: Role[] = [
  { id: "pm", name: "Project manager", does: "Your single contact. Plans the work and keeps it on schedule." },
  { id: "design", name: "UI/UX designer", does: "Screens and flows, tested with the people who will use them." },
  { id: "frontend", name: "Frontend developer", does: "Builds what people see and click, on every screen size." },
  { id: "backend", name: "Backend developer", does: "The logic, data and connections to your other tools." },
  { id: "mobile", name: "Mobile developer", does: "The iOS and Android apps." },
  { id: "automation", name: "Automation engineer", does: "Chatbots, workflows and AI that take over repetitive work." },
  { id: "qa", name: "QA tester", does: "Tests every release before it reaches your customers." },
];

export type ProjectType = { name: string; roles: string[] };

export const PROJECT_TYPES: ProjectType[] = [
  { name: "Website", roles: ["pm", "design", "frontend", "qa"] },
  { name: "Mobile app", roles: ["pm", "design", "mobile", "backend", "qa"] },
  { name: "CRM", roles: ["pm", "design", "frontend", "backend", "qa"] },
  { name: "Automation", roles: ["pm", "backend", "automation", "qa"] },
];
