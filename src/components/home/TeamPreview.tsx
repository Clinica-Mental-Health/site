import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const teamMembers = [
  {
    name: "Dra. Michelle Britto",
    role: "Psicóloga",
    imageSrc: "/images/MichelleBrittoPsicologa.jpg",
  },
  {
    name: "Dra. Mailen",
    role: "Médica",
    imageSrc: "/images/MaillenMedica.jpg",
  },
  {
    name: "Jane Bonapaz",
    role: "Psicóloga",
    imageSrc: "/images/JaneBonapazPsciologa.jpg",
  }
];

const TeamPreview = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">Nossa Equipe</h2>
          <p className="text-lg text-mentalhealth-brown-600/80 max-w-2xl mx-auto">
            Conheça nossos profissionais altamente qualificados e comprometidos 
            com a excelência no cuidado em saúde mental.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="group"
            >
              <div className="relative overflow-hidden rounded-lg shadow-md mb-4 aspect-[1/1]">
                <img 
                  src={member.imageSrc} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mentalhealth-brown-600/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white">
                    <p className="font-light">Saiba mais</p>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-mentalhealth-brown-600">{member.name}</h3>
              <p className="text-mentalhealth-orange-600">{member.role}</p>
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
