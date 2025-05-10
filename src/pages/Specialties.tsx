
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useEffect } from "react";

const specialties = [
  {
    title: "Psicoterapia Individual",
    description: "Atendimento personalizado que proporciona um espaço seguro para explorar pensamentos, emoções e comportamentos. Ajuda no autoconhecimento, no desenvolvimento de estratégias para lidar com dificuldades emocionais e na melhoria da qualidade de vida.",
    icon: "🧠"
  },
  {
    title: "Terapia de Casal",
    description: "Mediação de conflitos e fortalecimento de vínculos para relacionamentos mais saudáveis. Trabalha a comunicação, expressão de sentimentos, resolução de problemas e reconstrução da intimidade entre os parceiros.",
    icon: "❤️"
  },
  {
    title: "Terapia Infantil",
    description: "Atendimento especializado para crianças, utilizando recursos lúdicos como jogos, desenhos e brincadeiras. Auxilia no desenvolvimento emocional, na expressão de sentimentos e no enfrentamento de dificuldades específicas da infância.",
    icon: "🧸"
  },
  {
    title: "Terapia para Adolescentes",
    description: "Espaço de acolhimento para jovens lidarem com os desafios dessa fase de transição. Aborda questões como identidade, relacionamentos, pressões sociais, escolhas profissionais e conflitos familiares.",
    icon: "🎮"
  },
  {
    title: "Terapia Familiar",
    description: "Atendimento que envolve membros da família para melhorar a dinâmica das relações, a comunicação e resolver conflitos. Promove o entendimento mútuo e fortalece os vínculos familiares.",
    icon: "👪"
  },
  {
    title: "Avaliação Psicológica",
    description: "Processo que utiliza técnicas e instrumentos específicos para compreender aspectos cognitivos, emocionais e comportamentais. Auxilia no diagnóstico preciso e na elaboração de planos de intervenção adequados.",
    icon: "📋"
  },
  {
    title: "Neuropsicologia",
    description: "Avaliação e reabilitação de pacientes com alterações cognitivas e comportamentais associadas a disfunções cerebrais, como problemas de memória, atenção, linguagem e funções executivas.",
    icon: "🔬"
  },
  {
    title: "Psiquiatria",
    description: "Avaliação, diagnóstico e tratamento de transtornos mentais através de abordagem médica. Quando necessário, inclui o uso de medicamentos para controle de sintomas e melhora da qualidade de vida.",
    icon: "💊"
  },
  {
    title: "Terapia em Grupo",
    description: "Espaço de troca de experiências em um ambiente seguro e acolhedor. Promove o aprendizado coletivo, o desenvolvimento de habilidades sociais e o sentimento de pertencimento.",
    icon: "👥"
  },
];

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
                Na Mental Health, oferecemos uma ampla gama de serviços especializados 
                para atender às suas necessidades específicas de saúde mental.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {specialties.map((specialty, index) => (
                <Card 
                  key={index} 
                  className="border border-mentalhealth-brown-50 hover:border-mentalhealth-beige-500 hover:shadow-md transition-all"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-mentalhealth-beige-50 rounded-full flex items-center justify-center mr-4 text-2xl">
                        {specialty.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-mentalhealth-brown-600">{specialty.title}</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-mentalhealth-brown-600/80">{specialty.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Specialties;
