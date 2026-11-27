"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { SEMINAR_COMMITTEE, SeminarCommitteeMember } from "./seminarData";
import SeminarAvatar from "./SeminarAvatar";

interface CommitteeSectionProps {
  title: string;
  category: "Local Organizing Committee" | "Central Advisory Committee";
  description?: string;
}

const FRAME_GRADIENTS = [
  "from-orange-700 via-amber-500 to-teal-700",
  "from-teal-700 via-emerald-500 to-amber-500",
  "from-amber-600 via-orange-700 to-stone-800",
  "from-stone-800 via-teal-700 to-orange-600",
];

function FramedCommitteeCard({
  member,
  accent = "indigo",
  frameIdx = 0,
}: {
  member: SeminarCommitteeMember;
  accent?: "cyan" | "indigo" | "violet" | "rose" | "emerald" | "amber";
  frameIdx?: number;
}) {
  return (
    <div className="group relative w-72 sm:w-80">
      <div
        className={`rounded-3xl overflow-hidden bg-gradient-to-br ${
          FRAME_GRADIENTS[frameIdx % FRAME_GRADIENTS.length]
        } p-[3px] shadow-xl transition-transform duration-300 group-hover:scale-[1.03]`}
      >
        <div className="bg-[#FFFDF9] rounded-3xl flex flex-col items-center p-7 h-full justify-between">
          <div className="flex flex-col items-center">
            <div className="mb-4">
              <SeminarAvatar
                name={member.name}
                imageUrl={member.imageUrl}
                sizeClass="w-32 h-32"
                accent={accent}
              />
            </div>

            <h4 className="font-display font-extrabold text-xl text-stone-900 text-center mb-1">
              {member.name}
            </h4>
            <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-orange-700 text-center mb-1">
              {member.role}
            </p>
            <p className="text-sm font-medium text-stone-600 text-center">
              {member.designation}
            </p>
          </div>

          {(member.email || member.phone) && (
            <div className="mt-4 pt-3 border-t border-stone-200/70 w-full space-y-1.5 text-xs">
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="font-mono flex items-center justify-center gap-1.5 text-teal-800 hover:underline font-bold"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{member.email}</span>
                </a>
              )}
              {member.phone && (
                <a
                  href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                  className="font-mono flex items-center justify-center gap-1.5 text-stone-800 hover:text-orange-700 font-bold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{member.phone}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-8">
      <div className="h-[2px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-teal-600 to-orange-600" />
      <h3 className="font-display text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent uppercase tracking-[0.16em] text-center">
        {label}
      </h3>
      <div className="h-[2px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-amber-500 to-orange-600" />
    </div>
  );
}

export default function CommitteeSection({
  title,
  category,
  description,
}: CommitteeSectionProps) {
  const members = SEMINAR_COMMITTEE.filter((m) => m.category === category).sort(
    (a, b) => a.order - b.order
  );

  const organizingSections: (
    | "Patron"
    | "Chairperson"
    | "Coordinator"
    | "Student Coordinators"
  )[] = ["Patron", "Chairperson", "Coordinator", "Student Coordinators"];

  const accents: ("indigo" | "cyan" | "rose" | "emerald")[] = [
    "indigo",
    "cyan",
    "rose",
    "emerald",
  ];

  return (
    <div className="mb-16 flex flex-col items-center">
      <div className="mb-14 w-full text-center">
        <motion.h2
          className="font-display w-fit mx-auto px-6 py-3 rounded-full bg-[#FFFDF9]/90 backdrop-blur-md border-2 border-orange-200/80 shadow-lg text-3xl md:text-5xl font-extrabold text-center mb-4 bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h2>
        <div className="w-28 h-1.5 bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700 mx-auto mb-6 rounded-full" />
        {description && (
          <p className="w-fit mx-auto px-6 py-2 text-sm md:text-base text-stone-800 font-semibold rounded-full bg-[#FFFDF9]/85 backdrop-blur-md border border-teal-200/70 shadow-sm">
            {description}
          </p>
        )}
      </div>

      {category === "Local Organizing Committee" ? (
        <div className="w-full space-y-16">
          {organizingSections.map((sec, sIdx) => {
            const secMembers = members.filter((m) => m.section === sec);
            if (secMembers.length === 0) return null;
            return (
              <motion.div
                key={sec}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: sIdx * 0.08 }}
                className="flex flex-col items-center"
              >
                <SectionHeading label={sec} />
                <div className="flex flex-wrap justify-center gap-8 w-full max-w-5xl">
                  {secMembers.map((member) => (
                    <FramedCommitteeCard
                      key={member._id}
                      member={member}
                      accent={accents[sIdx % accents.length]}
                      frameIdx={sIdx}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="w-full flex flex-col items-center">
          <div className="mb-8 font-mono px-5 py-2 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold shadow-sm">
            Tentative List • Additional resource persons &amp; advisory members to be added
          </div>
          <div className="flex flex-wrap justify-center gap-7 w-full max-w-6xl">
            {members.map((member, index) => (
              <motion.div
                key={member._id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <FramedCommitteeCard
                  member={member}
                  accent={accents[index % accents.length]}
                  frameIdx={index}
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
