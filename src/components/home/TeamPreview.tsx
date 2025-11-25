import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const specialties = [
  {
    title: "Psicologia",
    imageSrc: "/images/clinica1.jpg",
  },

  {
    title: "Psicopedagogia",
    imageSrc: "/images/psicopedagogia.jpg",
  }
];

const TeamPreview = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">Nossas Especialidades</h2>
          <p className="text-lg text-mentalhealth-brown-600/80 max-w-2xl mx-auto">
            Conheça as áreas de atuação da nossa clínica, com profissionais altamente qualificados e comprometidos
            com a excelência no cuidado em saúde mental.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              className="group"
            >
              <div className="relative overflow-hidden rounded-lg shadow-md mb-4 aspect-[1/1]">
                <img
                  src={specialty.imageSrc}
                  alt={specialty.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-semibold text-mentalhealth-brown-600">{specialty.title}</h3>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button
            asChild
            className="bg-transparent hover:bg-mentalhealth-beige-500 text-mentalhealth-brown-600 hover:text-white border border-mentalhealth-beige-500 transition-colors"
            variant="outline"
          >
            <Link to="/equipe">Conheça Toda a Equipe</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TeamPreview;
