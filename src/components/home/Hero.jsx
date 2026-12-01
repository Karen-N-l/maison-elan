
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f1d9d5] px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto grid max-w-[1500px] items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative z-10 py-8 lg:py-16">
          <p className="mb-6 text-[10px] tracking-[0.3em] text-terracotta uppercase">
            The spring / summer edit · 2026
          </p>

          <h1 className="font-serif text-6xl leading-[0.9] text-cocoa sm:text-7xl lg:text-[100px]">
            Wear your
            <br />
            <span className="italic">own story.</span>
          </h1>

          <p className="mt-7 max-w-sm text-sm leading-7 text-muted">
            A curated world of modern femininity, timeless silhouettes and
            pieces that make every moment feel special.
          </p>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center gap-8 bg-terracotta px-7 py-4 text-[10px] tracking-[0.15em] text-white uppercase transition hover:bg-cocoa"
          >
            Explore the collection <ArrowRight size={16} />
          </Link>

          <p className="mt-12 font-serif text-xl italic text-cocoa/70">
            Made for the moments that matter.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[650px]">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src="https://framerusercontent.com/images/TJBkiHgovsr9gBGtiyeQkOGzoU.png?height=1280&width=1024"
              alt="African woman in an elegant ivory tailored outfit"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute -bottom-5 -left-3 w-48 bg-cream p-4 shadow-lg sm:-left-8 sm:w-56 sm:p-5">
            <p className="text-[9px] tracking-[0.2em] text-terracotta uppercase">
              The new collection
            </p>

            <p className="mt-2 font-serif text-2xl leading-tight text-cocoa">
              A season of effortless elegance.
            </p>

            <Link
              href="/collections"
              className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[9px] tracking-widest text-cocoa uppercase"
            >
              Discover more <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="absolute -right-2 top-8 hidden bg-terracotta px-5 py-4 text-center text-white sm:block">
            <p className="font-serif text-3xl">É</p>
            <p className="text-[8px] tracking-widest uppercase">
              Est. 2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
