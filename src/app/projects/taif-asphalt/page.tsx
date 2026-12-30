import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { getProject } from "@/lib/projects";
import { createPageMetadata } from "@/lib/seo";

const project = getProject("taif-asphalt");

export const metadata: Metadata = createPageMetadata({
  title: project.metaTitle,
  description: project.metaDescription,
  path: project.path,
  ogEyebrow: "مشاريع هدير الشرق",
  ogTitle: project.headline,
  keywords: project.keywords,
});

export default function TaifAsphaltProject() {
  return <ProjectCaseStudy project={project} />;
}
