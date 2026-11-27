"use client";

import { motion, AnimatePresence } from "framer-motion";
import { type FC, useState, useEffect } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import OtherBackground from "../../components/OtherBackground";
import { SEMINAR_INFO } from "../../components/seminarData";

interface Section {
  title: string;
  content: string[];
  images: string[];
  links?: { label: string; href: string }[];
}

const AboutUs: FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nitImages = [
    "/photo1NIT.jpeg",
    "/photo2NIT.jpeg",
    "/photo3NIT.jpeg",
    "/photo5NIT.jpeg",
    "/photo6NIT.jpeg",
    "/photo7NIT.jpeg",
    "/photo8NIT.jpeg",
  ];

  const sections: Section[] = [
    {
      title: "About NIT Rourkela",
      content: [
        "NIT Rourkela is one of the country's premier national-level institutions for technical education and is funded by the Government of India. The Government of India has elevated the Regional Engineering College, Rourkela to a deemed university under the name of National Institute of Technology Rourkela.",
        "Situated in the steel city of Rourkela, Odisha, India, NIT Rourkela is recognized as an Institute of National Importance under the NIT Act, 2007 and consistently ranks among India's top engineering institutions.",
      ],
      images: nitImages,
      links: [{ label: "Visit NIT Rourkela Website", href: SEMINAR_INFO.links.nitrkl }],
    },
    {
      title: "Department of Electronics and Communication Engineering",
      content: [
        "The department offers various UG and PG programs with the mission to advance and spread knowledge in the areas of Electronics, Communication, RF and Microwave Systems, Instrumentation, Signal Processing and VLSI, leading to the creation of wealth and welfare of humanity. The department also offers M.Tech. and Ph.D. programs for regular as well as sponsored candidates.",
        "This 5-day seminar is offered following several years of academic and industrial research expertise from the current and previous group members of the Computational Electromagnetics (CEM) Lab, ECE Department, NIT Rourkela.",
      ],
      images: ["/ece-dept.jpg"],
      links: [{ label: "Department of ECE", href: SEMINAR_INFO.links.eceDept }],
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % nitImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [nitImages.length]);

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <OtherBackground />

      <div className="relative z-20">
        <motion.h2
          className="font-display w-fit mx-auto px-6 py-3 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-200/80 shadow-lg text-3xl md:text-5xl font-extrabold text-center mb-4 bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          About the Host Institute &amp; ECE Department
        </motion.h2>

        <div className="w-28 h-1.5 bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700 mx-auto mb-12 rounded-full" />

        <div className="max-w-6xl mx-auto space-y-20">
          {sections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              className={`flex flex-col ${
                sectionIndex % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-8 lg:gap-12`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
            >
              <div className="relative w-full lg:w-1/2 overflow-hidden rounded-3xl shadow-xl border-2 border-orange-200/80 bg-white">
                {sectionIndex === 0 ? (
                  <div className="relative w-full h-64 md:h-80 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.9, ease: "easeInOut" }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={section.images[currentImageIndex]}
                          alt={`${section.title} - Image ${currentImageIndex + 1}`}
                          fill
                          className="object-cover"
                          priority
                        />
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                      {nitImages.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`transition-all duration-300 rounded-full ${
                            currentImageIndex === idx
                              ? "w-8 h-2 bg-white"
                              : "w-2 h-2 bg-white/50 hover:bg-white/80"
                          }`}
                          aria-label={`Go to image ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-64 md:h-80 overflow-hidden">
                    <Image
                      src={section.images[0]}
                      alt={section.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                )}
              </div>

              <div
                className={`w-full lg:w-1/2 flex flex-col items-center lg:items-start ${
                  sectionIndex % 2 === 0 ? "lg:pl-4" : "lg:pr-4"
                }`}
              >
                <h3 className="font-display w-fit px-5 py-2 rounded-2xl bg-[#FFFDF9]/90 backdrop-blur-md border border-teal-300/80 text-xl md:text-2xl font-extrabold text-stone-900 mb-4 text-center lg:text-left shadow-sm">
                  {section.title}
                </h3>

                <div className="text-stone-700 font-medium leading-relaxed text-center lg:text-justify text-sm md:text-base bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-200/70 rounded-2xl px-6 py-5 shadow-lg space-y-3">
                  {section.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {section.links && (
                    <div className="pt-2 flex flex-wrap gap-3 justify-center lg:justify-start">
                      {section.links.map((lnk) => (
                        <a
                          key={lnk.href}
                          href={lnk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 text-white text-xs font-bold hover:opacity-90 transition-opacity shadow"
                        >
                          <span>{lnk.label}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
