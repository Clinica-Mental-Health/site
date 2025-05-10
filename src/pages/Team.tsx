
import Layout from "@/components/layout/Layout";
import { useEffect } from "react";

const teamMembers = [
  {
    name: "Dra. Ana Silva",
    role: "Psiquiatra",
    bio: "Especialista em transtornos de ansiedade e depressão, com mais de 15 anos de experiência clínica. Formada pela USP com residência no Hospital das Clínicas.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Miguel Santos",
    role: "Psicólogo",
    bio: "Especialista em terapia cognitivo-comportamental, atua principalmente com adultos em questões relacionadas ao estresse e desenvolvimento pessoal.",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dra. Carolina Lima",
    role: "Neuropsicóloga",
    bio: "Especializada em avaliação neuropsicológica e reabilitação cognitiva, com foco em transtornos do neurodesenvolvimento e demências.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Rafael Mendes",
    role: "Psicólogo",
    bio: "Especialista em terapia familiar sistêmica e mediação de conflitos. Atua no fortalecimento das relações familiares e na resolução de conflitos.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dra. Juliana Ferreira",
    role: "Psicóloga Infantil",
    bio: "Especializada no atendimento de crianças e adolescentes, utilizando abordagens lúdicas e criativas para promover o desenvolvimento emocional saudável.",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Pedro Almeida",
    role: "Psiquiatra",
    bio: "Especialista em psiquiatria geriátrica, com foco em transtornos neurocognitivos e depressão em idosos. Defensor da abordagem integrativa em saúde mental.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
  },
];

const Team = () => {
  useEffect(() => {
    document.title = "Nossa Equipe - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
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
                        src={member.image} 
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
