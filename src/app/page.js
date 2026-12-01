
import Hero from "@/components/home/Hero";
import Collections from "@/components/home/Collections";
import NewArrivals from "@/components/home/NewArrivals";
import Campaign from "@/components/home/Campaign";

export default function Home() {
  return (
    <main>
      <Hero />
      <Collections />
      <NewArrivals />
      <Campaign />
    </main>
  );
}
