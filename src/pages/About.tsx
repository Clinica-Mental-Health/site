
import Layout from "@/components/layout/Layout";
import { useEffect } from "react";
import AboutSections from "@/components/about/AboutSections";
import ContactCTA from "@/components/home/ContactCTA";

const About = () => {
  useEffect(() => {
    document.title = "Sobre - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6">
                Sobre a Mental Health
              </h1>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Conheça nossa história, missão e os valores que nos guiam na busca por uma 
                sociedade com mais saúde mental e bem-estar psicológico.
              </p>
            </div>
          </div>
        </section>
        
        <AboutSections />
        
        <ContactCTA />
      </div>
    </Layout>
  );
};

export default About;
