import {
  ChatCircleDots,
  Percent,
  Trophy,
  Users,
} from "@phosphor-icons/react/dist/ssr";
import { about } from "@/data/content";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./ui";

const icons = { users: Users, trophy: Trophy, chat: ChatCircleDots };

export function About() {
  return (
    <section id="about" className="bg-white">
      <div className="section-container">
        <div className="grid gap-[60px] desktop:grid-cols-2">
          {/* Texto + diferenciais */}
          <div className="flex flex-col justify-between gap-20">
            <Reveal className="flex flex-col gap-5">
              <SectionTitle badge={about.badge} title={about.title} />
              <p className="text-m-nowrap text-grey-150">{about.text}</p>
            </Reveal>
            <div className="flex flex-col gap-[30px]">
              {about.features.map((f, i) => {
                const Icon = icons[f.icon as keyof typeof icons];
                return (
                  <Reveal key={f.title} delay={i * 100} className="flex items-start gap-[15px]">
                    <span className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-gold-100">
                      <Icon className="size-6 text-gold-200" />
                    </span>
                    <div className="flex flex-col gap-[5px]">
                      <h3 className="text-l-bold text-blue-200">{f.title}</h3>
                      <p className="text-m text-grey-150">{f.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Métricas */}
          <div className="flex flex-col gap-[10px]">
              {about.metrics.map((m, i) => (
                <Reveal key={m.title} delay={i * 100} className="desktop:flex-1">
                  <div className="flex h-full flex-col justify-center gap-[10px] rounded-[14px] bg-grey-50 p-5 desktop:p-[30px]">
                    <div className="flex items-end gap-[5px]">
                      <div className="flex items-start">
                        <Counter end={m.end} start={1000} className="text-[40px] font-medium leading-[0.9] tabular-nums text-blue-200" />
                        <Percent className="size-5 text-blue-200" />
                      </div>
                      <span className="text-m-bold text-blue-200">{m.title}</span>
                    </div>
                    <p className="text-m-nowrap text-grey-150">{m.text}</p>
                  </div>
                </Reveal>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
