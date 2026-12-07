import { Star } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { testimonials } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./ui";

type Item = (typeof testimonials.items)[number];

/* Posição de cada card no mural (desktop, grade de 12 colunas). */
const layout = [
  "desktop:col-span-5",
  "desktop:col-span-4",
  "desktop:col-span-3",
  "desktop:col-span-7",
  "desktop:col-span-5",
];

function Review({ item, dark }: { item: Item; dark: boolean }) {
  return (
    <figure
      className={`flex h-full flex-col justify-between gap-[30px] rounded-[14px] p-[30px] ${dark ? "bg-blue-200" : "bg-grey-50"}`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-[10px]">
          <span className="relative size-10 shrink-0 overflow-hidden rounded-full">
            <Image src={item.image} alt="" fill sizes="40px" className="object-cover" />
          </span>
          <span className={`text-s flex items-center gap-1 ${dark ? "text-white" : "text-blue-200"}`}>
            {item.stars},0
            <span className="flex" role="img" aria-label={`${item.stars} estrelas`}>
              {Array.from({ length: item.stars }, (_, i) => (
                <Star key={i} weight="fill" className="size-4 text-gold-100" />
              ))}
            </span>
          </span>
        </div>
        <blockquote className={`text-m ${dark ? "text-white" : "text-blue-200"}`}>“{item.review}”</blockquote>
      </div>
      <figcaption className={`text-m-bold ${dark ? "text-white" : "text-blue-200"}`}>{item.name}</figcaption>
    </figure>
  );
}

export function Testimonials() {
  const items = testimonials.items;
  return (
    <section id="testimonials" className="bg-white">
      <div className="section-container flex flex-col gap-[30px] tablet:gap-[60px]">
        <Reveal>
          <SectionTitle badge={testimonials.badge} title={testimonials.title} />
        </Reveal>
        <div className="grid gap-5 tablet:grid-cols-2 desktop:grid-cols-12">
          {items.map((item, i) => (
            <Reveal key={item.name} delay={i * 100} className={layout[i] ?? "desktop:col-span-4"}>
              <Review item={item} dark={i === 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
