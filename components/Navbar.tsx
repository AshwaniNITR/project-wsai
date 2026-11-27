"use client";
import Link from "next/link";
import { Menu, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "../components/ui/sheet";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import SeminarLogo from "./SeminarLogo";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Committee",
    href: "/local",
    dropdown: [
      { name: "Tentative Resource Persons & Advisory", href: "/advisory" },
      { name: "Organizing Committee", href: "/local" },
    ],
  },
  { name: "Speakers", href: "/speaker" },
  {
    name: "Registration",
    href: "/RegDet",
    dropdown: [
      { name: "Registration & Fee Details", href: "/RegDet" },
      {
        name: "Online Registration Form",
        href: "https://forms.gle/dVSpTRVxTi5A9f3z9",
        external: true,
      },
    ],
  },
  { name: "Schedule", href: "/schedule" },
  {
    name: "Sponsorship",
    href: "/Sponsorship",
    dropdown: [
      { name: "Call For Sponsors", href: "/callforspons" },
      { name: "Our Sponsors", href: "/Sponsorship" },
    ],
  },
  { name: "Announcements", href: "/announcements" },
];

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [animationStates, setAnimationStates] = useState({
    navbar: false,
    logo: false,
    navItems: [] as boolean[],
    registerBtn: false,
    mobileBtn: false,
  });
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setTimeout(() => setAnimationStates((p) => ({ ...p, navbar: true })), 50);
    setTimeout(() => setAnimationStates((p) => ({ ...p, logo: true })), 150);

    navigation.forEach((_, index) => {
      setTimeout(() => {
        setAnimationStates((p) => {
          const newNavItems = [...p.navItems];
          newNavItems[index] = true;
          return { ...p, navItems: newNavItems };
        });
      }, 220 + index * 60);
    });

    setTimeout(
      () => setAnimationStates((p) => ({ ...p, registerBtn: true })),
      220 + navigation.length * 60 + 50
    );
    setTimeout(
      () => setAnimationStates((p) => ({ ...p, mobileBtn: true })),
      220 + navigation.length * 60 + 100
    );
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const clickedOutside = Object.values(dropdownRefs.current).every(
        (ref) => !ref || !ref.contains(event.target as Node)
      );
      if (clickedOutside) setActiveDropdown(null);
    };

    if (activeDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [activeDropdown]);

  const toggleDropdown = (itemName: string) => {
    setActiveDropdown(activeDropdown === itemName ? null : itemName);
  };

  return (
    <nav
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-700 ease-out ${
        animationStates.navbar
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      } ${
        scrolled
          ? "bg-[#FFFDF9]/90 backdrop-blur-xl shadow-lg border-b border-orange-200/70"
          : "bg-[#FAF7F2]/80 backdrop-blur-md border-b border-teal-200/60"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-teal-50/40 via-amber-50/30 to-orange-50/40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700 opacity-75" />

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16">
          <div
            className={`flex-shrink-0 mr-4 md:mr-6 transition-all duration-500 ease-out ${
              animationStates.logo
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-5"
            }`}
          >
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative transition-transform duration-300 group-hover:scale-105">
                <SeminarLogo size={44} />
              </div>
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="font-display text-xs font-extrabold tracking-wider uppercase bg-gradient-to-r from-orange-700 via-amber-700 to-teal-700 bg-clip-text text-transparent">
                  ECE • NIT Rourkela
                </span>
                <span className="font-mono text-[11px] font-semibold text-stone-600">
                  AI/ML &amp; Quantum RF 2027
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center justify-center flex-1 space-x-2 xl:space-x-4">
            {navigation.map((item, idx) =>
              item.dropdown ? (
                <div
                  key={item.name}
                  className={`relative transition-all duration-500 ease-out ${
                    animationStates.navItems[idx]
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-4"
                  }`}
                  ref={(el) => {
                    dropdownRefs.current[item.name] = el;
                  }}
                >
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className="flex items-center text-stone-800 hover:text-orange-700 font-semibold transition-all duration-300 hover:scale-105 focus:outline-none group px-2 py-1 text-sm xl:text-base whitespace-nowrap"
                  >
                    <span className="relative">
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-700 via-amber-600 to-orange-700 group-hover:w-full transition-all duration-300" />
                    </span>
                    {activeDropdown === item.name ? (
                      <ChevronUp className="ml-1 h-4 w-4 text-orange-700" />
                    ) : (
                      <ChevronDown className="ml-1 h-4 w-4" />
                    )}
                  </button>

                  {activeDropdown === item.name && (
                    <div className="absolute top-full left-0 mt-2 w-72 bg-[#FFFDF9]/95 backdrop-blur-xl border border-orange-200/80 rounded-xl shadow-2xl z-50 overflow-hidden">
                      <div className="py-2">
                        {item.dropdown.map((subItem) =>
                          "external" in subItem && subItem.external ? (
                            <a
                              key={subItem.name}
                              href={subItem.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-4 py-2.5 text-sm text-stone-700 hover:text-orange-700 hover:bg-gradient-to-r hover:from-teal-50/70 hover:to-orange-50/70 transition-colors"
                              onClick={() => setActiveDropdown(null)}
                            >
                              {subItem.name} ↗
                            </a>
                          ) : (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-4 py-2.5 text-sm text-stone-700 hover:text-orange-700 hover:bg-gradient-to-r hover:from-teal-50/70 hover:to-orange-50/70 transition-colors"
                              onClick={() => setActiveDropdown(null)}
                            >
                              {subItem.name}
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative text-stone-800 hover:text-orange-700 font-semibold hover:scale-105 group px-2 py-1 text-sm xl:text-base whitespace-nowrap transition-all duration-500 ease-out ${
                    animationStates.navItems[idx]
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-4"
                  }`}
                >
                  <span className="relative">
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-700 via-amber-600 to-orange-700 group-hover:w-full transition-all duration-300" />
                  </span>
                </Link>
              )
            )}
          </div>

          <div
            className={`hidden lg:flex ml-4 flex-shrink-0 transition-all duration-500 ease-out ${
              animationStates.registerBtn
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-5"
            }`}
          >
            <Button
              onClick={() => router.push("/RegDet")}
              className="bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 animate-spectrum text-white rounded-xl shadow-lg hover:shadow-orange-600/30 transition-all duration-300 hover:scale-105 px-5 h-9 text-sm font-bold whitespace-nowrap"
            >
              Register Now
            </Button>
          </div>

          <div
            className={`lg:hidden flex items-center transition-all duration-500 ease-out ${
              animationStates.mobileBtn
                ? "opacity-100 scale-100"
                : "opacity-0 scale-90"
            }`}
          >
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-orange-50">
                  <Menu className="h-6 w-6 text-stone-800" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] bg-[#FFFDF9]/95 backdrop-blur-xl border-l border-orange-200/70 flex flex-col"
              >
                <SheetTitle className="sr-only">
                  ECE Seminar 2027 Navigation Menu
                </SheetTitle>

                <div className="flex-1 overflow-y-auto py-6 relative z-10">
                  <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-stone-200">
                    <SeminarLogo size={38} />
                    <div>
                      <p className="font-display text-xs font-extrabold text-stone-900 uppercase">
                        ECE Seminar 2027
                      </p>
                      <p className="font-mono text-[11px] text-orange-700 font-semibold">
                        NIT Rourkela • Jan 22–26
                      </p>
                    </div>
                  </div>

                  <nav className="flex flex-col gap-3.5">
                    {navigation.map((item) =>
                      item.dropdown ? (
                        <div key={item.name} className="space-y-2">
                          <div className="text-base font-bold text-stone-900">
                            {item.name}
                          </div>
                          <div className="pl-4 space-y-2 border-l-2 border-orange-300">
                            {item.dropdown.map((subItem) =>
                              "external" in subItem && subItem.external ? (
                                <a
                                  key={subItem.name}
                                  href={subItem.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block text-sm text-stone-600 hover:text-orange-700 py-1"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {subItem.name} ↗
                                </a>
                              ) : (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  className="block text-sm text-stone-600 hover:text-orange-700 py-1"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {subItem.name}
                                </Link>
                              )
                            )}
                          </div>
                        </div>
                      ) : (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="text-base font-bold text-stone-900 hover:text-orange-700 py-1"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      )
                    )}
                  </nav>

                  <div className="mt-6 pt-4 border-t border-stone-200">
                    <Button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        router.push("/RegDet");
                      }}
                      className="w-full bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 text-white font-bold"
                    >
                      Register Now
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
