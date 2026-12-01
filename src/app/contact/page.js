
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Camera, MapPin } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", email: "", subject: "General enquiry", message: "",
  });

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    window.location.href = `mailto:hello@maisonelan.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  const field = "w-full border-b border-[#DCCBC4] bg-transparent py-4 text-sm outline-none placeholder:text-[#A8948B] focus:border-[#C98576]";

  return (
    <main className="overflow-hidden bg-[#F8F4EF] text-[#49342F]">
      <section className="bg-[#F1D9D5] px-6 py-16 text-center md:py-20">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C98576]">MAISON ÉLAN · WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1 className="font-serif text-6xl md:text-8xl">Let's <span className="italic">connect.</span></h1>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-[#806B63]">Whether you have a question about a piece, an order or a collaboration, our door is always open.</p>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-14 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div>
          <div className="relative">
            <img src="https://images.squarespace-cdn.com/content/v1/5c34764c297114ca20d6777b/1692781617207-YH7K973V1X3A9XQUSICI/BOSS_FW23_Global_Campaign_Naomi_Campbell_001__image-mid-res.jpeg" alt="Luxury fashion campaign" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute bottom-0 left-0 bg-[#F1D9D5] px-6 py-5">
              <p className="font-serif text-2xl italic">Here for you.</p>
              <p className="mt-1 text-[9px] tracking-[0.2em] text-[#C98576]">THE MAISON ÉLAN EXPERIENCE</p>
            </div>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2">
            <div>
              <Mail size={18} className="mb-4 text-[#C98576]" />
              <p className="mb-2 text-[9px] tracking-widest text-[#A77C70]">EMAIL US</p>
              <a href="mailto:hello@maisonelan.com" className="text-sm hover:text-[#C98576]">hello@maisonelan.com</a>
            </div>
            <div>
              <MapPin size={18} className="mb-4 text-[#C98576]" />
              <p className="mb-2 text-[9px] tracking-widest text-[#A77C70]">OUR HOME</p>
              <p className="text-sm">Nairobi, Kenya</p>
            </div>
          </div>

          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 text-sm hover:text-[#C98576]">
            <Camera size={18} /> Follow our world on Instagram <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="py-2 lg:py-8">
          <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C98576]">GET IN TOUCH</p>
          <h2 className="font-serif text-4xl md:text-5xl">Send us a message.</h2>
          <p className="mt-5 text-sm leading-7 text-[#806B63]">Fill in the details below and tell us how we can help. We look forward to hearing from you.</p>

          <form onSubmit={submit} className="mt-10 space-y-7">
            <div>
              <label className="text-[10px] tracking-widest">YOUR NAME</label>
              <input name="name" value={form.name} onChange={update} required placeholder="Enter your name" className={field} />
            </div>
            <div>
              <label className="text-[10px] tracking-widest">EMAIL ADDRESS</label>
              <input name="email" type="email" value={form.email} onChange={update} required placeholder="Enter your email" className={field} />
            </div>
            <div>
              <label className="text-[10px] tracking-widest">SUBJECT</label>
              <select name="subject" value={form.subject} onChange={update} className={field}>
                {["General enquiry", "Order enquiry", "Product information", "Returns and exchanges", "Partnership and collaboration"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] tracking-widest">YOUR MESSAGE</label>
              <textarea name="message" value={form.message} onChange={update} required rows={4} placeholder="How can we help you?" className={`${field} resize-none`} />
            </div>
            <button type="submit" className="flex w-full items-center justify-between bg-[#C98576] px-7 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#B87568]">
              SEND YOUR MESSAGE <ArrowUpRight size={17} />
            </button>
          </form>
        </div>
      </section>

      <section className="bg-[#F1D9D5] px-6 py-16 text-center md:py-20">
        <p className="mb-4 text-[10px] tracking-[0.3em] text-[#C98576]">A WORLD OF ELEGANCE</p>
        <h2 className="font-serif text-4xl md:text-5xl">Your next favourite look awaits.</h2>
        <Link href="/shop" className="mt-7 inline-flex items-center gap-3 border-b border-[#C98576] pb-2 text-[10px] tracking-widest">EXPLORE THE COLLECTION <ArrowUpRight size={15} /></Link>
      </section>
    </main>
  );
}
