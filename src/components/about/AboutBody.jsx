import AboutStory from "./AboutStory";
import WhatWeStandFor from "./WhatWeStandFor";
import MoreThanInternet from "./MoreThanInternet";
import OurImpact from "./OurImpact";
import OurPeople from "./OurPeople";
import CustomerCommitment from "./CustomerCommitment";
import OurBelief from "./OurBelief";
import { TodaySection } from "./AboutLikedSections";
import AboutCTA from "./AboutCTA";
import AboutTestimonials from "./AboutTestimonials";

export default function AboutBody() {
  return (
    <>
      <AboutStory />
      <WhatWeStandFor />
      <CustomerCommitment />
      <OurImpact />
      <MoreThanInternet />
      <OurPeople />
      <OurBelief />
      <TodaySection />
      <AboutTestimonials />
      <AboutCTA />
    </>
  );
}
