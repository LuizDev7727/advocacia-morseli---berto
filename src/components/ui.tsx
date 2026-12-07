import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/* Selo de seção: louros dourados + texto (componente Badge do Framer) */
export function Badge({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-[7px]">
      <Image src="/images/laurel.svg" alt="" width={16} height={30} className="h-auto w-4" />
      <span
        className={`text-m-nowrap ${light ? "text-white" : "text-grey-150"}`}
      >
        {children}
      </span>
      <Image src="/images/laurel.svg" alt="" width={16} height={30} className="h-auto w-4 -scale-x-100" />
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  tone?: "brown" | "black";
  className?: string;
};

function ButtonLink({
  href,
  external,
  className,
  children,
}: {
  href: string;
  external?: boolean;
  className: string;
  children: ReactNode;
}) {
  if (external || href.startsWith("http") || href.startsWith("tel:")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const arrowBase =
  "absolute z-[2] size-5 transition-all duration-[400ms] ease-out";

/* Botão grande (hero e CTAs) */
export function ButtonLarge({ href, children, external, tone = "brown", className = "" }: ButtonProps) {
  const color = tone === "black" ? "text-black" : "text-gold-200";
  return (
    <ButtonLink
      href={href}
      external={external}
      className={`group relative inline-flex h-[50px] items-center overflow-hidden rounded-[30px] bg-gold-100 pl-[30px] pr-[50px] transition-[padding] duration-[400ms] ease-out hover:pl-[50px] hover:pr-[30px] ${className}`}
    >
      <span className={`text-m-bold relative z-[2] whitespace-nowrap ${color}`}>{children}</span>
      <ArrowUpRight className={`${arrowBase} right-[15px] group-hover:-right-5 ${color}`} />
      <ArrowUpRight className={`${arrowBase} -left-5 group-hover:left-[15px] ${color}`} />
    </ButtonLink>
  );
}

/* Botão pequeno (cards, header) */
export function ButtonSmall({ href, children, external, tone = "brown", className = "" }: ButtonProps) {
  const color = tone === "black" ? "text-black" : "text-gold-200";
  return (
    <ButtonLink
      href={href}
      external={external}
      className={`group relative inline-flex items-center overflow-hidden rounded-[30px] bg-gold-100 py-[6px] pl-5 pr-10 transition-[padding] duration-[400ms] ease-out hover:pl-10 hover:pr-5 ${className}`}
    >
      <span className={`nav-text relative z-[2] whitespace-nowrap ${color}`}>{children}</span>
      <ArrowUpRight className={`${arrowBase} right-[15px] group-hover:-right-5 ${color}`} />
      <ArrowUpRight className={`${arrowBase} -left-5 group-hover:left-[15px] ${color}`} />
    </ButtonLink>
  );
}

/* Tag de especialidade (Practice Tag) */
export function Tag({
  children,
  variant = "dark",
}: {
  children: ReactNode;
  variant?: "dark" | "white" | "grey";
}) {
  const styles = {
    dark: "bg-blue-50 text-white",
    white: "bg-white text-blue-200",
    grey: "bg-grey-50 text-blue-200",
  }[variant];
  return (
    <span className={`text-s inline-flex rounded-full px-[15px] py-[3px] ${styles}`}>
      {children}
    </span>
  );
}

/* Cabeçalho de seção: selo + título + texto */
export function SectionTitle({
  badge,
  title,
  light = false,
  align = "left",
  as: Tag = "h2",
}: {
  badge: string;
  title: string;
  light?: boolean;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={`flex flex-col gap-[10px] ${align === "center" ? "items-center text-center" : "items-start"}`}>
      <Badge light={light}>{badge}</Badge>
      <Tag className={`h2 w-full ${light ? "text-white" : "text-blue-200"}`}>{title}</Tag>
    </div>
  );
}
