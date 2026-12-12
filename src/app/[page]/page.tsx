import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { infoPages, infoSlugs } from "@/lib/site-data";

export function generateStaticParams() {
  return infoSlugs.map((page) => ({ page }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const data = infoPages[page];

  return data ? { title: data.eyebrow } : {};
}

export default function InfoPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  return (
    <Suspense fallback={<main className="info-page" id="main">Loading event information…</main>}>
      <InfoPageContent params={params} />
    </Suspense>
  );
}

async function InfoPageContent({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const data = infoPages[page];

  if (!data) notFound();

  return (
    <main className="info-page card" id="main">
      <div className="info-heading">
        <p className="eyebrow">{data.eyebrow}</p>
        <h1>{data.title}</h1>
        <p className="info-intro">{data.intro}</p>
      </div>
      <div className="info-sections">
        {data.sections.map((section, index) => (
          <section className="info-section" key={section.title}>
            <span className="section-index">0{index + 1}</span>
            <div>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.links?.map((link) => (
                <p key={link.href}>
                  <a
                    href={link.href}
                    rel={link.external ? "noreferrer" : undefined}
                    target={link.external ? "_blank" : undefined}
                  >
                    {link.label}
                  </a>
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
