"use client";

import React from "react";
import OtherBackground from "../../components/OtherBackground";
import { motion } from "framer-motion";
import { Landmark, Mail, Phone } from "lucide-react";
import { SEMINAR_INFO } from "../../components/seminarData";

function CallForSponsorshipPage() {
  const tierStyles = [
    "border-teal-300/80 from-teal-700 to-emerald-600",
    "border-amber-300/80 from-amber-600 to-orange-700",
    "border-orange-300/80 from-orange-700 to-stone-800",
    "border-stone-300/80 from-stone-700 to-teal-700",
  ];

  return (
    <div className="min-h-screen py-20 relative">
      <OtherBackground />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center mb-12">
          <h2 className="font-display w-fit mx-auto px-6 py-3 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-200/80 shadow-lg text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
            Call for Sponsorship
          </h2>
          <div className="w-28 h-1.5 bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700 mx-auto mt-4 rounded-full" />

          <p className="mt-8 max-w-4xl mx-auto text-stone-700 font-semibold leading-relaxed text-base md:text-lg bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-200/80 rounded-2xl px-6 py-5 shadow-lg">
            We invite RF/microwave companies, EM simulation tool providers,
            quantum computing organizations, embedded hardware partners, and
            research laboratories to partner with the{" "}
            <span className="text-orange-700 font-bold">
              5-Day Seminar on AI/ML and Quantum Technology for Antenna/RF Design
            </span>
            .
          </p>
        </div>

        <h3 className="font-display text-center text-3xl font-extrabold text-stone-900 mb-8">
          Sponsorship Tiers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {[
            {
              title: "Platinum Sponsor",
              amount: "₹3 Lacs",
              image: "/spons-platinum.png",
              benefits: [
                "Complimentary Registration for 3 Delegates",
                "Technical Demo / Simulator Showcase Slot",
                "Logo on Seminar Banner & Digital Brochure",
                "Exhibition / Lab Demo Desk",
              ],
            },
            {
              title: "Gold Sponsor",
              amount: "₹2 Lacs",
              image: "/spons-gold.png",
              benefits: [
                "Complimentary Registration for 2 Delegates",
                "Exhibition / Demo Desk",
                "Logo on Seminar Banner & Digital Brochure",
              ],
            },
            {
              title: "Silver Sponsor",
              amount: "₹1 Lac",
              image: "/spons-silver.png",
              benefits: [
                "Complimentary Registration for 1 Delegate",
                "Logo on Seminar Banner & Digital Brochure",
                "Acknowledgement in Programme Materials",
              ],
            },
            {
              title: "Bronze Sponsor",
              amount: "₹50 Thousand",
              image: "/spons-bronze.png",
              benefits: [
                "Complimentary Registration for 1 Delegate",
                "Logo on Seminar Website & Banner",
              ],
            },
          ].map((tier, idx) => {
            const [borderClass, gradStart, gradTo] = tierStyles[idx].split(" ");
            return (
              <div
                key={tier.title}
                className={`bg-[#FFFDF9]/95 backdrop-blur-md border-2 ${borderClass} rounded-3xl p-7 shadow-xl hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300`}
              >
                <div className="flex justify-center mb-4">
                  <img
                    src={tier.image}
                    alt={tier.title}
                    className="w-24 h-24 object-contain"
                  />
                </div>
                <h4 className="font-display text-center text-stone-900 font-extrabold text-xl mb-3">
                  {tier.title}
                </h4>
                <div className="flex justify-center mb-5">
                  <span
                    className={`font-mono px-5 py-1.5 rounded-full bg-gradient-to-r ${gradStart} ${gradTo} text-white text-xl font-bold shadow`}
                  >
                    {tier.amount}
                  </span>
                </div>
                <ul className="space-y-3 text-sm text-stone-700 font-medium">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2.5">
                      <div className="w-2 h-2 bg-orange-700 rounded-full mt-2 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[#FFFDF9]/95 rounded-2xl shadow-xl border-2 border-orange-200/80 p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-stone-900 mb-3">
                Custom &amp; Partial Sponsorship
              </h3>
              <p className="text-stone-700 text-sm leading-relaxed mb-5">
                Organizations interested in sponsoring hands-on hardware kits
                (Raspberry Pi, ESP-32), software licenses, or partial seminar
                support may contact the Coordinator directly.
              </p>
            </div>
            <div className="space-y-3 bg-gradient-to-r from-teal-50 to-orange-50 border border-orange-200 rounded-xl p-4 text-sm">
              <p className="font-bold text-stone-900">
                Dr. Sandip Ghosal (Coordinator, ECE)
              </p>
              <a
                href={`mailto:${SEMINAR_INFO.contactEmail}`}
                className="font-mono flex items-center gap-2 text-orange-700 font-bold hover:underline"
              >
                <Mail className="w-4 h-4" />
                {SEMINAR_INFO.contactEmail}
              </a>
              <a
                href="tel:+916612462470"
                className="font-mono flex items-center gap-2 text-teal-800 font-bold"
              >
                <Phone className="w-4 h-4 text-teal-700" />
                {SEMINAR_INFO.contactPhone}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[#FFFDF9]/95 rounded-2xl shadow-xl overflow-hidden border-2 border-teal-200/80"
          >
            <div className="bg-gradient-to-r from-stone-900 via-orange-950 to-teal-950 p-4 flex items-center justify-center gap-2 text-white">
              <Landmark className="w-5 h-5 text-amber-300" />
              <h3 className="font-display text-xl font-bold">Official Bank Account Details</h3>
            </div>
            <div className="p-5 space-y-2.5 text-sm">
              <div className="flex justify-between border-b border-stone-200/70 pb-2">
                <span className="font-semibold text-stone-700">Account Name:</span>
                <span className="font-bold text-stone-900">
                  {SEMINAR_INFO.bankDetails.accountName}
                </span>
              </div>
              <div className="flex justify-between border-b border-stone-200/70 pb-2">
                <span className="font-semibold text-stone-700">Account Number:</span>
                <span className="font-mono font-bold text-orange-700">
                  {SEMINAR_INFO.bankDetails.accountNumber}
                </span>
              </div>
              <div className="flex justify-between border-b border-stone-200/70 pb-2">
                <span className="font-semibold text-stone-700">Bank:</span>
                <span className="font-bold text-stone-900">
                  {SEMINAR_INFO.bankDetails.bankName}
                </span>
              </div>
              <div className="flex justify-between border-b border-stone-200/70 pb-2">
                <span className="font-semibold text-stone-700">Branch:</span>
                <span className="font-bold text-stone-900">
                  {SEMINAR_INFO.bankDetails.branchName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-stone-700">IFSC Code:</span>
                <span className="font-mono font-bold text-orange-700">
                  {SEMINAR_INFO.bankDetails.ifscCode}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default CallForSponsorshipPage;
