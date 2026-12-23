import { notFound } from "next/navigation";
import ProjectScrollStory from "@/components/work/ProjectScrollStory";
import { ALL_WORK_ITEMS } from "@/data/projects";

export function generateStaticParams() {
  return ALL_WORK_ITEMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = ALL_WORK_ITEMS.find((x) => x.slug === slug);
  return p
    ? { title: p.name, description: `${p.headline} ${p.summary}` }
    : {};
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const i = ALL_WORK_ITEMS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = ALL_WORK_ITEMS[i];
  const next = ALL_WORK_ITEMS[(i + 1) % ALL_WORK_ITEMS.length];

  return <ProjectScrollStory project={p} nextProject={next} />;
}
