import Link from "next/link";
import { NavLinks } from "./NavLinks";

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen fixed left-0 top-0 bg-sidebar">
      <div className="px-5 py-6">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-base font-bold tracking-wide text-foreground">
            Slayer Legend
          </span>
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            Brasil
          </span>
        </Link>
      </div>
      <div className="px-3 flex-1">
        <NavLinks align="center" />
      </div>
    </aside>
  );
}
