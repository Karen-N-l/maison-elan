import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    name: "The Power Suit",
    category: "Statement tailoring",
    price: "KSh 8,500",
    image:
      "https://images.pexels.com/photos/5668777/pexels-photo-5668777.jpeg?auto=compress&cs=tinysrgb&w=800",
    tag: "New arrival",
  },
  {
    name: "The Ruby Gown",
    category: "Evening wear",
    price: "KSh 7,800",
    image:
      "https://cdn.shopify.com/s/files/1/0493/2124/6886/files/134_a31a5440-0ed3-4dbf-93a5-cfd109336b8e.jpg?v=1722975797",
    tag: "Bestseller",
  },
  {
    name: "The Denim Edit",
    category: "Casual essentials",
    price: "KSh 6,800",
    image:
      "https://static.wixstatic.com/media/38c0b8_9e8b3f5736ac47f1b01c0bf5d24168c4~mv2.jpg/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/38c0b8_9e8b3f5736ac47f1b01c0bf5d24168c4~mv2.jpg",
    tag: "Limited edition",
  },
  {
    name: "The City Classic",
    category: "Everyday style",
    price: "KSh 9,200",
    image:
      "https://veryimportantpeople.fr/var/plain_site/storage/images/people/blackbeautybag/8259593-1-fre-FR/Blackbeautybag_fiche.jpg",
    tag: "New arrival",
  },
];

export default function NewArrivals() {
  return (
    <section className="bg-[#F5E7E3] px-5 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] tracking-[0.3em] text-terracotta uppercase">
              Freshly curated
            </p>

            <h2 className="font-serif text-5xl text-cocoa md:text-7xl">
              New <span className="italic">arrivals.</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-muted">
              Discover distinctive pieces celebrating confidence, individuality
              and contemporary African style.
            </p>
          </div>

          <Link
            href="/shop"
            className="flex w-fit items-center gap-3 border-b border-terracotta pb-2 text-[10px] tracking-widest text-cocoa uppercase transition hover:text-terracotta"
          >
            View all pieces
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
          {products.map((product) => (
            <Link href="/shop" key={product.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={`${product.name} - ${product.category}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-3 left-3 bg-cream px-3 py-2 text-[8px] tracking-widest text-cocoa uppercase md:top-5 md:left-5">
                  {product.tag}
                </span>

                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream text-cocoa transition group-hover:bg-terracotta group-hover:text-white md:right-5 md:bottom-5">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <div className="pt-4">
                <p className="text-[9px] tracking-widest text-muted uppercase">
                  {product.category}
                </p>

                <div className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="font-serif text-lg text-cocoa md:text-xl">
                    {product.name}
                  </h3>

                  <p className="text-xs text-cocoa">{product.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
