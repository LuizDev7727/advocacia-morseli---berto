import { type Practice, practices, practicesSection } from "@/data/content";
import { Reveal } from "./Reveal";
import { PracticeCard } from "./PracticeCard";
import { SectionTitle } from "./ui";

export function Practices() {
  return (
    <section id="practice-areas" className="bg-white">
      <div className="section-container flex flex-col gap-[30px] tablet:gap-[60px]">
        <Reveal className="flex flex-col gap-5 desktop:flex-row desktop:items-end desktop:gap-[60px]">
          <div className="flex-1">
            <SectionTitle badge={practicesSection.badge} title={practicesSection.title} />
          </div>
          <p className="text-m-nowrap flex-1 text-grey-150">{practicesSection.text}</p>
        </Reveal>
        <div className="flex flex-col items-center gap-[30px]">
          {practices.map((p, i) => (
            <Reveal key={p.slug} className="w-full">
              <PracticeCard practice={p} dark={i % 2 === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
