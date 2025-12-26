import React from "react";
import Testimonial from "../components/home/Testimonial";
import Services from "../components/home/Services";
import ClinicInfoPanel from "../components/home/ClinicInfoPanel";
import ReviewSection from "../components/home/ReviewSection";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Testimonial />
      <Services />
      <ClinicInfoPanel />
      <ReviewSection />
    </div>
  );
};

export default Home;
