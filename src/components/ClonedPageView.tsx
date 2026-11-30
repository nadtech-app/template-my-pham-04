import type { Metadata } from "next";
import { getPage } from "@/lib/pages";
import { ThemeScripts } from "./ThemeScripts";

export function pageMetadata(p: string): Metadata {
  const page = getPage(p);
  return { title: page.title, description: page.description };
}

export function ClonedPageView({ path }: { path: string }) {
  const page = getPage(path);
  return (
    <>
      {page.styles.map((s, i) =>
        "href" in s ? (
          <link key={i} rel="stylesheet" href={s.href} precedence="theme" />
        ) : (
          <style key={i} dangerouslySetInnerHTML={{ __html: s.css }} />
        ),
      )}
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.body }} />
      <ThemeScripts scripts={page.scripts} />
    </>
  );
}
