"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppButton } from "@/components/ui/app-button";

const navItems = [
  { label: "Espíritos", href: "/espiritos" },
  { label: "Familiar", href: "/familiar" },
  { label: "Promoções", href: "/promocoes" },
];

interface NavLinksProps {
  onNavigate?: () => void;
  align?: "start" | "center";
}

export function NavLinks({ onNavigate, align = "start" }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {navItems.map(({ label, href }) => {
        const isActive = pathname.startsWith(href);
        return (
          <Link key={href} href={href} onClick={onNavigate} className="w-full">
            <AppButton
              variant={isActive ? "default" : "outline"}
              className={`w-full ${align === "center" ? "justify-center" : "justify-start"}`}
            >
              {label}
            </AppButton>
          </Link>
        );
      })}
    </nav>
  );
}
