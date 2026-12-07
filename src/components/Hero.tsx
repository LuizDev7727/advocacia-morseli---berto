import { Star } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { hero, site } from "@/data/content";
import { Badge, ButtonLarge } from "./ui";

export function Hero() {
  return (
    <section id="hero" className="relative flex justify-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Estátua da Justiça com a balança"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(231deg, rgba(36,35,35,0) 26%, rgba(15,15,15,0.8) 66%)",
        }}
      />
      <div className="relative z-[1] flex h-svh min-h-[720px] w-full max-w-[1400px] items-end px-5 py-[60px] tablet:px-10 desktop:px-[60px]">
        <div className="flex w-full flex-col justify-end gap-[60px] desktop:max-w-[65%] desktop:gap-[120px]">
          <div className="flex flex-col items-start gap-[30px]">
            <div className="flex flex-col items-start gap-5">
              <Badge light>{hero.badge}</Badge>
              <h1 className="h1 text-white">{hero.title}</h1>
              <p className="text-l max-w-[700px] text-white">{hero.text}</p>
            </div>
            <ButtonLarge href={site.whatsapp} external>
              {hero.cta}
            </ButtonLarge>
          </div>

          {/* Avaliações de clientes */}
          <div className="flex items-center gap-[10px]">
            <div className="flex items-center">
              {hero.avatars.map((src, i) => (
                <span
                  key={src}
                  className="flex size-[55px] items-center justify-center rounded-full bg-blue-200-80"
                  style={{ marginLeft: i === 0 ? 0 : -12 }}
                >
                  <span className="relative size-11 overflow-hidden rounded-full">
                    <Image src={src} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                </span>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="flex" role="img" aria-label="5 estrelas">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} weight="fill" className="size-4 text-gold-100" />
                ))}
              </span>
              <span className="text-m text-white">{hero.trust}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
