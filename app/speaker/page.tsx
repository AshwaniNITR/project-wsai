"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants, easeInOut, easeOut } from "framer-motion";
import { X, FileText, User } from "lucide-react";
import OtherBackground from "../../components/OtherBackground";
import { SEMINAR_SPEAKERS, SeminarSpeaker } from "../../components/seminarData";
import SeminarAvatar from "../../components/SeminarAvatar";

const ACCENTS: ("cyan" | "rose" | "amber" | "emerald" | "indigo")[] = [
  "cyan",
  "rose",
  "amber",
  "emerald",
  "indigo",
];

export default function SpeakersPage() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<SeminarSpeaker | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarSpeaker, setSidebarSpeaker] = useState<SeminarSpeaker | null>(
    null
  );

  const handleSpeakerClick = (speaker: SeminarSpeaker) => {
    setSelectedSpeaker(speaker);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedSpeaker(null), 250);
  };

  const handleBiosketchClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    speaker: SeminarSpeaker
  ) => {
    e.stopPropagation();
    setSidebarSpeaker(speaker);
    setIsSidebarOpen(true);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setTimeout(() => setSidebarSpeaker(null), 250);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: easeOut },
    },
  };

  const modalOverlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.25, ease: easeInOut } },
    exit: { opacity: 0, transition: { duration: 0.2, ease: easeInOut } },
  };

  const modalContentVariants: Variants = {
    hidden: { opacity: 0, scale: 0.92, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", damping: 25, stiffness: 300 },
    },
    exit: { opacity: 0, scale: 0.95, y: 10 },
  };

  const sidebarVariants: Variants = {
    hidden: { x: "100%" },
    visible: {
      x: 0,
      transition: { type: "spring", damping: 25, stiffness: 220 },
    },
    exit: { x: "100%" },
  };

  return (
    <div className="min-h-screen py-16 relative">
      <OtherBackground />

      <div className="relative z-20 container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-6 mb-10">
          <motion.h2
            className="font-display w-fit mx-auto px-6 py-3 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-200/80 shadow-lg text-4xl md:text-5xl font-extrabold text-center mb-4 bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Tentative Speakers
          </motion.h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700 rounded-full mb-4" />
          <p className="text-stone-800 font-semibold text-sm md:text-base text-center max-w-2xl bg-[#FFFDF9]/85 backdrop-blur-md px-5 py-2.5 rounded-full border border-teal-200/80">
            Hands-on simulation demos will be provided by experienced academic researchers and industry experts (More to be added).
          </p>
        </div>

        <motion.div
          className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {SEMINAR_SPEAKERS.map((speaker, idx) => (
            <motion.div
              key={speaker._id}
              variants={cardVariants}
              className="group relative w-72"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="rounded-2xl overflow-hidden shadow-lg bg-[#FFFDF9]/95 backdrop-blur-md border-2 border-orange-200/80 group-hover:border-teal-500 flex flex-col h-full transition-all duration-300 group-hover:shadow-xl">
                <div className="flex justify-center pt-8 pb-4">
                  <SeminarAvatar
                    name={speaker.name}
                    imageUrl={speaker.imageUrl}
                    sizeClass="w-32 h-32"
                    accent={ACCENTS[idx % ACCENTS.length]}
                  />
                </div>

                <div className="flex flex-col p-6 flex-grow">
                  <div className="text-center">
                    <h3 className="font-display font-extrabold text-lg text-stone-900 mb-1 group-hover:text-orange-700 transition-colors">
                      {speaker.name}
                    </h3>
                    <p className="text-stone-600 text-sm font-medium">
                      {speaker.role}
                    </p>
                  </div>

                  {speaker.talkTitle && (
                    <div className="mt-4 text-center">
                      <p className="font-mono text-teal-800 text-xs font-extrabold uppercase tracking-wide mb-1">
                        {speaker.track}
                      </p>
                      <p className="text-stone-700 text-sm italic line-clamp-2">
                        &ldquo;{speaker.talkTitle}&rdquo;
                      </p>
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-stone-200/70 flex gap-2 justify-center">
                    <button
                      onClick={() => handleSpeakerClick(speaker)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-teal-50 text-teal-800 text-xs font-bold rounded-md border border-teal-200 hover:bg-teal-100 transition-all duration-200"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Session Info</span>
                    </button>

                    <button
                      onClick={(e) => handleBiosketchClick(e, speaker)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-orange-50 text-orange-800 text-xs font-bold rounded-md border border-orange-200 hover:bg-orange-100 transition-all duration-200"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>Biography</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {isModalOpen && selectedSpeaker && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm"
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeModal}
          >
            <motion.div
              className="bg-[#FFFDF9] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden"
              variants={modalContentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-stone-900 via-orange-950 to-teal-950 text-white p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold">
                      {selectedSpeaker.name}
                    </h3>
                    <p className="text-amber-200 font-semibold mt-1">
                      {selectedSpeaker.role}
                    </p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-5">
                <div>
                  <h4 className="font-display text-base font-bold text-stone-900 mb-2">
                    Session Focus
                  </h4>
                  <div className="p-4 bg-teal-50 rounded-xl border border-teal-200 text-stone-800 font-semibold">
                    {selectedSpeaker.talkTitle}
                  </div>
                </div>

                {selectedSpeaker.abstract && (
                  <div>
                    <h4 className="font-display text-base font-bold text-stone-900 mb-2">
                      Overview
                    </h4>
                    <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-200 text-stone-700 leading-relaxed">
                      {selectedSpeaker.abstract}
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-stone-200 p-4 bg-[#FAF7F2]">
                <button
                  onClick={closeModal}
                  className="w-full py-2.5 bg-gradient-to-r from-orange-700 to-teal-700 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSidebarOpen && sidebarSpeaker && (
          <>
            <motion.div
              className="fixed inset-0 bg-stone-950/55 z-50"
              variants={modalOverlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={closeSidebar}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#FFFDF9] shadow-2xl z-50 flex flex-col"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="bg-gradient-to-r from-stone-900 via-orange-950 to-teal-950 text-white p-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-display text-2xl font-bold">Speaker Profile</h3>
                  <button
                    onClick={closeSidebar}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="flex justify-center mb-4">
                  <SeminarAvatar
                    name={sidebarSpeaker.name}
                    imageUrl={sidebarSpeaker.imageUrl}
                    sizeClass="w-32 h-32"
                    accent="amber"
                  />
                </div>
                <div className="text-center mb-6">
                  <h4 className="font-display text-xl font-extrabold text-stone-900">
                    {sidebarSpeaker.name}
                  </h4>
                  <p className="text-orange-700 font-semibold text-sm mt-1">
                    {sidebarSpeaker.role}
                  </p>
                </div>

                <div>
                  <h5 className="font-display text-lg font-bold mb-2 text-stone-900">
                    Biography
                  </h5>
                  <p className="text-stone-700 leading-relaxed">
                    {sidebarSpeaker.bio || "Profile details will be updated soon."}
                  </p>
                </div>
              </div>

              <div className="border-t border-stone-200 p-4 bg-[#FAF7F2]">
                <button
                  onClick={closeSidebar}
                  className="w-full py-2.5 bg-gradient-to-r from-orange-700 to-teal-700 text-white font-bold rounded-lg"
                >
                  Close Profile
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
