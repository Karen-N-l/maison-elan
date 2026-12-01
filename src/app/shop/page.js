
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, SlidersHorizontal } from "lucide-react";

const products = [
  {
    id: 1,
    name: "The Zuri Print Set",
    category: "Sets",
    price: 8900,
    tag: "New arrival",
    image: "https://images.pexels.com/photos/33603070/pexels-photo-33603070.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: 2,
    name: "The Amani Colour Dress",
    category: "Dresses",
    price: 7800,
    tag: "Bestseller",
    image: "https://images.pexels.com/photos/34470393/pexels-photo-34470393.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: 3,
    name: "The Kente Statement Look",
    category: "Statement",
    price: 9600,
    tag: "Limited edition",
    image: "https://www.andrewtabitha.com/cdn/shop/collections/AXR_6002crop.jpg?v=1708957731",
  },
  {
    id: 4,
    name: "The Adire Edit",
    category: "Sets",
    price: 8500,
    tag: "New arrival",
    image: "https://images.pexels.com/photos/34584328/pexels-photo-34584328.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

const categories = ["All pieces", "Dresses", "Sets", "Statement"];

export default function ShopPage() {
  const [category, setCategory] = useState("All pieces");
  const [sort, setSort] = useState("featured");

  const visibleProducts = useMemo(() => {
    let items = category === "All pieces"
      ? [...products]
      : products.filter((p) => p.category === category);

    if (sort === "low") items.sort((a, b) => a.price - b.price);
    if (sort === "high") items.sort((a, b) => b.price - a.price);
    if (sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));
    return items;
  }, [category, sort]);

  return (
    <main className="overflow-hidden bg-[#F8F4EF] text-[#49342F]">
      <section className="bg-[#F1D9D5] px-5 py-12 md:px-12 lg:py-16">
        <div className="mx-auto grid max-w-[1500px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="py-5 lg:py-12">
            <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#B66E60]">
              MAISON ÉLAN · The African edit
            </p>
            <h1 className="font-serif text-6xl leading-[0.92] sm:text-7xl xl:text-[100px]">
              Wear your
              <br />
              <span className="italic">heritage.</span>
            </h1>
            <p className="mt-7 max-w-md text-sm leading-7 text-[#806D64]">
              A celebration of modern African femininity. Discover expressive
              silhouettes, rich colours and thoughtfully selected pieces
              made to stand out.
            </p>
            <Link href="#collection" className="mt-9 inline-flex items-center gap-8 bg-[#B96F60] px-7 py-4 text-[10px] uppercase tracking-widest text-white transition hover:bg-[#49342F]">
              Explore the collection <ArrowUpRight size={16} />
            </Link>
            <div className="mt-12 flex items-center gap-4">
              <span className="h-px w-12 bg-[#B96F60]" />
              <span className="font-serif text-lg italic">Rooted in culture. Styled for today.</span>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/36982873/pexels-photo-36982873.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="African fashion editorial with colourful styling"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="absolute bottom-5 left-5 bg-[#F8F4EF] px-5 py-4 sm:bottom-8 sm:left-8">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#B96F60]">The latest expression</p>
              <p className="mt-1 font-serif text-2xl">Made to be remembered.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-[1500px] px-5 py-20 md:px-12 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#B96F60]">Curated with intention</p>
            <h2 className="font-serif text-5xl sm:text-6xl">
              Pieces with <span className="italic">presence.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#89766D]">
              From everyday statements to moments worth dressing up for.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#89766D]">
            <SlidersHorizontal size={15} />
            <label htmlFor="sort">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="border-b border-[#B9A18E] bg-transparent px-2 py-2 text-[#49342F] outline-none">
              <option value="featured">Featured</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div className="mb-9 flex flex-wrap gap-3 border-b border-[#EADBD5] pb-5">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={`px-5 py-3 text-[9px] uppercase tracking-[0.15em] transition ${category === item ? "bg-[#49342F] text-[#F8F4EF]" : "border border-[#DCC8BE] text-[#806D64] hover:border-[#49342F] hover:text-[#49342F]"}`}>
              {item}
            </button>
          ))}
        </div>

        <div className="mb-6 flex justify-between text-[10px] uppercase tracking-widest text-[#89766D]">
          <span>{visibleProducts.length} pieces to discover</span>
          <span>Designed to make an impression</span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {visibleProducts.map((product, index) => (
            <article key={product.id} className="group min-w-0">
              <Link href="/contact" className="block">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EADBD5]">
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 bg-[#F8F4EF] px-3 py-2 text-[8px] uppercase tracking-widest">{product.tag}</span>
                  <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F4EF] transition group-hover:bg-[#B96F60] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="pt-4">
                  <p className="text-[9px] uppercase tracking-widest text-[#B96F60]">{product.category}</p>
                  <div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <h3 className="font-serif text-lg leading-tight sm:text-xl">{product.name}</h3>
                    <p className="shrink-0 text-xs">KSh {product.price.toLocaleString("en-KE")}</p>
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-[9px] uppercase tracking-widest text-[#89766D] opacity-0 transition group-hover:opacity-100">
                    Discover piece <ArrowUpRight size={13} />
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-20 border-t border-[#EADBD5] pt-8 text-center">
          <p className="font-serif text-3xl italic">Elegance, with an African soul.</p>
          <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-[#89766D]">MAISON ÉLAN · Nairobi, Kenya</p>
        </div>
      </section>
    </main>
  );
}
