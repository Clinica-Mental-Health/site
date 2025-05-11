
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

const specialties = [
  {
    title: "Psicoterapia Individual",
    description: "Atendimento personalizado que proporciona um espaço seguro para explorar pensamentos, emoções e comportamentos. Ajuda no autoconhecimento, no desenvolvimento de estratégias para lidar com dificuldades emocionais e na melhoria da qualidade de vida.",
    icon: "🧠",
    details: [
      "Sessões individuais com duração de 50 minutos",
      "Abordagem personalizada conforme as necessidades de cada pessoa",
      "Indicada para tratamento de ansiedade, depressão, traumas, fobias e outros transtornos",
      "Auxilia em momentos de transição e tomada de decisões importantes",
      "Ajuda a desenvolver estratégias de enfrentamento para situações difíceis"
    ],
    benefits: "A psicoterapia individual ajuda a desenvolver maior autoconhecimento, melhorar relacionamentos interpessoais, aumentar a autoestima e desenvolver estratégias saudáveis para lidar com emoções e situações desafiadoras."
  },
  {
    title: "Terapia de Casal",
    description: "Mediação de conflitos e fortalecimento de vínculos para relacionamentos mais saudáveis. Trabalha a comunicação, expressão de sentimentos, resolução de problemas e reconstrução da intimidade entre os parceiros.",
    icon: "❤️",
    details: [
      "Sessões com a presença de ambos os parceiros",
      "Frequência semanal ou quinzenal, conforme necessidade",
      "Foco na melhoria da comunicação e resolução de conflitos",
      "Reconstrução de vínculos afetivos e emocionais",
      "Desenvolvimento de estratégias para lidar com crises no relacionamento"
    ],
    benefits: "A terapia de casal proporciona um espaço seguro para diálogos difíceis, ajuda a desenvolver padrões de comunicação mais saudáveis, promove maior compreensão mútua e fortalece a conexão emocional entre os parceiros."
  },
  {
    title: "Terapia Infantil",
    description: "Atendimento especializado para crianças, utilizando recursos lúdicos como jogos, desenhos e brincadeiras. Auxilia no desenvolvimento emocional, na expressão de sentimentos e no enfrentamento de dificuldades específicas da infância.",
    icon: "🧸",
    details: [
      "Sessões adaptadas à idade e desenvolvimento da criança",
      "Utilização de jogos, desenhos e brincadeiras como recursos terapêuticos",
      "Abordagem lúdica que facilita a expressão de emoções e vivências",
      "Orientação aos pais e cuidadores quando necessário",
      "Acompanhamento do desenvolvimento emocional e comportamental"
    ],
    benefits: "A terapia infantil ajuda a criança a desenvolver habilidades emocionais e sociais, expressar sentimentos difíceis, lidar com mudanças e transições, e superar traumas ou dificuldades específicas de forma adequada à sua etapa de desenvolvimento."
  },
  {
    title: "Terapia para Adolescentes",
    description: "Espaço de acolhimento para jovens lidarem com os desafios dessa fase de transição. Aborda questões como identidade, relacionamentos, pressões sociais, escolhas profissionais e conflitos familiares.",
    icon: "🎮",
    details: [
      "Ambiente seguro e sem julgamentos para expressão",
      "Abordagem adaptada aos interesses e linguagem do adolescente",
      "Trabalho com questões de identidade, autoestima e relacionamentos",
      "Orientação para lidar com pressões sociais e acadêmicas",
      "Desenvolvimento de autonomia emocional e tomada de decisões"
    ],
    benefits: "A terapia para adolescentes proporciona suporte durante essa fase desafiadora, ajudando na formação da identidade, no desenvolvimento de habilidades sociais, no manejo das emoções intensas características dessa idade e na construção de relações familiares mais saudáveis."
  },
  {
    title: "Terapia Familiar",
    description: "Atendimento que envolve membros da família para melhorar a dinâmica das relações, a comunicação e resolver conflitos. Promove o entendimento mútuo e fortalece os vínculos familiares.",
    icon: "👪",
    details: [
      "Sessões com a presença dos membros da família relevantes para a questão",
      "Identificação e modificação de padrões disfuncionais de interação",
      "Fortalecimento dos vínculos e da coesão familiar",
      "Melhoria da comunicação entre os membros",
      "Desenvolvimento de estratégias para lidar com crises e transições"
    ],
    benefits: "A terapia familiar ajuda a melhorar a comunicação entre os membros, resolver conflitos de forma construtiva, fortalecer os laços familiares, promover o respeito às diferenças individuais e criar um ambiente de apoio mútuo para todos."
  },
  {
    title: "Avaliação Psicológica",
    description: "Processo que utiliza técnicas e instrumentos específicos para compreender aspectos cognitivos, emocionais e comportamentais. Auxilia no diagnóstico preciso e na elaboração de planos de intervenção adequados.",
    icon: "📋",
    details: [
      "Utilização de testes psicológicos validados cientificamente",
      "Avaliação de aspectos cognitivos, emocionais e comportamentais",
      "Diagnóstico diferencial de transtornos mentais",
      "Elaboração de relatórios e laudos psicológicos",
      "Recomendações personalizadas para tratamento ou intervenção"
    ],
    benefits: "A avaliação psicológica permite um diagnóstico preciso, fundamental para o planejamento de intervenções eficazes, além de proporcionar autoconhecimento e orientação tanto para o paciente quanto para familiares e outros profissionais envolvidos no cuidado."
  },
  {
    title: "Neuropsicologia",
    description: "Avaliação e reabilitação de pacientes com alterações cognitivas e comportamentais associadas a disfunções cerebrais, como problemas de memória, atenção, linguagem e funções executivas.",
    icon: "🔬",
    details: [
      "Avaliação das funções cognitivas através de testes específicos",
      "Reabilitação neuropsicológica personalizada",
      "Atendimento a pessoas com sequelas de AVC, TCE e doenças neurodegenerativas",
      "Intervenção em dificuldades de aprendizagem e TDAH",
      "Orientação a familiares sobre como lidar com as limitações cognitivas"
    ],
    benefits: "A neuropsicologia contribui para a compreensão das relações entre o cérebro e o comportamento, ajudando no diagnóstico de distúrbios neurológicos e oferecendo estratégias de reabilitação que promovem maior autonomia e qualidade de vida."
  },
  {
    title: "Psiquiatria",
    description: "Avaliação, diagnóstico e tratamento de transtornos mentais através de abordagem médica. Quando necessário, inclui o uso de medicamentos para controle de sintomas e melhora da qualidade de vida.",
    icon: "💊",
    details: [
      "Consultas para avaliação e acompanhamento médico-psiquiátrico",
      "Diagnóstico de transtornos mentais baseado em evidências",
      "Prescrição e acompanhamento de tratamento medicamentoso quando necessário",
      "Trabalho integrado com psicólogos e outros profissionais",
      "Monitoramento de efeitos de medicamentos e ajustes terapêuticos"
    ],
    benefits: "O tratamento psiquiátrico pode aliviar sintomas debilitantes de transtornos mentais, melhorando significativamente a qualidade de vida e possibilitando que a pessoa retome suas atividades cotidianas e relacionamentos."
  },
  {
    title: "Terapia em Grupo",
    description: "Espaço de troca de experiências em um ambiente seguro e acolhedor. Promove o aprendizado coletivo, o desenvolvimento de habilidades sociais e o sentimento de pertencimento.",
    icon: "👥",
    details: [
      "Grupos temáticos com foco em questões específicas",
      "Ambiente de apoio mútuo e troca de experiências",
      "Desenvolvimento de habilidades sociais e interpessoais",
      "Redução do sentimento de isolamento e exclusividade dos problemas",
      "Aprendizado através das experiências e perspectivas dos outros"
    ],
    benefits: "A terapia em grupo oferece um sentimento de pertencimento e conexão, permite aprender com as experiências dos outros, desenvolve habilidades sociais em um ambiente seguro e proporciona diferentes perspectivas sobre problemas comuns."
  },
];

const Specialties = () => {
  const [openSpecialty, setOpenSpecialty] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Especialidades - Mental Health";
  }, []);

  const toggleSpecialty = (index: number) => {
    setOpenSpecialty(openSpecialty === index ? null : index);
  };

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
                <Collapsible 
                  key={index} 
                  open={openSpecialty === index}
                  onOpenChange={() => toggleSpecialty(index)}
                >
                  <Card className={`border border-mentalhealth-brown-50 transition-all duration-300 ${openSpecialty === index ? 'border-mentalhealth-beige-500 shadow-md' : 'hover:border-mentalhealth-beige-500 hover:shadow-sm'}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center mb-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 text-2xl transition-colors ${openSpecialty === index ? 'bg-mentalhealth-beige-500 text-white' : 'bg-mentalhealth-beige-50'}`}>
                          {specialty.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-mentalhealth-brown-600">{specialty.title}</h3>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-mentalhealth-brown-600/80 mb-4">{specialty.description}</p>
                      
                      <CollapsibleTrigger asChild>
                        <Button 
                          variant="outline" 
                          className="w-full border-mentalhealth-beige-300 text-mentalhealth-brown-600 hover:bg-mentalhealth-beige-50 hover:text-mentalhealth-brown-600 focus:ring-mentalhealth-beige-500"
                        >
                          {openSpecialty === index ? (
                            <div className="flex items-center">
                              <span>Ver menos</span>
                              <ChevronUp className="ml-2 h-4 w-4" />
                            </div>
                          ) : (
                            <div className="flex items-center">
                              <span>Saiba mais</span>
                              <ChevronDown className="ml-2 h-4 w-4" />
                            </div>
                          )}
                        </Button>
                      </CollapsibleTrigger>
                      
                      <CollapsibleContent className="mt-4 space-y-4 animate-accordion-down">
                        <div>
                          <h4 className="font-medium text-mentalhealth-brown-600 mb-2">O que inclui:</h4>
                          <ul className="list-disc pl-5 space-y-1 text-mentalhealth-brown-600/80">
                            {specialty.details.map((detail, i) => (
                              <li key={i}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-mentalhealth-brown-600 mb-2">Benefícios:</h4>
                          <p className="text-mentalhealth-brown-600/80">{specialty.benefits}</p>
                        </div>
                      </CollapsibleContent>
                    </CardContent>
                  </Card>
                </Collapsible>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Specialties;
