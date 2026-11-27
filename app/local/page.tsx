"use client";

import CommitteeSection from "../../components/CommiteeSection";
import OtherBackground from "../../components/OtherBackground";

export default function OrganizingCommitteePage() {
  return (
    <div className="relative min-h-screen">
      <OtherBackground />
      <section className="relative py-24 flex flex-col items-center justify-center min-h-screen">
        <div className="container mx-auto px-4 lg:px-8">
          <CommitteeSection
            title="Organizing Committee"
            category="Local Organizing Committee"
            description="Department of Electronics and Communication Engineering, NIT Rourkela"
          />
        </div>
      </section>
    </div>
  );
}
