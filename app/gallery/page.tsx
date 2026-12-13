import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import HeroFrame from "@/components/heroes/HeroFrame";
import SplitWords from "@/components/motion/SplitWords";
import { galleryEvents, galleryPhotos } from "@/lib/content";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Gallery: Ghulam Shabbir Babar at Work",
  description:
    "Photographs of Ghulam Shabbir Babar in chambers, at the Bar, at the podium and abroad: Karachi, New York, Washington, Brussels, Toronto and Cyprus.",
  path: "/gallery",
});

// A plain wall of photographs: every image shown whole, in balanced columns,
// with hairline gutters and no overlays.
export default function GalleryPage() {
  return (
    <div>
      <JsonLd data={breadcrumbLd([{ name: "Gallery", path: "/gallery" }])} />
      <HeroFrame crumb="Gallery">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SplitWords
            text="Gallery."
            className="m-0 font-display font-medium text-white text-[clamp(52px,9vw,136px)] leading-[0.9] tracking-[-0.05em]"
          />
          <p className="fade-rise m-0 max-w-[420px] text-cream/65 text-[clamp(15px,1.4vw,18px)] leading-[1.6]">
            Ghulam Shabbir Babar in chambers, at the Bar, at the podium and abroad. {galleryPhotos.length}{" "}
            photographs.
          </p>
        </div>
      </HeroFrame>

      {/* Events: newest first, each with its own album page */}
      {galleryEvents.length > 0 && (
        <section className="bg-ink border-b border-cream/8">
          <div className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,40px)] py-[clamp(48px,7vw,96px)] grid gap-[clamp(48px,7vw,96px)]">
            {galleryEvents.map((e) => {
              const [lead, ...more] = e.photos;
              return (
                <Reveal key={e.slug}>
                  <Link href={`/gallery/${e.slug}`} className="group grid grid-cols-1 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] gap-x-[clamp(32px,5vw,72px)] gap-y-8 items-center">
                    <div>
                      <div className="eyebrow mb-5">Events · {e.when}</div>
                      <h2 className="m-0 font-display font-medium text-white text-[clamp(30px,3.8vw,52px)] leading-[1.02] tracking-[-0.035em] group-hover:text-gold-light transition-colors">
                        {e.title}
                      </h2>
                      <p className="m-0 mt-4 text-cream/55 text-[14.5px]">
                        {e.place} · {e.photos.length} photographs
                      </p>
                      <p className="m-0 mt-6 text-cream/70 text-[16px] leading-[1.75] max-w-[480px]">{e.summary}</p>
                      <span className="mt-8 inline-flex items-center gap-3 text-[13px] font-medium text-gold-light">
                        View the album <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-1.5 sm:gap-2">
                      <div className="relative aspect-[4/3] overflow-hidden row-span-2">
                        <Image src={lead.src} alt={lead.alt} fill priority sizes="(max-width: 1024px) 60vw, 40vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]" />
                      </div>
                      {more.slice(0, 2).map((p) => (
                        <div key={p.src} className="relative overflow-hidden">
                          <Image src={p.src} alt={p.alt} fill sizes="(max-width: 1024px) 40vw, 22vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]" />
                        </div>
                      ))}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      <section className="bg-ink px-1.5 sm:px-2 pt-1.5 sm:pt-2 pb-[clamp(48px,7vw,96px)]">
        {galleryEvents.length > 0 && (
          <div className="max-w-[1400px] mx-auto px-[clamp(10px,3.5vw,32px)] pt-[clamp(40px,5vw,64px)] pb-[clamp(20px,3vw,32px)]">
            <div className="eyebrow">In chambers, at the Bar and abroad</div>
          </div>
        )}
        <div className="columns-2 md:columns-3 xl:columns-4 gap-1.5 sm:gap-2">
          {galleryPhotos.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              priority={i < 4}
              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className="block w-full h-auto mb-1.5 sm:mb-2 break-inside-avoid"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
