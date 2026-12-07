import Image from "next/image";
import { steps } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./ui";

export function Steps() {
  return (
    <section id="how-it-works" className="bg-white">
      <div className="section-container flex flex-col items-center gap-[30px] tablet:gap-[60px]">
        <Reveal className="flex w-full max-w-[800px] flex-col items-center gap-5 text-center">
          <SectionTitle badge={steps.badge} title={steps.title} align="center" />
          <p className="text-m-nowrap text-grey-150">{steps.text}</p>
        </Reveal>
        <div className="grid w-full gap-[30px] desktop:grid-cols-3">
          {steps.items.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <article className="group relative flex h-[600px] items-end overflow-hidden rounded-[14px] p-5">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 1200px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="relative z-[1] flex w-full flex-col gap-[15px] rounded-[14px] bg-blue-100-80 p-5 backdrop-blur-[5px]">
                  <span className="text-m-bold flex size-9 items-center justify-center rounded-full bg-gold-100 text-blue-200">
                    {s.n}
                  </span>
                  <h3 className="text-l-bold text-white">{s.title}</h3>
                  <p className="text-m text-grey-50">{s.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
