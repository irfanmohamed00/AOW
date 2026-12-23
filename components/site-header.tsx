
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen((previous) => !previous);
  };

  const navLinkClass = (path: string) =>
    `relative group py-3 px-3 md:px-4 text-sm lg:text-base transition-all duration-300 ${
      pathname === path
        ? "text-yellow-400 font-semibold"
        : "text-white hover:text-yellow-300"
    }`;

  const mobileLinkClass = (path: string) =>
    `py-3 text-base w-full text-center transition-colors ${
      pathname === path
        ? "text-yellow-400 font-semibold"
        : "text-white hover:text-yellow-300"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="relative flex flex-col w-full md:w-4/5 lg:w-3/5 xl:w-3/5 mx-auto bg-[#335f92] text-white rounded-b-3xl h-[78px] shadow-lg">

        {/* Main Header */}
        <div className="flex items-center justify-between px-4 md:px-6 h-[78px]">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center justify-center shrink-0"
            aria-label="SkillKwiz Home"
          >
            <Image
              src="/images/skillkwiz-icon.svg"
              alt="SkillKwiz Logo"
              width={220}
              height={80}
              priority
              className="w-[155px] md:w-[175px] h-auto object-contain"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1">

            <Link href="/" className={navLinkClass("/")}>
              Home
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </Link>

            <Link href="/about" className={navLinkClass("/about")}>
              About Us
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </Link>

            <Link href="/services" className={navLinkClass("/services")}>
              Services
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </Link>

            <Link href="/blog" className={navLinkClass("/blog")}>
              Blog
              <span className="absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </Link>

          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full flex flex-col items-center py-3 bg-[#335f92] rounded-b-3xl shadow-lg">

            <Link
              href="/"
              className={mobileLinkClass("/")}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={mobileLinkClass("/about")}
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>

            <Link
              href="/services"
              className={mobileLinkClass("/services")}
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>

            <Link
              href="/blog"
              className={mobileLinkClass("/blog")}
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>

          </div>
        )}

      </nav>
    </header>
  );
}
