import { About } from "@/components/About";
import { ContactSection } from "@/components/ContactSection";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Practices } from "@/components/Practices";
import { Steps } from "@/components/Steps";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Practices />
      <Team />
      <Testimonials />
      <Steps />
      <Faq />
      <ContactSection />
    </>
  );
}
