"use client";

import AboutUs02Block from "@/components/shadcn-space/blocks/about-us-02/index";
import Bentogrid from "@/components/shadcn-space/blocks/bento-grid-01/bentogrid";
import Blog from "@/components/shadcn-space/blocks/blog-01/blog";
import CTA from "@/components/shadcn-space/blocks/cta-01/cta";
import Faq from "@/components/shadcn-space/blocks/faq-01/faq";
import Footer from "@/components/shadcn-space/blocks/footer-02/footer";
import Gallery from "@/components/shadcn-space/blocks/gallery-01/gallery";
import HeroPage from "@/components/shadcn-space/blocks/hero-03/index";
import LogoCloudDemo from "@/components/shadcn-space/blocks/logo-cloud-01/logo-cloud";
import Portfolio from "@/components/shadcn-space/blocks/portfolio-01/portfolio";
import FeaturesScrollBlock from "@/components/shadcn-space/blocks/features-scroll-01/index";
import Team from "@/components/shadcn-space/blocks/team-01/team";
import Testimonials from "@/components/shadcn-space/blocks/testimonial-01/testimonial";
import Testimonial01 from "@/components/shadcn-space/blocks/testimonial-02";
import HeroImage from "@/components/HeroImage";
import HeroSection from "@/components/HeroSection";
import RotatingTextHero from "@/components/RotatingTextHero";
export default function Page() {
  return (
    <main>
      <HeroSection />

      <LogoCloudDemo />
      <AboutUs02Block />
      <FeaturesScrollBlock />
      <HeroImage />
      <RotatingTextHero />
      <Testimonials />
      <Portfolio />
      <Testimonial01 />
      <Team />
      <Gallery />
      <Bentogrid />
      <Faq />
      <Blog />
      <CTA />
      <Footer />
    </main>
  );
}
