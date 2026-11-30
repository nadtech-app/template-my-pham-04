import { readFileSync } from "node:fs";
import path from "node:path";
import routes from "@/data/routes.json";

export type ClonedPage = {
  path: string;
  template: string;
  title: string;
  description: string;
  styles: ({ href: string } | { css: string })[];
  body: string;
  scripts: ({ src: string } | { code: string })[];
};

export const keyFor = (p: string) => (p === "/" ? "index" : p.slice(1).replaceAll("/", "__"));

export function getPage(p: string): ClonedPage {
  return JSON.parse(readFileSync(path.join(process.cwd(), "src/data/pages", `${keyFor(p)}.json`), "utf8"));
}

export const slugRoutes = routes.filter((r) => r !== "/" && !r.slice(1).includes("/")).map((r) => r.slice(1));
