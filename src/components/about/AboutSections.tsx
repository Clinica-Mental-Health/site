import { Card } from "@/components/ui/card";
import { ShieldCheck, Ear, Award, Users, HeartHandshake, Globe } from "lucide-react";

const AboutSections = () => {
  return (
    <>
      {/* Nossa História */}
      <section className="bg-mentalhealth-beige-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-6">Nossa História</h2>
            <div className="space-y-4 text-mentalhealth-brown-600/80 text-lg">
              <p>
                <strong>Fundada em dezembro de 2024</strong>, em Esteio – RS, a Mental Health nasceu da visão da <strong>Psicóloga Michelle Britto</strong>, responsável técnica da clínica. Inspirada por sua vivência clínica e pelo cenário local, Michelle idealizou um espaço que unisse <strong>acolhimento, ética e rigor científico</strong> para atender às necessidades crescentes de saúde mental na região.
              </p>
              <p>
                O primeiro serviço lançado foi a psicoterapia individual para crianças, adolescentes e adultos. A repercussão foi imediata: em poucos meses, a demanda superou todas as expectativas. Para manter a qualidade, foi montada uma <strong>rede de parcerias estratégicas</strong> com profissionais de neuropsicologia, medicina clínica, fonoaudiologia e psicopedagogia.
              </p>
              <p>
                Desde então, alcançamos marcos como:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-4">
                <li>Integração de agendamento online e prontuário eletrônico;</li>
                <li>Programas especializados em TDAH, TEA e transtornos emocionais;</li>
                <li>Parcerias com escolas e instituições locais para psicoeducação.</li>
              </ul>
              <p>
                Essa trajetória fortaleceu nossa identidade como <strong>referência regional em avaliação e cuidado em saúde mental</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Missão */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-6">Nossa Missão</h2>
            <div className="space-y-4 text-mentalhealth-brown-600/80 text-lg">
              <p>
                <strong>Promover a saúde mental e emocional</strong> de forma <strong>ética, acessível e baseada em evidências</strong>.
              </p>
              <p>
                Oferecemos <strong>atendimentos psicológicos e interdisciplinares de alta qualidade</strong>, com foco no desenvolvimento humano e no <strong>bem-estar integral</strong> de crianças, adolescentes, adultos e famílias.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Visão */}
      <section className="bg-mentalhealth-orange-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-6">Nossa Visão</h2>
            <div className="space-y-4 text-mentalhealth-brown-600/80 text-lg">
              <p>
                Em 5 a 10 anos, queremos ser o <strong>polo de referência em avaliação, pesquisa e formação em saúde mental</strong> na região.
              </p>
              <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong>Expandir serviços especializados</strong> e grupos terapêuticos;</li>
                <li>Criar um <strong>núcleo de capacitação e supervisão</strong> para profissionais;</li>
                <li><strong>Monitorar indicadores de qualidade</strong> (satisfação, efetividade terapêutica e taxa de retorno).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto"> {/* Mantendo max-w-3xl para o título, a grade pode expandir mais se necessário depois */}
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-10 text-center">
              Nossos Valores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <ShieldCheck size={48} className="text-mentalhealth-orange-500 mb-4" />,
                  title: "Ética e Responsabilidade",
                  description: "Agimos com sigilo, respeito e compromisso inabalável com o bem-estar do paciente.",
                },
                {
                  icon: <Ear size={48} className="text-mentalhealth-orange-500 mb-4" />,
                  title: "Empatia e Escuta Ativa",
                  description: "Valorizamos cada história, acolhendo com sensibilidade e atenção.",
                },
                {
                  icon: <Award size={48} className="text-mentalhealth-orange-500 mb-4" />,
                  title: "Excelência Profissional",
                  description: "Práticas baseadas em evidências e formação continuada garantem um atendimento seguro e eficaz.",
                },
                {
                  icon: <Users size={48} className="text-mentalhealth-orange-500 mb-4" />,
                  title: "Colaboração e Integração",
                  description: "Equipe multidisciplinar e parcerias locais fortalecem um cuidado completo.",
                },
                {
                  icon: <HeartHandshake size={48} className="text-mentalhealth-orange-500 mb-4" />,
                  title: "Cuidado Humanizado",
                  description: "Vínculo, confiança e presença genuína são a base do nosso trabalho.",
                },
                {
                  icon: <Globe size={48} className="text-mentalhealth-orange-500 mb-4" />,
                  title: "Respeito à Diversidade",
                  description: "Acolhemos todas as pessoas em suas individualidades, promovendo um ambiente inclusivo e livre de preconceitos.",
                },
              ].map((value, index) => (
                <Card key={index} className="bg-mentalhealth-beige-100 shadow-lg rounded-lg p-6 flex flex-col items-center text-center"> {/* Alterado para bg-mentalhealth-beige-100 para contraste em fundo branco */}
                  {value.icon}
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">{value.title}</h3>
                  <p className="text-mentalhealth-brown-600/80 text-base">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nosso Compromisso */}
      <section className="bg-mentalhealth-beige-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-6">Nosso Compromisso</h2>
            <div className="space-y-4 text-mentalhealth-brown-600/80 text-lg">
              <p>
                Na Mental Health, <strong>cada indivíduo é ouvido em sua singularidade</strong>.
              </p>
              <p>
                Investimos em infraestrutura acolhedora, tecnologia e formação de nossa equipe, sempre com o <strong>olhar humano como centro da prática</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSections;
