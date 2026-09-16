import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Journey } from "@/components/Journey";
import { Work } from "@/components/Work";
import { Recognition } from "@/components/Recognition";
import { Teaching } from "@/components/Teaching";
import { Writing } from "@/components/Writing";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Journey />
      <Work />
      <Recognition />
      <Teaching />
      <Writing />
      <Contact />
    </>
  );
}
