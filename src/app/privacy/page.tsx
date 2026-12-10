import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import SubpageHeader from "@/components/SubpageHeader";
import MarkdownContent from "@/components/MarkdownContent";
import Footer from "@/components/Footer";
import { parseMarkdown } from "@/lib/markdown";
import { appUi } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Privacy Policy — Nicola De Nicolais",
  description: "Privacy policy of ndenicolais.github.io / Informativa privacy del sito ndenicolais.github.io.",
};

export default async function PrivacyPage() {
  // Read at build time, like the app privacy policies.
  const source = await readFile(path.join(process.cwd(), "src/content/myportfolio-privacy.md"), "utf8");

  return (
    <>
      <SubpageHeader backHref="/" backLabel={appUi.back} showLang={false} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
        <MarkdownContent blocks={parseMarkdown(source)} />
      </main>
      <Footer />
    </>
  );
}
