
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import { NatalSection } from "@/components/NatalSection";
import { TramandaiSection } from "@/components/TramandaiSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import AboutSection from "@/components/home/AboutSection";
import TeamPreview from "@/components/home/TeamPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactCTA from "@/components/home/ContactCTA";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Mental Health - Cuidando da sua saúde mental";
  }, []);

  return (
    <Layout>
      <Hero />
      <NatalSection />
      <TramandaiSection />
      <ServicesOverview />
      <AboutSection />
      <TeamPreview />
      <TestimonialsSection />
      <ContactCTA />
    </Layout>
  );
};

export default Index;
