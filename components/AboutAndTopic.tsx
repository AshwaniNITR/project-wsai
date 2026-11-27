"use client";

import React from "react";
import AboutUs from "./AboutUs";
import Topics from "./Topics";
import QuantumRF3DShowcase from "./QuantumRF3DShowcase";
import ProgrammeHighlights3D from "./ProgrammeHighlights3D";
import OtherBackground from "./OtherBackground";

const AboutAndTopic = () => {
  return (
    <section className="relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 2xl:px-0">
      <div className="fixed inset-0 -z-20 pointer-events-none">
        <OtherBackground />
      </div>

      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-white/[0.06]" />
      </div>

      <div className="relative z-10 w-full flex justify-center">
        <div className="w-full max-w-7xl space-y-6">
          <AboutUs />
          <QuantumRF3DShowcase />
          <ProgrammeHighlights3D />
          <Topics />
        </div>
      </div>
    </section>
  );
};

export default AboutAndTopic;
