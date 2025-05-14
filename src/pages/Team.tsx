import Layout from "@/components/layout/Layout";
import { useEffect } from "react";

const teamMembers = [
  {
    name: "Dra. Michelle Britto",
    role: "Psicóloga - CRP 07/33579",
    imageSrc: "/images/MichelleBrittoPsicologa.jpg",
    bio: "Psicóloga clínica com experiência em terapia cognitivo-comportamental, atuando no atendimento de adultos e adolescentes com foco em transtornos de ansiedade, depressão e desenvolvimento pessoal.",
    detailsLink: "#"
  },
  {
    name: "Dra. Mailen",
    role: "Médica",
    imageSrc: "/images/MaillenMedica.jpg",
    bio: "Médica generalista com foco em saúde da família e abordagem humanizada, buscando o bem-estar integral do paciente através da prevenção e tratamento de diversas condições de saúde.",
    detailsLink: "#"
  },
  {
    name: "Jane Bonapaz",
    role: "Psicóloga",
    imageSrc: "/images/JaneBonapazPsciologa.jpg",
    bio: "Psicóloga com especialização em terapia familiar sistêmica, dedicada a auxiliar famílias e casais na resolução de conflitos e fortalecimento de vínculos afetivos.",
    detailsLink: "#"
  },
  {
    name: "Dra. Elisângela",
    role: "Psicopedagoga",
    imageSrc: "/images/ElisângelaPsicopedagoga.jpg",
    bio: "Psicopedagoga com ampla experiência em diagnóstico e intervenção de dificuldades de aprendizagem, auxiliando crianças e adolescentes a desenvolverem seu pleno potencial acadêmico.",
    detailsLink: "#"
  },
  {
    name: "Dra. Ciceli Wolff",
    role: "Psicóloga",
    imageSrc: "/images/CiceliWolfPsicologa.jpg",
    bio: "Psicóloga especialista em psicologia infantil, utilizando abordagens lúdicas e criativas para o atendimento de crianças, auxiliando no desenvolvimento emocional e social.",
    detailsLink: "#"
  },
  {
    name: "Dr. Gabriel Oliveira",
    role: "Nutricionista",
    imageSrc: "/images/GabrielOliveirasNutricionista.jpg",
    bio: "Nutricionista focado em reeducação alimentar e nutrição esportiva, auxiliando pacientes a alcançarem seus objetivos de saúde e bem-estar através de planos alimentares personalizados.",
    detailsLink: "#"
  },
  {
    name: "Dra. Alanna",
    role: "Fonoaudióloga",
    imageSrc: "/images/AlannaFonoaudióloga.jpg",
    bio: "Fonoaudióloga com experiência em distúrbios da fala, linguagem e audição, atendendo crianças e adultos com foco na melhoria da comunicação e qualidade de vida.",
    detailsLink: "#"
  }
];

const Team = () => {
  useEffect(() => {
    document.title = "Nossa Equipe - Mental Health";
  }, []);

  return (
    <Layout>
      <div>
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6">
                Nossa Equipe
              </h1>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Conheça os profissionais dedicados que fazem parte da Mental Health. 
                Nossa equipe multidisciplinar está comprometida em oferecer o melhor 
                atendimento para cuidar da sua saúde mental.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="group">
                  <div className="bg-white border border-mentalhealth-brown-50 rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img 
                        src={member.imageSrc} 
                        alt={member.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mentalhealth-brown-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-1">{member.name}</h3>
                      <p className="text-mentalhealth-orange-600 mb-4">{member.role}</p>
                      <p className="text-mentalhealth-brown-600/80 text-sm">{member.bio}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Team;
