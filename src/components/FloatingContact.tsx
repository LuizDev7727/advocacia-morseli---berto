import { PhoneCall } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { site } from "@/data/content";

/* Botão flutuante de contato: fixo no canto, sempre no formato compacto. */
export function FloatingContact() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[55] flex justify-center tablet:bottom-[60px]">
      <div className="flex w-full max-w-[1400px] justify-end px-5 tablet:px-10 desktop:px-[60px]">
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com um advogado pelo WhatsApp"
          title="Fale com um advogado hoje"
          className="pointer-events-auto relative rounded-full bg-gold-100 p-1 transition-transform duration-300 ease-out hover:scale-105"
        >
          <span className="flex size-[60px] items-center justify-center rounded-full bg-blue-200">
            <Image src="/images/logo-light.svg" alt="" width={60} height={40} className="h-auto w-[34px]" />
          </span>
          <span className="absolute -right-[5px] -top-[5px] flex rounded-full bg-gold-100 p-[6px]">
            <PhoneCall weight="fill" className="size-4 text-black" />
          </span>
        </a>
      </div>
    </div>
  );
}
