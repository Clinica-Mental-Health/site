import Layout from "@/components/layout/Layout";
import { useEffect } from "react";

const specialties = [
  {
    title: "Psicologia",
    imageSrc: "/images/clinica1.jpg",
    description: "Atendimento clínico especializado em terapia cognitivo-comportamental e outras abordagens, focado no tratamento de ansiedade, depressão e desenvolvimento pessoal para adultos e adolescentes.",
  },

  {
    title: "Psicopedagogia",
    imageSrc: "/images/psicopedagogia.jpg",
    description: "Diagnóstico e intervenção em dificuldades de aprendizagem, auxiliando crianças e adolescentes a desenvolverem seu pleno potencial acadêmico e cognitivo.",
  }
];

const Team = () => {
  useEffect(() => {
    document.title = "Nossas Especialidades - Mental Health";
  }, []);

  return (
    <Layout>
      <div>
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6">
                Nossas Especialidades
              </h1>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Conheça as áreas de atuação da Mental Health.
                Nossa equipe multidisciplinar está comprometida em oferecer o melhor
                atendimento para cuidar da sua saúde mental.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {specialties.map((specialty, index) => (
                <div key={index} className="group">
                  <div className="bg-white border border-mentalhealth-brown-50 rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={specialty.imageSrc}
                        alt={specialty.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mentalhealth-brown-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-1">{specialty.title}</h3>
                      <p className="text-mentalhealth-brown-600/80 text-sm">{specialty.description}</p>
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
