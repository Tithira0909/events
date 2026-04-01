import React from "react";
import bgUrl from "/assets/img/bg/white-shadow.png";
import OnlineConferenceHero from "@components/OnlineConferenceHero/OnlineConferenceHero";
import TextScrollSlider from "@components/TextScrollSlider/TextScrollSlider";
import OnlineConfFutureEvent from "@components/FutureEvents/OnlineConfFutureEvents";
import AboutConference from "@components/AboutContent/AboutConference";
import OcSpeakersContent from "@components/SpeakersSection/OcSpeakersContent";
import BackgroundImgSet from "@components/BackgroundImgSet/BackgroundImgSet";
import OcTestimonalSection from "@components/Slider/Testimonial/OcTestimonalSection";
import SponsorsSlider from "@components/Slider/SponsorsSlider/SponsorsSlider";
import VideoCountdown from "@components/VideoCountdown/VideoCountdown";
import AccordionSection from "@components/Accordion/AccordionSection";
import OcPricingsection from "@components/Pricing/OcPricingsection";
import RecentBlog from "@components/Blog/RecentBlog";

const OnlineConference: React.FC = () => {
  return (
    <>
      <OnlineConferenceHero />
      <TextScrollSlider styleTwo="style2" />
      <OnlineConfFutureEvent />
      <AboutConference />
      <BackgroundImgSet bgUrl={bgUrl}>
        <OcSpeakersContent />
        <OcTestimonalSection />
      </BackgroundImgSet>
      <SponsorsSlider />
      <VideoCountdown />
      <BackgroundImgSet bgUrl={bgUrl}>
        <AccordionSection />
        <OcPricingsection />
      </BackgroundImgSet>
      <RecentBlog />
    </>
  );
};
export default OnlineConference;
