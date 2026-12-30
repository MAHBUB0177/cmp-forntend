import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";

const Header = () => {
  return (
    <header className="relative z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-16 container items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-[#111b35] text-[#ff795b]">
            <Sparkles className="size-4" />
          </span>
          <span className="text-lg font-bold tracking-tight text-[#111b35]">
            Creative<span className="text-[#ff6846]">Connect</span>
          </span>
        </Link>
        <div className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-slate-600">
            <li>
              <Link className="transition hover:text-slate-950" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="font-semibold text-[#e95738]" href="/talent">
                Find talent
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-slate-950" href="/about">
                How it works
              </Link>
            </li>
            <li>
              <a className="transition hover:text-slate-950" href="#">
                Case archive
              </a>
            </li>
            <li>
              <a className="transition hover:text-slate-950" href="#">
                Courses
              </a>
            </li>
          </ul>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="px-4 py-2.5 text-sm font-semibold text-slate-700"
          >
            Log in
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-[#111b35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1c2a4d]"
          >
            Join the network
          </Link>
        </div>
        <button
          aria-label="Open navigation"
          className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
        >
          <Menu className="size-5" />
        </button>
      </nav>
    </header>
  );
};

export default Header;
