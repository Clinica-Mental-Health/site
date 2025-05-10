
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="section-padding bg-mentalhealth-orange-50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">Sobre a Mental Health</h2>
            <p className="text-lg text-mentalhealth-brown-600/80 mb-6">
              Fundada em 2010, nossa clínica nasceu do desejo de proporcionar atendimento de qualidade em saúde mental, 
              integrando diferentes abordagens terapêuticas e respeitando a individualidade de cada pessoa.
            </p>
            <p className="text-lg text-mentalhealth-brown-600/80 mb-8">
              Contamos com uma equipe multidisciplinar de profissionais altamente qualificados e 
              comprometidos com o cuidado humanizado e baseado em evidências científicas.
            </p>
            <Button 
              asChild
              className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white"
            >
              <Link to="/sobre">Conheça Nossa História</Link>
            </Button>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80" 
                alt="Ambiente acolhedor da clínica Mental Health" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-mentalhealth-beige-500 rounded-lg hidden lg:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
