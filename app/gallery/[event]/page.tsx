import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import HeroFrame from "@/components/heroes/HeroFrame";
import SplitWords from "@/components/motion/SplitWords";
import JsonLd from "@/components/JsonLd";
import { galleryEventBySlug, galleryEvents } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return galleryEvents.map((e) => ({ event: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ event: string }> }): Promise<Metadata> {
  const { event } = await params;
  const e = galleryEventBySlug(event);
  if (!e) return {};
  return pageMeta({
    title: `${e.title}: Ghulam Shabbir Babar`,
    description: e.summary,
    path: `/gallery/${e.slug}`,
  });
}

// One event's album: a short introduction and every photograph, shown whole.
export default async function GalleryEventPage({ params }: { params: Promise<{ event: string }> }) {
  const { event } = await params;
  const e = galleryEventBySlug(event);
  if (!e) notFound();

  return (
    <div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Gallery", path: "/gallery" },
          { name: e.title, path: `/gallery/${e.slug}` },
        ])}
      />
      <HeroFrame crumb="Gallery">
        <div className="grid gap-8 max-w-[980px]">
          <div className="fade-rise eyebrow">
            {e.short} · {e.when}
          </div>
          <SplitWords
            text={e.title}
            className="m-0 font-display font-medium text-white text-[clamp(40px,6.4vw,96px)] leading-[0.96] tracking-[-0.045em]"
          />
          <p className="fade-rise m-0 max-w-[640px] text-cream/70 text-[clamp(15px,1.4vw,18px)] leading-[1.7]">{e.summary}</p>
          <p className="fade-rise m-0 text-cream/50 text-[14px]">
            {e.place} · {e.photos.length} photographs
          </p>
        </div>
      </HeroFrame>

      <section className="bg-ink px-1.5 sm:px-2 pt-1.5 sm:pt-2 pb-[clamp(48px,7vw,96px)]">
        <div className="columns-1 sm:columns-2 xl:columns-3 gap-1.5 sm:gap-2">
          {e.photos.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              priority={i < 2}
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="block w-full h-auto mb-1.5 sm:mb-2 break-inside-avoid"
            />
          ))}
        </div>
        <div className="max-w-[1400px] mx-auto px-[clamp(10px,3.5vw,32px)] pt-10">
          <Link href="/gallery" className="text-[14px] text-gold-light hover:text-white">
            ← All photographs
          </Link>
        </div>
      </section>
    </div>
  );
}
