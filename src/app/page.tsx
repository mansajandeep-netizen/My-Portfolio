import { Hero } from "@/components/hero/Hero";
import { SectionPager } from "@/components/layout/SectionPager";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { RockyTech } from "@/components/sections/RockyTech";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <SectionPager />
      <Hero />
      <Work />
      <About />
      <Expertise />
      <Capabilities />
      <RockyTech />
      <Experience />
      <Contact />
    </>
  );
}
