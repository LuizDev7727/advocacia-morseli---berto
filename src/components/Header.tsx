"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/content";
import { ButtonSmall } from "./ui";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group block h-[29px] overflow-hidden">
      <span className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-[29px]">
        <span className="nav-text text-white">{label}</span>
        <span className="nav-text text-gold-100">{label}</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // fecha o menu ao navegar
  // biome-ignore lint/correctness/useExhaustiveDependencies: fecha o menu quando a rota muda
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const compact = scrolled || !isHome;

  return (
    <header className="fixed inset-x-0 top-0 z-[60] flex justify-center">
      <div className="relative w-full max-w-[1400px] px-5 py-5 tablet:px-10 desktop:px-[60px]">
        <div className="flex items-center justify-between gap-6">
          <Link
            href="/#hero"
            className={`flex items-center gap-[15px] transition-all duration-300 ${
              compact
                ? "min-h-[61px] rounded-full bg-blue-200-80 px-[30px] py-[10px] backdrop-blur-[5px] max-tablet:min-h-0 max-tablet:px-5 max-tablet:py-[10px]"
                : ""
            }`}
          >
            <Image
              src="/images/logo-light.svg"
              alt=""
              width={60}
              height={40}
              className={`h-auto transition-all duration-300 ${compact ? "w-[45px] max-tablet:w-8" : "w-[60px] max-tablet:w-10"}`}
            />
            <span
              className={`logo-text text-white ${compact ? "tablet:!text-[26px]" : ""}`}
            >
              {site.name}
            </span>
          </Link>

          {/* Navegação desktop */}
          <nav className="hidden items-center gap-10 rounded-full bg-blue-200-80 py-[10px] pl-[30px] pr-[10px] backdrop-blur-[5px] desktop:flex">
            <ul className="flex items-center gap-5">
              {nav.map((item, i) => (
                <li key={item.href} className="flex items-center gap-5">
                  {i > 0 && <span className="size-1 rounded-full bg-white-50" />}
                  <NavLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
            <ButtonSmall href="/#contact">Contato</ButtonSmall>
          </nav>

          {/* Hambúrguer (tablet e celular) */}
          <button
            type="button"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex size-[50px] shrink-0 flex-col items-center justify-center gap-1 rounded-full bg-gold-100 desktop:hidden"
          >
            <span className={`h-0.5 w-5 bg-gold-200 transition-all duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-gold-200 transition-all duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </button>
        </div>

        {/* Menu móvel */}
        <div
          className={`absolute inset-x-5 top-full grid transition-all duration-300 tablet:inset-x-10 desktop:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden rounded-[14px] bg-blue-200-80 backdrop-blur-[5px]">
            <ul className="flex flex-col gap-5 p-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="nav-text text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <ButtonSmall href="/#contact">Contato</ButtonSmall>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
