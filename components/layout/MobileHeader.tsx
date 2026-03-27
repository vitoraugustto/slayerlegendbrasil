"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NavLinks } from "./NavLinks";

export function MobileHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="md:hidden flex items-center justify-between h-14 px-4 bg-sidebar fixed top-0 left-0 right-0 z-50">
      <Link href="/" className="flex flex-col leading-tight">
        <span className="text-sm font-bold text-foreground">Slayer Legend</span>
        <span className="text-[10px] font-semibold text-primary uppercase tracking-widest">
          Brasil
        </span>
      </Link>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
        className="text-muted-foreground hover:text-foreground"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0 bg-sidebar border-0">
          <SheetHeader className="px-5 py-5">
            <SheetTitle className="text-left flex flex-col leading-tight">
              <span className="text-base font-bold text-foreground">
                Slayer Legend
              </span>
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                Brasil
              </span>
            </SheetTitle>
          </SheetHeader>
          <div className="p-3">
            <NavLinks onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
