import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/src/lib/contact";
import Gallery from "./gallery";

export const metadata: Metadata = {
  title: "Our work",
  description:
    "Explore interior design, waterproofing, construction and renovation projects by ASIAN IDWC.",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const initialCategory =
    typeof params.category === "string" ? params.category : undefined;

  return (
    <>
      <section className="gallery-intro">
        <div>
          <span className="eyebrow"><Link href="/">HOME</Link> <span aria-hidden="true">/</span> OUR WORK</span>
          <h1>A little inspiration<br />for <em>what&apos;s next.</em></h1>
          <p>A little inspiration for your next project, with real work from our team added to the gallery as we go.</p>
        </div>
        <div className="gallery-intro-note">
          <span className="gallery-count">A GROWING COLLECTION</span>
          <span>Explore ideas for spaces made with care,<br />from the first layer to the final detail.</span>
        </div>
      </section>
      <Gallery initialCategory={initialCategory} />
      <section className="gallery-cta">
        <span className="eyebrow eyebrow-light">PICTURING SOMETHING OF YOUR OWN?</span>
        <h2>Let&apos;s make it <em>happen.</em></h2>
        <a className="button button-light" href={`mailto:${CONTACT_EMAIL}`}>Tell us about your project <span aria-hidden="true">↗</span></a>
      </section>
    </>
  );
}
