"use client";

import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { type FormEvent, useState } from "react";
import { contact, site } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./ui";

const label = "text-s text-gold-100";
const field =
  "h-10 w-full rounded-lg bg-white px-3 text-base text-blue-200 outline-none placeholder:text-grey-100 focus:ring-2 focus:ring-gold-100";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  // Sem backend: o formulário abre o WhatsApp com a mensagem pronta.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Olá! Meu nome é ${d.get("Name")}.\nE-mail: ${d.get("Email")}\nTelefone: ${d.get("Phone")}\nÁrea: ${d.get("Location")}\n\n${d.get("Message")}`;
    window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-blue-100">
      <Image src="/images/court.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="section-container relative z-[1] flex flex-col gap-[30px] tablet:gap-[60px]">
        <Reveal className="flex flex-col gap-5 desktop:flex-row desktop:items-end desktop:gap-[60px]">
          <div className="flex-1">
            <SectionTitle badge={contact.badge} title={contact.title} light />
          </div>
          <p className="text-l flex-1 text-grey-50">{contact.text}</p>
        </Reveal>

        <div className="flex flex-col gap-[60px] desktop:flex-row desktop:items-start">
          {/* Endereço, telefone e mapa */}
          <Reveal className="flex flex-1 flex-col gap-5">
            <div className="flex items-center gap-[10px]">
              <MapPin className="size-6 shrink-0 text-gold-100" />
              <span className="text-m text-grey-50">{site.address}</span>
            </div>
            <div className="flex items-center gap-[10px]">
              <Phone className="size-6 shrink-0 text-gold-100" />
              <a href={site.phoneHref} className="text-m text-grey-50 hover:underline">
                {site.phone}
              </a>
            </div>
            <div className="h-[405px] w-full overflow-hidden rounded-[14px]">
              <iframe
                title="Localização da Morseli & Berto Advocacia no Google Maps"
                src={site.mapsEmbed}
                className="size-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Reveal>

          {/* Formulário */}
          <Reveal delay={120} className="w-full flex-1">
            <form onSubmit={onSubmit} className="flex flex-col gap-[30px]">
              <div className="flex flex-col gap-[30px] tablet:flex-row">
                <label className="flex flex-1 flex-col gap-[5px]">
                  <span className={label}>Nome completo</span>
                  <input name="Name" type="text" required placeholder="Seu nome completo" className={field} />
                </label>
                <label className="flex flex-1 flex-col gap-[5px]">
                  <span className={label}>E-mail</span>
                  <input name="Email" type="email" required placeholder="voce@email.com" className={field} />
                </label>
              </div>
              <div className="flex flex-col gap-[30px] tablet:flex-row">
                <label className="flex flex-1 flex-col gap-[5px]">
                  <span className={label}>Telefone</span>
                  <input name="Phone" type="tel" required placeholder="(11) 90000-0000" className={field} />
                </label>
                <label className="flex flex-1 flex-col gap-[5px]">
                  <span className={label}>Área do direito</span>
                  <select name="Location" defaultValue="" required className={field}>
                    <option value="" disabled>
                      Selecione…
                    </option>
                    {contact.areas.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-[5px]">
                <span className={label}>Conte-nos sobre o seu caso</span>
                <textarea
                  name="Message"
                  required
                  placeholder="Conte brevemente o seu caso…"
                  className={`${field} h-[200px] resize-none py-3`}
                />
              </label>
              <button
                type="submit"
                className="text-m-bold h-[50px] w-full rounded-[30px] bg-gold-100 text-gold-200 transition-[filter] duration-300 hover:brightness-95"
              >
                {sent ? "Mensagem enviada!" : "Enviar mensagem"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
