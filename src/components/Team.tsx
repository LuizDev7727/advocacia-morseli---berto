import Image from "next/image";
import { team } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./ui";

export function Team() {
  return (
    <section id="team" className="bg-white">
      <div className="section-container flex flex-col items-center gap-[30px] tablet:gap-[60px]">
        <Reveal className="flex w-full max-w-[800px] flex-col items-center gap-5 text-center">
          <SectionTitle badge={team.badge} title={team.title} align="center" />
          <p className="text-m-nowrap text-grey-150">{team.text}</p>
        </Reveal>
        <div className="grid w-full max-w-[760px] gap-[60px] tablet:grid-cols-2">
          {team.lawyers.map((l, i) => (
            <Reveal key={l.name} delay={i * 120} className="mx-auto flex w-full max-w-[320px] flex-col items-center gap-[10px]">
              <div className="relative aspect-[0.7] w-full">
                <div className="absolute left-1/2 top-1/2 h-[95%] w-[90%] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
                  <Image src={l.image} alt={l.alt} fill sizes="320px" className="object-cover object-top" />
                </div>
                <Image src="/images/portrait-frame.png" alt="" fill sizes="320px" className="pointer-events-none object-fill" />
              </div>
              <div className="flex flex-col items-center gap-[5px] text-center">
                <p className="text-l-bold text-blue-200">{l.name}</p>
                <p className="text-m-nowrap text-grey-150">{l.title}</p>
                <p className="text-m-nowrap text-grey-150">{l.job}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
