import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { NavLinks } from "./NavLinks";

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen border-r bg-background fixed left-0 top-0">
      <div className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-bold text-lg leading-tight">
            Slayer Legend
            <br />
            <span className="text-primary text-sm font-semibold">Brasil</span>
          </span>
        </Link>
      </div>
      <Separator />
      <div className="p-3 flex-1">
        <NavLinks />
      </div>
    </aside>
  );
}
