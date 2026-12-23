import WorkParticleTitle from "@/components/work/WorkParticleTitle";
import WorkArchiveLoop from "@/components/work/WorkArchiveLoop";

export const metadata = {
  title: "Our work",
  description:
    "Products SOFT7 builds and runs, and software delivered for clients: WhatsApp automation, team management, CRMs and delivery platforms.",
};

/**
 * /work: Interactive particle "work" hero followed by The Good Troops
 * (Dribbble 25430647) inspired archive & collage flow from start to end.
 */
export default function WorkPage() {
  return (
    <>
      <section className="bg-surface-0 min-h-[calc(100svh-5rem)] flex items-center justify-center pt-[calc(var(--nav-h)+2rem)] pb-12">
        <div className="s7-container w-full">
          <WorkParticleTitle
            as="h1"
            titleId="work-page-title"
            eyebrow="OUR WORK"
            manifesto="SOFTWARE WE BUILD, RUN AND DELIVER — WEB APPS, MOBILE APPS, CRMS AND AUTOMATION FOR STARTUPS AND GROWING BUSINESSES."
          />
        </div>
      </section>

      <WorkArchiveLoop />
    </>
  );
}
