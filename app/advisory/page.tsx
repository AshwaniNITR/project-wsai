"use client";

import CommitteeSection from "../../components/CommiteeSection";
import OtherBackground from "../../components/OtherBackground";

export default function TentativeAdvisoryPage() {
  return (
    <div className="relative min-h-screen">
      <OtherBackground />
      <section className="relative py-24 flex flex-col items-center justify-center min-h-screen">
        <div className="container mx-auto px-4 lg:px-8">
          <CommitteeSection
            title="Tentative Resource Persons & Advisory"
            category="Central Advisory Committee"
            description="Tentative academic and industry experts (More to be added)"
          />
        </div>
      </section>
    </div>
  );
}
