"use client";

import React, { useRef } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { VscArrowCircleRight, VscArrowCircleLeft } from "react-icons/vsc";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { SEMINAR_INFO } from "./seminarData";
import {
  AntennaRadiationSVG,
  QuantumBlochCircuitSVG,
  SmithChartSVG,
  NeuralNetEMSVG,
  RydbergQuantumReceiverSVG,
  EdgeMLBoardSVG,
} from "./SeminarSVGs";

const visualModules = [
  {
    title: "Forward & Inverse Antenna Design",
    subtitle: "Microstrip Arrays & Radiation Synthesis",
    Svg: AntennaRadiationSVG,
    cardClass: "border-orange-300/80 hover:shadow-orange-400/20",
    subColor: "text-orange-700",
  },
  {
    title: "Quantum Computing & Qiskit",
    subtitle: "Quantum Circuits & Antenna Toolbox",
    Svg: QuantumBlochCircuitSVG,
    cardClass: "border-teal-300/80 hover:shadow-teal-400/20",
    subColor: "text-teal-700",
  },
  {
    title: "Physics-Informed AI/ML",
    subtitle: "Surrogate EM Optimization Networks",
    Svg: NeuralNetEMSVG,
    cardClass: "border-amber-300/80 hover:shadow-amber-400/20",
    subColor: "text-amber-700",
  },
  {
    title: "RF Impedance & S-Parameters",
    subtitle: "Commercial EM Simulator Integration",
    Svg: SmithChartSVG,
    cardClass: "border-teal-300/80 hover:shadow-teal-400/20",
    subColor: "text-teal-800",
  },
  {
    title: "Quantum Rydberg Receivers",
    subtitle: "Quantum Sensing & Photonics",
    Svg: RydbergQuantumReceiverSVG,
    cardClass: "border-orange-300/80 hover:shadow-orange-400/20",
    subColor: "text-orange-800",
  },
  {
    title: "Edge ML Deployment",
    subtitle: "Raspberry Pi, Arduino & ESP-32",
    Svg: EdgeMLBoardSVG,
    cardClass: "border-stone-300/80 hover:shadow-stone-400/20",
    subColor: "text-stone-700",
  },
];

const Topics = () => {
  const topicsSliderRef = useRef<Slider>(null);

  const topicSlides: string[][] = [];
  for (let i = 0; i < SEMINAR_INFO.topics.length; i += 6) {
    topicSlides.push(SEMINAR_INFO.topics.slice(i, i + 6));
  }

  const topicsSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const goToNextTopics = () => topicsSliderRef.current?.slickNext();
  const goToPrevTopics = () => topicsSliderRef.current?.slickPrev();

  const dotColors = [
    "from-orange-600 to-amber-500",
    "from-teal-700 to-emerald-500",
    "from-amber-600 to-orange-700",
    "from-teal-600 to-cyan-600",
  ];

  return (
    <section
      id="topics"
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block relative">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
                Seminar Themes &amp; Hands-On Modules
              </h2>
              <div className="w-full h-1.5 mt-3 rounded-full bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700" />
            </div>

            <p className="mt-5 text-stone-700 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
              Explore AI/ML, Quantum Electromagnetics, Qiskit, Quantum Antenna
              Toolbox, Rydberg Receivers, Edge ML hardware deployment, and
              commercial EM simulator integration.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {visualModules.map((mod, idx) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                viewport={{ once: true }}
                className={`rounded-3xl border-2 ${mod.cardClass} bg-[#FFFDF9]/92 backdrop-blur-xl shadow-lg hover:-translate-y-1.5 transition-all duration-300 p-5 flex flex-col items-center text-center`}
              >
                <div className="w-full h-40 mb-3 flex items-center justify-center">
                  <mod.Svg className="w-full h-full max-w-[240px]" />
                </div>
                <h3 className="font-display text-base font-extrabold text-stone-900">
                  {mod.title}
                </h3>
                <p className={`text-xs font-bold mt-1 ${mod.subColor}`}>
                  {mod.subtitle}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="relative px-8 md:px-12">
            <div className="block md:hidden">
              <button
                onClick={goToPrevTopics}
                aria-label="Previous topics"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-white shadow-lg rounded-full p-2 transition"
              >
                <VscArrowCircleLeft className="text-orange-700" size={30} />
              </button>
              <button
                onClick={goToNextTopics}
                aria-label="Next topics"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-white shadow-lg rounded-full p-2 transition"
              >
                <VscArrowCircleRight className="text-orange-700" size={30} />
              </button>
            </div>

            <Slider ref={topicsSliderRef} {...topicsSettings}>
              {topicSlides.map((slide, index) => (
                <div key={index} className="px-3 py-2">
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="min-h-[340px] rounded-3xl border-2 border-orange-200/80 bg-[#FFFDF9]/92 backdrop-blur-lg shadow-xl p-6 sm:p-8"
                  >
                    <ul className="space-y-4">
                      {slide.map((topic, i) => (
                        <li
                          key={i}
                          className="relative pl-6 text-sm sm:text-base text-stone-800 leading-relaxed font-semibold"
                        >
                          <span
                            className={`absolute left-0 top-2 w-2.5 h-2.5 rounded-full bg-gradient-to-r ${
                              dotColors[i % dotColors.length]
                            }`}
                          />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              ))}
            </Slider>

            <div className="hidden md:block">
              <button
                onClick={goToPrevTopics}
                aria-label="Previous topics"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 bg-white hover:bg-orange-50 shadow-xl rounded-full p-2 transition"
              >
                <VscArrowCircleLeft className="text-orange-700" size={36} />
              </button>
              <button
                onClick={goToNextTopics}
                aria-label="Next topics"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 bg-white hover:bg-orange-50 shadow-xl rounded-full p-2 transition"
              >
                <VscArrowCircleRight className="text-orange-700" size={36} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Topics;
