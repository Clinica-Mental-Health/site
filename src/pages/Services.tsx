
import Layout from "@/components/layout/Layout";
import { useEffect } from "react";
import ServicesSections from "@/components/services/ServicesSections";
import SpaceGallery from "@/components/services/SpaceGallery";
import ContactCTA from "@/components/home/ContactCTA";

const Services = () => {
  useEffect(() => {
    document.title = "Atendimentos - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6">
                Nossos Atendimentos
              </h1>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Conheça as modalidades de atendimento disponíveis na Mental Health, 
                onde seu bem-estar é nossa prioridade.
              </p>
            </div>
          </div>
        </section>
        
        <ServicesSections />
        
        <SpaceGallery />
        
        <ContactCTA />
      </div>
    </Layout>
  );
};

export default Services;
