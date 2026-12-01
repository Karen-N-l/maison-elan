
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Campaign() {
  return (
    <section className="bg-[#F5E7E3] px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Campaign image */}
        <div className="relative mx-auto w-full max-w-[580px]">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/35009934/pexels-photo-35009934.jpeg?cs=srgb&dl=pexels-taiyesalawu-35009934.jpg&fm=jpg"
              alt="African woman in an elegant brown outfit"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <p className="absolute bottom-5 left-5 bg-cream px-4 py-3 text-[9px] tracking-[0.2em] text-cocoa uppercase">
            Celebrating African elegance
          </p>
        </div>

        {/* Campaign content */}
        <div className="py-6 lg:py-12">
          <p className="mb-7 text-[10px] tracking-[0.3em] text-terracotta uppercase">
            More than just fashion
          </p>

          <h2 className="font-serif text-5xl leading-[1.05] text-cocoa sm:text-6xl lg:text-7xl">
            Rooted in
            <br />
            <span className="italic text-terracotta">
              elegance.
            </span>
            <br />
            Made to inspire.
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-muted">
            We believe style is a personal expression of confidence,
            culture and individuality. MAISON ÉLAN celebrates the
            modern African woman through thoughtfully curated
            fashion and timeless silhouettes.
          </p>

          <div className="mt-10">
            <Link
              href="/about"
              className="inline-flex items-center gap-8 border-b border-terracotta pb-3 text-[10px] tracking-[0.2em] text-cocoa uppercase transition hover:text-terracotta"
            >
              Discover our story
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <p className="mt-16 font-serif text-2xl italic text-cocoa/70">
            Elegance has no boundaries.
          </p>
        </div>

      </div>
    </section>
  );
}
