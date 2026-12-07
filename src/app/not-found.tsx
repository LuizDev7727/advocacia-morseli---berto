import Image from "next/image";
import { ButtonLarge } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative flex h-svh min-h-[600px] flex-col items-center justify-center gap-[30px] overflow-hidden px-5">
      <Image src="/images/court.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-blue-100-70" />
      <div className="relative z-[1] flex max-w-[600px] flex-col items-center gap-[10px] text-center">
        <h1 className="text-[80px] font-medium leading-none text-white tablet:text-[100px]">404</h1>
        <p className="text-m-nowrap text-white">
          Parece que a página que você procura não está aqui. Talvez ela esteja descansando, como todos nós precisamos às vezes.
        </p>
      </div>
      <div className="relative z-[1]">
        <ButtonLarge href="/#hero" tone="black">
          Voltar ao início
        </ButtonLarge>
      </div>
    </section>
  );
}
