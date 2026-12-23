
"use client";

import Banner from "@/components/banner";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Main Homepage Banner Carousel */}
      <Banner />

      {/* SkillKwiz Homepage Sections */}
      <div className="bg-white relative z-10">

        {/* Authenticate Skills */}
        <AuthenticateSkillsSection />

        {/* Why Choose SkillKwiz */}
        <WhyChooseSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Login Section */}
        <LoginSection />

      </div>

    </main>
  );
}
