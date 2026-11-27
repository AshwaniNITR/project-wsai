import React from "react";
import Hero from "../components/hero";
import ImportantDatesSlider from "../components/ImportantDates";
import SpeakersCarousel from "../components/SpeakersCarousel";
import AboutAndTopic from "../components/AboutAndTopic";

export default function Page() {
  return (
    <div>
      <Hero />
      <ImportantDatesSlider />
      <SpeakersCarousel />
      <AboutAndTopic />
    </div>
  );
}
