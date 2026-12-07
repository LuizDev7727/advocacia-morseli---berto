"use client";

import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { faq, site } from "@/data/content";
import { Reveal } from "./Reveal";
import { ButtonLarge, SectionTitle } from "./ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white">
      <div className="section-container flex flex-col gap-[60px] desktop:flex-row desktop:items-start">
        {/* Título + chamada para contato (fixo ao rolar no desktop) */}
        <Reveal className="flex flex-col gap-[30px] desktop:sticky desktop:top-[150px] desktop:max-w-[40%] desktop:flex-1">
          <div className="flex flex-col gap-5">
            <SectionTitle badge={faq.badge} title={faq.title} />
            <p className="text-m text-grey-150">{faq.text}</p>
          </div>
          <div>
            <ButtonLarge href={site.whatsapp} external>
              Tirar outra dúvida
            </ButtonLarge>
          </div>
        </Reveal>
        <div className="flex flex-col gap-[60px] desktop:max-w-[60%] desktop:flex-1">
          <ul className="flex flex-col gap-5">
            {faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="rounded-[10px] bg-grey-50">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-[10px] p-5 text-left"
                  >
                    <span className="text-m-bold max-w-[80%] text-blue-200">{item.q}</span>
                    <CaretDown
                      className={`size-[21px] shrink-0 text-blue-200 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-m px-5 pb-5 text-grey-150">{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
