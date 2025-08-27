import AboutIntro from "@/components/AboutIntro";
import Quote from "@/components/Quote";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Awards from "@/components/Awards";
import Journey from "@/components/Journey";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <main className="flex flex-col bg-black">
      <AboutIntro />
      <Quote />
      <Team />
      <Awards />
      <Stats />
      <Journey />
      <WhyUs />
      <FAQ />
    </main>
  );
}
