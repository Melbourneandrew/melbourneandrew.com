import { z } from "astro/zod";
import { parse } from "yaml";
import source from "./data/home.yaml?raw";
import { projects } from "./projects";

const text = z.string().min(1);
const { featuredProjects, ...sections } = z.strictObject({
  featuredProjects: z.array(z.strictObject({ slug: text, summary: text })),
  writing: z.strictObject({
    url: z.url(),
    posts: z.array(z.strictObject({ title: text, url: z.url(), date: text })),
  }),
  reading: z.strictObject({ url: z.url(), title: text, article: z.url(), byline: text }),
  profiles: z.array(z.strictObject({ name: z.enum(["X", "GitHub", "Hugging Face", "LinkedIn"]), url: z.url() })),
}).parse(parse(source));

export const home = {
  ...sections,
  featuredProjects: featuredProjects.map(({ slug, summary }) => {
    const project = projects.find(project => project.slug === slug);
    if (!project) throw new Error(`Unknown featured project in home.yaml: ${slug}`);
    return { ...project, summary };
  }),
};
