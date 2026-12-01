
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const values = [
  ["01", "Individuality", "Celebrating women who express their personality through confident, distinctive style."],
  ["02", "African Influence", "Bringing the beauty of African fashion into contemporary silhouettes and modern dressing."],
  ["03", "Modern Elegance", "Beautiful details, graceful designs and timeless pieces for every special moment."],
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#F8F4EF] text-[#49342F]">
      <section className="grid bg-[#F1D9D5] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-7 py-20 md:px-16 lg:px-20 lg:py-28">
          <p className="mb-7 text-[10px] tracking-[0.3em] text-[#C98576]">
            THE WORLD OF MAISON ÉLAN
          </p>
          <h1 className="font-serif text-6xl leading-[1.05] md:text-8xl">
            Elegance is
            <br />
            <span className="italic">an attitude.</span>
          </h1>
          <p className="mt-8 max-w-md text-sm leading-8 text-[#806B63]">
            A celebration of modern femininity, African influence
            and the beauty of expressing your own style.
          </p>
          <Link href="/collections" className="mt-9 flex w-fit items-center gap-8 bg-[#C98576] px-7 py-4 text-[10px] tracking-widest text-white hover:bg-[#B87568]">
            EXPLORE OUR WORLD <ArrowUpRight size={16} />
          </Link>
          <p className="mt-12 font-serif text-lg italic text-[#A77C70]">
            Made for the moments that matter.
          </p>
        </div>
        <div className="min-h-[480px] lg:min-h-[650px]">
          <img
            src="https://tubowoman.com/cdn/shop/articles/TA__1913_1_2048x.jpg?v=1727157332"
            alt="African luxury fashion campaign"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 py-20 md:px-12 lg:grid-cols-2 lg:py-28">
        <div className="relative">
          <img
            src="https://vlisco.com/cdn/shop/files/VLISCO_SATIN_ROYAL_Kinshasa3702_A3_300dp_sRGB.jpg?v=1722957177&width=1600"
            alt="African-inspired fashion editorial"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute -bottom-5 -right-2 bg-[#F1D9D5] p-6 md:-right-5">
            <p className="font-serif text-3xl italic">Rooted in beauty.</p>
            <p className="mt-2 text-[9px] tracking-widest text-[#C98576]">EXPRESSED THROUGH STYLE</p>
          </div>
        </div>
        <div className="lg:pl-10">
          <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C98576]">OUR STORY</p>
          <h2 className="font-serif text-5xl leading-tight md:text-6xl">
            Where culture meets <span className="italic">contemporary style.</span>
          </h2>
          <div className="mt-7 space-y-5 text-sm leading-8 text-[#806B63]">
            <p>MAISON ÉLAN is a contemporary fashion concept inspired by the confidence, creativity and individuality of the modern woman.</p>
            <p>Our aesthetic brings together the expressive beauty of African fashion and the refined simplicity of modern luxury.</p>
            <p>We believe every outfit should tell a story and every woman should feel extraordinary in what she wears.</p>
          </div>
          <Link href="/shop" className="mt-8 inline-flex items-center gap-3 border-b border-[#C98576] pb-3 text-[10px] tracking-widest hover:text-[#C98576]">
            DISCOVER THE COLLECTION <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <section className="bg-[#F1D9D5] px-6 py-24 text-center md:py-32">
        <p className="mb-6 text-[10px] tracking-[0.3em] text-[#C98576]">OUR PHILOSOPHY</p>
        <h2 className="mx-auto max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
          Style is not about fitting in.
          <span className="italic"> It is about standing out.</span>
        </h2>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-28">
        <div className="mb-14 text-center">
          <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C98576]">THE MAISON ÉLAN SIGNATURE</p>
          <h2 className="font-serif text-5xl">What we stand for.</h2>
        </div>
        <div className="grid gap-10 border-t border-[#EADBD5] pt-8 md:grid-cols-3 md:gap-12">
          {values.map(([number, title, text]) => (
            <div key={number}>
              <p className="mb-9 text-[10px] tracking-widest text-[#C98576]">{number}</p>
              <h3 className="mb-4 font-serif text-3xl">{title}</h3>
              <p className="text-sm leading-8 text-[#806B63]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F1D9D5] px-6 py-24 text-center md:py-32">
        <p className="mb-6 text-[10px] tracking-[0.3em] text-[#C98576]">THIS IS MAISON ÉLAN</p>
        <h2 className="mx-auto max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
          Make every entrance <span className="italic">unforgettable.</span>
        </h2>
        <Link href="/shop" className="mt-10 inline-flex items-center gap-5 bg-[#C98576] px-8 py-4 text-[10px] tracking-widest text-white hover:bg-[#B87568]">
          SHOP THE COLLECTION <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
