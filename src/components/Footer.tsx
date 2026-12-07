import { InstagramLogo, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { footer, practices, site } from "@/data/content";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-m-nowrap text-blue-200 transition-colors hover:text-gold-200 hover:underline">
      {children}
    </Link>
  );
}

function Menu({ title, gap = "gap-[10px]", children }: { title: string; gap?: string; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col items-start ${gap}`}>
      <p className="text-l-bold text-blue-200">{title}</p>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-grey-50">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-[30px] px-5 py-[60px] tablet:px-10 tablet:py-[90px] desktop:px-[60px]">
        <div className="flex flex-col gap-[60px] desktop:flex-row desktop:items-start">
          {/* Marca + contato */}
          <div className="flex flex-col gap-[60px] max-desktop:gap-10">
            <div className="flex flex-col items-start gap-5">
              <Link href="/#hero" className="flex items-center gap-[15px]">
                <Image src="/images/logo-dark.svg" alt="" width={60} height={40} className="h-auto w-[60px] max-tablet:w-10" />
                <span className="logo-text text-blue-200">{site.name}</span>
              </Link>
              <p className="text-m max-w-[432px] text-blue-200 desktop:max-w-[320px]">{footer.description}</p>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramLogo className="size-6 text-blue-200 transition-colors hover:text-gold-200" />
              </a>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-[10px]">
                <MapPin className="size-6 shrink-0 text-blue-200" />
                <span className="text-m text-blue-200">{site.address}</span>
              </div>
              <div className="flex items-center gap-[10px]">
                <Phone className="size-6 shrink-0 text-blue-200" />
                <a href={site.phoneHref} className="text-m text-blue-200 hover:underline">
                  {site.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Navegação */}
          <div className="flex flex-1 flex-wrap items-start gap-x-[60px] gap-y-10 desktop:flex-nowrap desktop:justify-end desktop:gap-x-10">
            <Menu title="Áreas de atuação" gap="gap-[15px]">
              <FooterLink href="/#practice-areas">Todas as áreas</FooterLink>
              {practices.map((p) => (
                <FooterLink key={p.slug} href="/#practice-areas">
                  {p.title === "Assessoria Trabalhista Empresarial" ? "Trabalhista Empresarial" : p.title}
                </FooterLink>
              ))}
            </Menu>
            <Menu title="Escritório">
              <FooterLink href="/#about">Sobre</FooterLink>
              <FooterLink href="/#team">Equipe</FooterLink>
              <FooterLink href="/#contact">Contato</FooterLink>
            </Menu>
            <Menu title="Recursos">
              <FooterLink href="/#faq">Perguntas frequentes</FooterLink>
              <FooterLink href="/#testimonials">Depoimentos</FooterLink>
              <FooterLink href="/#how-it-works">Como funciona</FooterLink>
            </Menu>
          </div>
        </div>

        <div className="h-px w-full bg-gold-200" />

        <p className="text-m text-blue-200">
          © 2026 Todos os direitos reservados —{" "}
          <Link href="/#hero" className="underline">
            Morseli &amp; Berto Advocacia
          </Link>
        </p>
      </div>
    </footer>
  );
}
