
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const featured = {
  title: "The art of making a statement",
  category: "AFRICAN COUTURE",
  image: "https://i0.wp.com/clipkulture.com/wp-content/uploads/2024/08/Ankara-Ball-Gown-10-1.jpg?resize=700%2C762&ssl=1",
  href: "https://clipkulture.com/8-ankara-ball-gowns-that-stand-out-in-2024/",
  description:
    "From dramatic Ankara ball gowns to beautifully sculpted silhouettes, discover the artistry behind unforgettable fashion.",
};

const articles = [
  {
    category: "STYLE INSPIRATION",
    title: "The beauty of bold African prints",
    description: "A celebration of colour, texture and expressive contemporary design.",
    image: "https://styleafrique.com/wp-content/uploads/2024/11/447815702_1005098544644497_1695760681926428446_n-768x960.jpg",
    href: "https://styleafrique.com/2024/11/06/11-african-fashion-brands-everyone-is-wearing/",
  },
  {
    category: "DESIGN & ARTISTRY",
    title: "When tradition meets couture",
    description: "Discover the beauty of heritage textiles transformed into modern statement pieces.",
    image: "https://i.pinimg.com/474x/35/23/34/352334d1563338b109303f1ab6001774.jpg",
    href: "https://tyitelle.wordpress.com/2020/01/19/fashion-duaba-serwa-ghana/",
  },
  {
    category: "THE DESIGNER EDIT",
    title: "The drama of a beautiful silhouette",
    description: "Sculptural shapes, intricate details and the confidence of exceptional dressing.",
    image: "https://espace-africain.com/cdn/shop/files/IMG_0073.png?v=1764949751&width=1946",
    href: "https://espace-africain.com/",
  },
  {
    category: "FASHION CULTURE",
    title: "African fashion in full expression",
    description: "A visual celebration of the creativity and individuality shaping African fashion.",
    image: "https://vlisco.com/cdn/shop/files/1000x1000_8.jpg?v=1765265337&width=768",
    href: "https://vlisco.com/",
  },
];

export default function JournalPage() {
  return (
    <main className="overflow-hidden bg-[#F8F4EF] text-[#49342F]">
      <section className="bg-[#F1D9D5] px-6 py-16 text-center md:py-24">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C98576]">
          THE MAISON ÉLAN JOURNAL
        </p>
        <h1 className="font-serif text-6xl md:text-8xl">
          Stories of <span className="italic">style.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-[#806B63]">
          Fashion, culture and inspiration celebrating the beauty
          of contemporary African elegance.
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
        <p className="mb-8 text-[10px] tracking-[0.25em] text-[#C98576]">
          THE EDITOR'S PICK
        </p>
        <article className="grid overflow-hidden bg-[#F1D9D5] md:grid-cols-2">
          <div className="min-h-[400px] md:min-h-[570px]">
            <img
              src={featured.image}
              alt="African couture ball gown editorial"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-7 py-12 md:px-14 lg:px-20">
            <p className="mb-6 text-[10px] tracking-[0.25em] text-[#C98576]">
              {featured.category} · FEATURED STORY
            </p>
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              {featured.title}
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#806B63]">
              {featured.description}
            </p>
            <a
              href={featured.href}
              target="_blank"
              rel="noreferrer"
              className="mt-9 flex w-fit items-center gap-3 border-b border-[#C98576] pb-3 text-[10px] tracking-widest"
            >
              READ THE STORY <ArrowUpRight size={15} />
            </a>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-20 md:px-12 md:pb-28">
        <div className="mb-10">
          <p className="mb-4 text-[10px] tracking-[0.25em] text-[#C98576]">
            FASHION & INSPIRATION
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">
            The journal edit.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <article key={article.title} className="group">
              <a href={article.href} target="_blank" rel="noreferrer">
                <div className="aspect-[3/4] overflow-hidden bg-[#F1D9D5]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mb-3 mt-5 text-[9px] tracking-[0.2em] text-[#C98576]">
                  {article.category}
                </p>
                <h3 className="font-serif text-2xl leading-snug">
                  {article.title}
                </h3>
                <p className="mt-3 text-xs leading-7 text-[#806B63]">
                  {article.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[9px] tracking-widest text-[#A77C70]">
                  READ MORE <ArrowUpRight size={13} />
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#F1D9D5] px-6 py-20 text-center md:py-24">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C98576]">
          A LITTLE MORE ÉLAN
        </p>
        <h2 className="font-serif text-4xl md:text-6xl">
          Stay inspired. <span className="italic">Stay elegant.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#806B63]">
          Explore beautiful fashion, discover new inspiration
          and celebrate your own expression of style.
        </p>
        <Link
          href="/collections"
          className="mt-8 inline-flex items-center gap-4 bg-[#C98576] px-8 py-4 text-[10px] tracking-widest text-white transition hover:bg-[#B87568]"
        >
          EXPLORE COLLECTIONS <ArrowUpRight size={15} />
        </Link>
      </section>
    </main>
  );
}
