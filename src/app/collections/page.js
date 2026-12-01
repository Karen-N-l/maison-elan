
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    name: "The Gala Edit",
    category: "LUXURY EVENING WEAR",
    image:
      "https://tubowoman.com/cdn/shop/articles/TA__1913_1_2048x.jpg?v=1727157332",
  },
  {
    name: "The Royal Edit",
    category: "TIMELESS COUTURE",
    image:
      "https://luxferity.com/up/blog/content/imane-ayissi-autumn-winter-2025-26-couture-collection-ikorrok-look-24-1200x2132.jpg",
  },
  {
    name: "The Ankara Edit",
    category: "AFRICAN PRINT COUTURE",
    image:
      "https://tyitelle.wordpress.com/wp-content/uploads/2020/01/74238101_10156946557602636_7710510445819330560_o.jpg?w=1024",
  },
  {
    name: "The Midnight Edit",
    category: "DRAMATIC SILHOUETTES",
    image:
      "https://tubowoman.com/cdn/shop/files/20191109-_K4A9002_2048x.jpg?v=1675427454",
  },
  {
    name: "The Red Carpet Edit",
    category: "STATEMENT GOWNS",
    image:
      "https://cdn.shopify.com/s/files/1/0493/2124/6886/files/134_a31a5440-0ed3-4dbf-93a5-cfd109336b8e.jpg?v=1722975797",
  },
  {
    name: "The Emerald Edit",
    category: "COLOUR & ELEGANCE",
    image:
      "https://static.sayidaty.net/2025-11/461585.jpg?VersionId=dgO0xYhy5flGqiH6Nss.rbeIXkpe7nXT",
  },
  {
    name: "The Golden Edit",
    category: "GOLDEN GLAMOUR",
    image:
      "https://static.wixstatic.com/media/912c3b_abd5e0bbaf854a7ea8277fcb66c9a97b~mv2.jpg/v1/fill/w_980%2Ch_1470%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/912c3b_abd5e0bbaf854a7ea8277fcb66c9a97b~mv2.jpg",
  },
  {
    name: "The Black Tie Edit",
    category: "EVENING COUTURE",
    image:
      "https://www.hermioneelma.com/cdn/shop/files/863F9D93-8ACF-44CE-9313-996672B47BEF_1200x1200.png?v=1716908045",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-[#F8F4EF] text-[#49342F]">
      <section className="bg-[#F1D9D5] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C98576]">
            MAISON ÉLAN · THE COLLECTIONS
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="font-serif text-5xl leading-[1.05] md:text-7xl">
              Find your <span className="italic">style.</span>
            </h1>

            <p className="max-w-sm text-sm leading-7 text-[#806B63]">
              Discover a world of African luxury, exquisite
              silhouettes and unforgettable statement pieces.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-12 md:px-12 md:py-16">
        <div className="mb-7 flex items-center justify-between">
          <p className="text-[10px] tracking-[0.22em] text-[#C98576]">
            EXPLORE THE EDIT
          </p>
          <p className="text-[10px] text-[#89766D]">
            08 COLLECTIONS
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
          {collections.map((item) => (
            <Link
              href="/shop"
              key={item.name}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE8E2]">
                <img
                  src={item.image}
                  alt={`${item.name} African luxury fashion`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F4EF] text-[#49342F] transition-colors group-hover:bg-[#C98576] group-hover:text-white">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-[9px] tracking-[0.2em] text-[#C98576]">
                  {item.category}
                </p>

                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-lg md:text-xl">
                    {item.name}
                  </h2>
                  <span className="text-xs text-[#89766D]">↗</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
