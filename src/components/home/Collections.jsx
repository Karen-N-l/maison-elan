
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    number: "01",
    name: "Everyday Elegance",
    subtitle: "Refined everyday style",
    image:
      "https://images.unsplash.com/photo-1772714601002-fbb0fea8a911?auto=format&fit=crop&w=900&q=85",
    style: "md:mt-16",
  },
  {
    number: "02",
    name: "Modern Muse",
    subtitle: "Contemporary tailoring",
    image:
      "https://images.unsplash.com/photo-1760320483926-5e3e4fe1c3fb?auto=format&fit=crop&w=900&q=85",
    style: "",
  },
  {
    number: "03",
    name: "After Hours",
    subtitle: "The art of evening dressing",
    image:
      "https://images.unsplash.com/photo-1742473717014-ca04e722e0b7?auto=format&fit=crop&w=900&q=85",
    style: "md:mt-10",
  },
];

export default function Collections() {
  return (
    <section className="bg-cream px-5 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] tracking-[0.3em] text-terracotta uppercase">
              Find your expression
            </p>

            <h2 className="font-serif text-5xl text-cocoa md:text-7xl">
              A collection of <span className="italic">moods.</span>
            </h2>
          </div>

          <Link
            href="/collections"
            className="flex w-fit items-center gap-3 border-b border-terracotta pb-2 text-[10px] tracking-widest text-cocoa uppercase transition hover:text-terracotta"
          >
            Explore all collections
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-3 md:gap-5">
          {collections.map((item) => (
            <Link
              href="/collections"
              key={item.number}
              className={`group ${item.style}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-blush">
                <img
                  src={item.image}
                  alt={`${item.name} African womenswear editorial`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/50 via-transparent to-transparent" />

                <span className="absolute top-5 left-5 font-serif text-2xl text-white">
                  {item.number}
                </span>

                <div className="absolute right-5 bottom-6 left-5 text-white">
                  <p className="mb-2 text-[9px] tracking-[0.2em] uppercase">
                    {item.subtitle}
                  </p>

                  <div className="flex items-end justify-between">
                    <h3 className="font-serif text-3xl md:text-4xl">
                      {item.name}
                    </h3>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 transition group-hover:bg-white group-hover:text-cocoa">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
