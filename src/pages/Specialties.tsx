
import Layout from "@/components/layout/Layout";
import { useEffect } from "react";
import SpecialtiesWithModals from "@/components/specialties/SpecialtiesWithModals";
import ContactCTA from "@/components/home/ContactCTA";

const Specialties = () => {
  useEffect(() => {
    document.title = "Especialidades - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6">
                Nossas Especialidades
              </h1>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Conheça as áreas de especialização da nossa equipe multidisciplinar, 
                formada por profissionais altamente qualificados e comprometidos com o seu bem-estar.
              </p>
            </div>
          </div>
        </section>
        
        <SpecialtiesWithModals />
        
        <ContactCTA />
      </div>
    </Layout>
  );
};

export default Specialties;
