import { z } from "astro/zod";
import { parse } from "yaml";
import source from "./data/projects.yaml?raw";

const project = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  technologies: z.array(z.string().min(1)),
  date: z.string().optional(),
  linkToWebsite: z.boolean().optional(),
  links: z.record(z.string(), z.url()).optional(),
  xPostUrl: z.string().regex(/^https:\/\/x\.com\/[\w]+\/status\/\d+$/).optional(),
  imageUrl: z.url().optional(),
  imageAlt: z.string().optional(),
});

export const projects = z.array(project).parse(parse(source)).map(project => {
  const href = project.linkToWebsite ? project.links?.Website : `/projects/${project.slug}/`;
  if (!href) throw new Error(`Missing Website link for ${project.slug}`);
  return { ...project, href };
});
const slugs = new Set<string>();
for (const { slug } of projects) {
  if (slugs.has(slug)) throw new Error(`Duplicate project slug: ${slug}`);
  slugs.add(slug);
}
