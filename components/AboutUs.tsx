"use client";

import { motion, useAnimation, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { X, Maximize2, Download, Award, Users, CheckCircle2 } from "lucide-react";
import { SEMINAR_INFO } from "./seminarData";

const AboutUs = () => {
  const controls = useAnimation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, when: "beforeChildren" },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.65, ease: [0.16, 0.77, 0.47, 0.97] },
    },
  };

  useEffect(() => {
    if (inView) controls.start("visible");
    else controls.start("hidden");
  }, [controls, inView]);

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
        className="relative overflow-hidden py-16 px-4 sm:px-8 lg:px-12"
      >
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="relative max-w-7xl mx-auto z-10"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <div className="inline-block relative">
              <h1 className="font-display text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
                About The Seminar
              </h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.9 }}
                className="h-1.5 mt-3 rounded-full bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700"
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            <motion.div
              variants={itemVariants}
              className="relative bg-[#FFFDF9]/90 backdrop-blur-xl border-2 border-orange-200/80 shadow-2xl rounded-3xl p-7 md:p-9 overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-block font-mono px-4 py-1 rounded-full bg-gradient-to-r from-teal-50 to-amber-50 text-teal-900 border border-teal-200 text-xs font-extrabold uppercase tracking-wider mb-3">
                  5-Day Hybrid Course • {SEMINAR_INFO.dates}
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-stone-900 mb-5 leading-snug">
                  {SEMINAR_INFO.fullTitle}
                </h2>
                <div className="text-stone-700 text-sm md:text-base leading-relaxed space-y-4">
                  {SEMINAR_INFO.aboutCourse.map((para, i) => (
                    <p key={i} className={i === 0 ? "font-semibold text-stone-900" : ""}>
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-sm font-extrabold text-orange-800 uppercase tracking-wider mb-2.5">
                    Highlights of the Programme
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SEMINAR_INFO.highlights.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-stone-800 font-semibold bg-[#FAF7F2] p-2.5 rounded-xl border border-orange-200/70 shadow-sm"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            checkColors[idx % checkColors.length]
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-teal-50/75 border border-teal-200/80">
                    <div className="flex items-center gap-2 text-teal-900 font-bold text-sm mb-1.5">
                      <Users className="w-4 h-4 text-teal-700" />
                      <span>Target Audience</span>
                    </div>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      {SEMINAR_INFO.targetAudience}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-orange-50/75 border border-orange-200/80">
                    <div className="flex items-center gap-2 text-orange-900 font-bold text-sm mb-1.5">
                      <Award className="w-4 h-4 text-amber-700" />
                      <span>Certification</span>
                    </div>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      {SEMINAR_INFO.certificateNote}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="relative bg-[#FFFDF9]/90 backdrop-blur-xl border-2 border-teal-200/80 shadow-2xl rounded-3xl p-6 md:p-8 overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-teal-300/20 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="font-display text-xl md:text-2xl font-extrabold bg-gradient-to-r from-stone-900 to-orange-700 bg-clip-text text-transparent">
                    Seminar Brochure &amp; Highlights
                  </h3>
                  <div className="flex items-center gap-2">
                    <a
                      href={SEMINAR_INFO.brochurePdfUrl}
                      download="ECE_Seminar_Brochure_2027.pdf"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 text-white text-xs font-bold hover:opacity-90 transition-opacity shadow-md"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download PDF
                    </a>
                    <Button
                      onClick={() => setIsModalOpen(true)}
                      variant="outline"
                      size="sm"
                      className="gap-1.5 border-teal-300 text-teal-900 hover:bg-teal-50"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      Full Screen
                    </Button>
                  </div>
                </div>

                <div className="relative flex-1 rounded-2xl overflow-hidden border-2 border-orange-200/80 shadow-lg bg-stone-100">
                  <div className="aspect-[4/3] lg:h-full w-full min-h-[380px]">
                    <iframe
                      src={`${SEMINAR_INFO.brochurePdfUrl}#toolbar=0&navpanes=0`}
                      className="w-full h-full min-h-[380px]"
                      title="ECE Seminar Brochure PDF"
                      style={{ border: "none" }}
                    >
                      This browser does not support inline PDFs. Please use the Download PDF button.
                    </iframe>
                  </div>
                </div>

                <p className="text-center text-xs text-stone-500 mt-4">
                  Click &ldquo;Full Screen&rdquo; to inspect the brochure in a larger view or download the PDF directly.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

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
