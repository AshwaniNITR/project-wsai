"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import {
  X,
  Maximize2,
  Download,
  Award,
  Users,
  CheckCircle2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Bookmark,
} from "lucide-react";
import { SEMINAR_INFO } from "./seminarData";

const AboutUs = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leftPage, setLeftPage] = useState<1 | 2>(1);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const checkColors = [
    "text-teal-700",
    "text-orange-700",
    "text-amber-700",
    "text-emerald-700",
  ];

  return (
    <>
      <section
        id="aboutus"
        className="relative overflow-hidden py-8 sm:py-10 px-4 sm:px-8 lg:px-12"
      >
        <div className="relative max-w-6xl mx-auto z-10">
          {/* Compact Monograph Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-5"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange-800 bg-[#FFFDF9]/90 border border-orange-300/80 px-3.5 py-1 rounded-full shadow-sm mb-2">
              <BookOpen className="w-3.5 h-3.5 text-teal-700" />
              <span>Chapter I • Seminar Handbook</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
              About The Seminar
            </h2>
            <div className="w-24 h-1 mt-2 mx-auto rounded-full bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700" />
          </motion.div>

          {/* Compact Open Hardcover Book Spread */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Subtle Stacked Page Thickness Edge Under Book */}
            <div className="hidden lg:block absolute -bottom-2 left-4 right-4 h-4 rounded-b-[24px] bg-[#E8DFD1] border-x border-b border-stone-400/50 shadow-md pointer-events-none" />
            <div className="hidden lg:block absolute -bottom-1 left-2 right-2 h-3 rounded-b-[24px] bg-[#F4EEE3] border-x border-b border-stone-300/70 pointer-events-none" />

            {/* Hardcover Binding Shell */}
            <div className="relative bg-gradient-to-br from-stone-900 via-orange-950 to-teal-950 p-2 sm:p-3 rounded-[24px] shadow-[0_20px_48px_-14px_rgba(28,25,23,0.45)] border border-amber-500/30">
              {/* Top Silk Ribbon Bookmark */}
              <div className="hidden lg:flex absolute -top-2 left-1/2 -translate-x-1/2 z-30 flex-col items-center pointer-events-none">
                <div className="w-6 h-8 bg-gradient-to-b from-orange-600 via-amber-500 to-teal-700 rounded-t-sm shadow-md flex items-end justify-center pb-1">
                  <Bookmark className="w-3.5 h-3.5 text-white fill-white/80" />
                </div>
              </div>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 rounded-[18px] overflow-hidden bg-[#FFFDF7] border border-orange-200/80">
                {/* LEFT BOOK PAGE */}
                <div className="lg:col-span-6 relative p-5 sm:p-6 bg-gradient-to-br from-[#FFFDF8] via-[#FAF7F2] to-[#F7F1E7] lg:shadow-[inset_-14px_0_24px_-16px_rgba(28,25,23,0.22)] flex flex-col justify-between min-h-[340px]">
                  {/* Running Book Folio Top */}
                  <div className="flex items-center justify-between border-b border-orange-200/80 pb-2 mb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-teal-800">
                      Vol. I • {SEMINAR_INFO.dates}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setLeftPage(1)}
                        className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full transition-all ${
                          leftPage === 1
                            ? "bg-orange-700 text-white shadow-sm"
                            : "text-stone-600 hover:bg-orange-100/70"
                        }`}
                      >
                        P.01 Synopsis
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeftPage(2)}
                        className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full transition-all ${
                          leftPage === 2
                            ? "bg-teal-700 text-white shadow-sm"
                            : "text-stone-600 hover:bg-teal-100/70"
                        }`}
                      >
                        P.02 Highlights
                      </button>
                    </div>
                  </div>

                  {/* Page Content with Crisp Flip Transition */}
                  <div className="flex-1 flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      {leftPage === 1 ? (
                        <motion.div
                          key="book-page-1"
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 12 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-3"
                        >
                          <h2 className="font-display text-lg sm:text-xl font-extrabold text-stone-900 leading-snug">
                            {SEMINAR_INFO.fullTitle}
                          </h2>

                          <div className="text-stone-700 text-xs sm:text-[13px] leading-relaxed space-y-2.5 text-justify">
                            {SEMINAR_INFO.aboutCourse.map((para, i) => (
                              <p
                                key={i}
                                className={
                                  i === 0
                                    ? "font-medium text-stone-800 first-letter:text-3xl first-letter:font-display first-letter:font-black first-letter:text-orange-700 first-letter:float-left first-letter:mr-2 first-letter:leading-[0.85]"
                                    : ""
                                }
                              >
                                {para}
                              </p>
                            ))}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                            <div className="p-2.5 rounded-xl bg-teal-50/80 border border-teal-200/80">
                              <div className="flex items-center gap-1.5 text-teal-900 font-bold text-xs mb-1">
                                <Users className="w-3.5 h-3.5 text-teal-700" />
                                <span>Target Audience</span>
                              </div>
                              <p className="text-[11px] text-stone-700 leading-snug line-clamp-3">
                                {SEMINAR_INFO.targetAudience}
                              </p>
                            </div>
                            <div className="p-2.5 rounded-xl bg-orange-50/80 border border-orange-200/80">
                              <div className="flex items-center gap-1.5 text-orange-900 font-bold text-xs mb-1">
                                <Award className="w-3.5 h-3.5 text-amber-700" />
                                <span>Certification</span>
                              </div>
                              <p className="text-[11px] text-stone-700 leading-snug line-clamp-3">
                                {SEMINAR_INFO.certificateNote}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="book-page-2"
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="font-display text-base sm:text-lg font-extrabold text-orange-800">
                              Highlights of the Programme
                            </h3>
                            <span className="font-mono text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
                              Hybrid Mode
                            </span>
                          </div>

                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {SEMINAR_INFO.highlights.map((item, idx) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-stone-800 font-semibold bg-[#FFFDF9] p-2.5 rounded-xl border border-orange-200/75 shadow-sm"
                              >
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                    checkColors[idx % checkColors.length]
                                  }`}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="p-3 rounded-xl bg-gradient-to-r from-teal-50/80 via-[#FFFDF9] to-orange-50/80 border border-orange-200/80 text-xs text-stone-700">
                            <span className="font-bold text-stone-900">Eligibility &amp; Certificate: </span>
                            {SEMINAR_INFO.targetAudience} {SEMINAR_INFO.certificateNote}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Running Book Folio Footer + Page Turn Control */}
                    <div className="flex items-center justify-between border-t border-orange-200/80 pt-2.5 mt-4">
                      <span className="font-mono text-[10px] text-stone-500">
                        Page 0{leftPage} • ECE, NIT Rourkela
                      </span>
                      <button
                        type="button"
                        onClick={() => setLeftPage(leftPage === 1 ? 2 : 1)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-orange-700 hover:text-teal-700 transition-colors"
                      >
                        {leftPage === 1 ? (
                          <>
                            <span>Flip to Highlights</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span>Back to Synopsis</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* CENTRAL STITCHED SPINE CREASE (Mobile divider / Desktop gutter) */}
                <div className="lg:hidden h-2 w-full bg-gradient-to-b from-stone-300/70 via-stone-200 to-stone-300/70" />
                <div
                  aria-hidden="true"
                  className="hidden lg:flex pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 z-20 flex-col items-center justify-around py-6 bg-gradient-to-r from-transparent via-stone-400/25 to-transparent"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-1 h-2.5 rounded-full bg-orange-900/35"
                    />
                  ))}
                </div>

                {/* RIGHT BOOK PAGE: OFFICIAL BROCHURE PLATE */}
                <div className="lg:col-span-6 relative p-5 sm:p-6 bg-gradient-to-bl from-[#FFFDF8] via-[#FAF7F2] to-[#F7F1E7] lg:border-l lg:border-stone-300/75 lg:shadow-[inset_14px_0_24px_-16px_rgba(28,25,23,0.22)] flex flex-col justify-between min-h-[340px]">
                  {/* Running Book Folio Top */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-200/80 pb-2 mb-3">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-orange-800 block">
                        Plate I • Official Document
                      </span>
                      <h3 className="font-display text-lg font-extrabold bg-gradient-to-r from-stone-900 to-orange-700 bg-clip-text text-transparent">
                        Seminar Brochure &amp; Highlights
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={SEMINAR_INFO.brochurePdfUrl}
                        download="ECE_Seminar_Brochure_2027.pdf"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 text-white text-[11px] font-bold hover:opacity-90 transition-opacity shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download PDF
                      </a>
                      <Button
                        onClick={() => setIsModalOpen(true)}
                        variant="outline"
                        size="sm"
                        className="gap-1 h-7 px-2.5 text-[11px] border-teal-300 text-teal-900 hover:bg-teal-50"
                      >
                        <Maximize2 className="w-3 h-3" />
                        Full Screen
                      </Button>
                    </div>
                  </div>

                  {/* Compact Framed Brochure Plate */}
                  <div className="relative flex-1 rounded-xl overflow-hidden border-2 border-orange-200/80 shadow-inner bg-stone-100">
                    <div className="h-[240px] sm:h-[260px] lg:h-[275px] w-full">
                      <iframe
                        src={`${SEMINAR_INFO.brochurePdfUrl}#toolbar=0&navpanes=0`}
                        className="w-full h-full"
                        title="ECE Seminar Brochure PDF"
                        style={{ border: "none" }}
                      >
                        This browser does not support inline PDFs. Please use the Download PDF button.
                      </iframe>
                    </div>
                  </div>

                  {/* Running Book Folio Footer */}
                  <div className="flex items-center justify-between border-t border-teal-200/80 pt-2.5 mt-3">
                    <span className="font-mono text-[10px] text-stone-500">
                      Click &ldquo;Full Screen&rdquo; to inspect or download
                    </span>
                    <span className="font-mono text-[10px] font-bold text-teal-800">
                      Page 03 • Brochure Plate
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-Screen Brochure Modal */}
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4 pt-16"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-stone-900 via-teal-950 to-orange-950 text-white shrink-0">
              <div>
                <h3 className="font-display text-lg font-bold">Seminar Brochure (PDF)</h3>
                <p className="text-xs text-amber-200">
                  {SEMINAR_INFO.department} • {SEMINAR_INFO.institute}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={SEMINAR_INFO.brochurePdfUrl}
                  download="ECE_Seminar_Brochure_2027.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-teal-400 text-stone-950 text-xs sm:text-sm font-extrabold transition-opacity hover:opacity-90 shadow"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Brochure</span>
                </a>
                <Button
                  onClick={() => setIsModalOpen(false)}
                  variant="default"
                  size="icon"
                  className="bg-white/15 hover:bg-white/25 rounded-full w-9 h-9"
                >
                  <X className="w-5 h-5 text-white" />
                </Button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden bg-stone-100">
              <iframe
                src={SEMINAR_INFO.brochurePdfUrl}
                className="w-full h-full"
                title="ECE Seminar Brochure Full Screen"
                style={{ border: "none" }}
              >
                This browser does not support inline PDFs. Please click Download Brochure above.
              </iframe>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default AboutUs;
