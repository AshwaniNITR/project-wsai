"use client";

import { motion } from "framer-motion";
import { Calendar, Landmark, ExternalLink, Info, Phone, Mail } from "lucide-react";
import { SEMINAR_INFO } from "./seminarData";

const FEE_STYLES = [
  "bg-gradient-to-r from-teal-50 to-emerald-50 border-teal-200/80 text-teal-800",
  "bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200/80 text-amber-800",
  "bg-gradient-to-r from-orange-50 to-stone-100 border-orange-300/80 text-orange-800",
];

export default function FeesPage() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-display w-fit mx-auto px-6 py-3 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-200/80 shadow-lg text-3xl md:text-5xl font-extrabold text-center mb-4 bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Registration Details
        </motion.h2>
        <div className="w-28 h-1.5 bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700 mx-auto mb-10 rounded-full" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#FFFDF9]/95 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border-2 border-orange-200/80 flex flex-col justify-between"
          >
            <div>
              <div className="bg-gradient-to-r from-stone-900 via-orange-950 to-teal-950 p-5">
                <h2 className="font-display text-2xl font-bold text-white text-center">
                  Registration Fees
                </h2>
                <p className="text-amber-200 text-center text-sm mt-1">
                  Non-refundable • Inclusive of 18% GST
                </p>
              </div>
              <div className="p-5 space-y-3">
                {SEMINAR_INFO.fees.map((item, idx) => (
                  <motion.div
                    key={item.category}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.06 }}
                    className={`flex justify-between items-center p-4 rounded-xl border hover:shadow-md transition-shadow ${
                      FEE_STYLES[idx % FEE_STYLES.length]
                    }`}
                  >
                    <div>
                      <span className="font-bold text-stone-900 block">
                        {item.category}
                      </span>
                      <span className="text-xs text-stone-600">{item.note}</span>
                    </div>
                    <span className="font-mono font-extrabold text-xl">{item.amount}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="p-5 pt-0 space-y-2.5">
              <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 flex items-start gap-2.5">
                <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-stone-800 space-y-1">
                  <p className="font-bold">
                    Note: Registration does not include food and lodging.
                  </p>
                  <p>{SEMINAR_INFO.certificateNote}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#FFFDF9]/95 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border-2 border-teal-200/80 flex flex-col justify-between"
          >
            <div>
              <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-stone-900 p-5">
                <div className="flex items-center justify-center gap-2 text-white">
                  <Landmark className="w-5 h-5 text-amber-300" />
                  <h2 className="font-display text-2xl font-bold text-center">
                    Bank A/C Details
                  </h2>
                </div>
                <p className="text-teal-100 text-center text-sm mt-1">
                  Deposit registration fee prior to submitting the form
                </p>
              </div>

              <div className="p-5 space-y-3 text-sm">
                {[
                  { label: "Account Name", value: SEMINAR_INFO.bankDetails.accountName },
                  {
                    label: "Account Number",
                    value: SEMINAR_INFO.bankDetails.accountNumber,
                    mono: true,
                  },
                  { label: "Bank Name", value: SEMINAR_INFO.bankDetails.bankName },
                  { label: "Branch Name", value: SEMINAR_INFO.bankDetails.branchName },
                  {
                    label: "IFSC Code",
                    value: SEMINAR_INFO.bankDetails.ifscCode,
                    mono: true,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between items-center border-b border-stone-200 pb-2.5 gap-4"
                  >
                    <span className="font-semibold text-stone-700">
                      {row.label}:
                    </span>
                    <span
                      className={`text-stone-900 font-bold text-right ${
                        row.mono ? "font-mono tracking-wide text-orange-700" : ""
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 pt-2">
              <div className="p-4 rounded-xl bg-[#FAF7F2] border border-orange-200/70 text-xs sm:text-sm text-stone-700 space-y-1.5">
                <p className="font-bold text-stone-900">
                  Need Help with Payment or Registration?
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  <a
                    href="tel:+916612462470"
                    className="font-mono inline-flex items-center gap-1.5 text-teal-800 font-bold hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {SEMINAR_INFO.contactPhone}
                  </a>
                  <a
                    href={`mailto:${SEMINAR_INFO.contactEmail}`}
                    className="font-mono inline-flex items-center gap-1.5 text-orange-700 font-bold hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {SEMINAR_INFO.contactEmail}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-[#FFFDF9] via-amber-50/60 to-teal-50/70 rounded-2xl p-6 sm:p-8 border-2 border-orange-200/80 text-center shadow-lg">
            <div className="inline-flex items-center gap-2 font-mono px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 text-xs sm:text-sm font-bold mb-3">
              <Calendar className="w-4 h-4" />
              <span>Registration Deadline: {SEMINAR_INFO.registrationDeadline}</span>
            </div>
            <h3 className="font-display text-2xl font-extrabold text-stone-900 mb-2">
              Complete Your Registration
            </h3>
            <p className="text-stone-600 mb-5 max-w-2xl mx-auto text-sm sm:text-base">
              Please register via the official Google Form after completing your
              fee payment to the Continuing Education, NIT Rourkela account.
            </p>
            <a
              href={SEMINAR_INFO.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 animate-spectrum text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-orange-600/30 transition-all hover:scale-105"
            >
              <span>Open Registration Form</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
