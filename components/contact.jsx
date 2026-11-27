"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Globe, MapPin, Phone, ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";
import SeminarLogo from "./SeminarLogo";
import { SEMINAR_INFO } from "./seminarData";

export default function Contact() {
  const router = useRouter();

  const handleClick = (e, href) => {
    e.preventDefault();
    router.push(href);
  };

  return (
    <div id="contactus" className="relative z-10">
      <footer className="relative overflow-hidden rounded-t-[2.5rem] bg-gradient-to-br from-stone-950 via-teal-950 to-orange-950 text-stone-100 py-14 border-t-2 border-amber-400/35">
        <div className="absolute top-0 left-0 w-80 h-80 bg-teal-500/20 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/20 blur-3xl rounded-full translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-amber-400/12 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />

        <div className="relative z-10 container mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row justify-between gap-12">
            <div className="lg:w-2/5">
              <div className="inline-flex items-center gap-2 font-mono px-3.5 py-1 rounded-full bg-gradient-to-r from-teal-500/20 to-orange-500/20 border border-amber-300/40 text-amber-200 text-xs font-bold mb-3">
                5-Day Hybrid Seminar • {SEMINAR_INFO.dates}
              </div>

              <h3 className="font-display text-2xl font-extrabold leading-snug tracking-wide bg-gradient-to-r from-amber-100 via-white to-teal-200 bg-clip-text text-transparent">
                {SEMINAR_INFO.fullTitle}
              </h3>

              <p className="mt-4 text-sm md:text-base leading-7 text-stone-300">
                Organized by the{" "}
                <span className="font-semibold text-teal-300">
                  {SEMINAR_INFO.department}
                </span>
                , {SEMINAR_INFO.institute}. Bringing together academia and
                industry experts on AI/ML, Quantum Electromagnetics, and
                Antenna/RF Engineering.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-6">
                {[
                  { label: "NIT Rourkela", url: SEMINAR_INFO.links.nitrkl },
                  { label: "Dept. of ECE", url: SEMINAR_INFO.links.eceDept },
                ].map((ext) => (
                  <a
                    key={ext.label}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 border border-amber-300/35 text-xs font-bold text-amber-100 hover:bg-gradient-to-r hover:from-amber-400 hover:to-teal-400 hover:text-stone-950 transition-all duration-300"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{ext.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-75" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:w-1/5">
              <h3 className="font-display text-xl font-bold mb-5 text-teal-300">
                Quick Links
              </h3>

              <ul className="space-y-3.5 text-sm md:text-base">
                {[
                  { name: "Home", href: "/" },
                  { name: "About Department", href: "/about" },
                  { name: "Speakers", href: "/speaker" },
                  { name: "Organizing Committee", href: "/local" },
                  { name: "Registration & Fees", href: "/RegDet" },
                  { name: "Schedule", href: "/schedule" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleClick(e, item.href)}
                      className="text-stone-200 hover:text-amber-300 hover:translate-x-1 transition-all duration-300 inline-flex"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:w-1/3">
              <h3 className="font-display text-xl font-bold mb-5 text-amber-300">
                Contact Us
              </h3>

              <div className="space-y-4 text-sm md:text-base">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-teal-300 mt-1 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-white font-semibold">
                      Dr. Sandip Ghosal{" "}
                      <span className="text-amber-200 text-xs font-normal">
                        (Coordinator, Asst. Prof., ECE)
                      </span>
                    </span>
                    <a
                      href="tel:+916612462470"
                      className="font-mono text-stone-200 hover:text-teal-300 transition-colors"
                    >
                      Tel: +91-661-246-2470
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-orange-300 mt-1 shrink-0" />
                  <div className="flex flex-col text-sm">
                    <span className="text-white font-semibold">
                      Student Coordinators
                    </span>
                    <span className="text-stone-200">
                      Mr. Angeru Pavan Kumar:{" "}
                      <a href="tel:+919100459369" className="font-mono hover:text-teal-300">
                        +91-9100459369
                      </a>{" "}
                      (225EC8001@nitrkl.ac.in)
                    </span>
                    <span className="text-stone-200 mt-0.5">
                      Mr. G. Bhargava Ramarao:{" "}
                      <a href="tel:+917680822464" className="font-mono hover:text-teal-300">
                        +91-7680822464
                      </a>{" "}
                      (225EC8010@nitrkl.ac.in)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" />
                  <Link
                    href="mailto:ghosals@nitrkl.ac.in"
                    className="font-mono text-teal-200 hover:text-white underline"
                  >
                    ghosals@nitrkl.ac.in
                  </Link>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-300 mt-0.5 shrink-0" />
                  <span className="text-stone-200 leading-6">
                    {SEMINAR_INFO.department}
                    <br />
                    {SEMINAR_INFO.institute}
                    <br />
                    {SEMINAR_INFO.address}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-[2px] bg-gradient-to-r from-teal-400/40 via-amber-400/50 to-orange-500/40 my-10" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-sm text-stone-300 tracking-wide">
              © 2027 ECE Seminar • NIT Rourkela. All Rights Reserved.
            </div>

            <div className="text-center text-xs md:text-sm text-amber-200">
              Organized by the {SEMINAR_INFO.department},
              <br className="hidden md:block" />
              {SEMINAR_INFO.institute}
            </div>

            <div className="flex items-center gap-6">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white/15 p-1.5 backdrop-blur-md border border-teal-300/30 flex items-center justify-center">
                <SeminarLogo size={44} />
              </div>

              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white/15 p-2 backdrop-blur-md border border-orange-300/30">
                <Image
                  src="/nitlogo.png"
                  alt="NIT Rourkela Logo"
                  fill
                  className="object-contain p-1"
                  sizes="56px"
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
