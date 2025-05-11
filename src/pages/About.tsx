
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const About = () => {
  useEffect(() => {
    document.title = "Sobre Nós - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
        <section className="bg-mentalhealth-beige-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6 text-center">
                Sobre a Mental Health
              </h1>
              <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
                <div className="prose prose-lg max-w-none text-mentalhealth-brown-600/90">
                  <p className="lead mb-6">
                    Fundada em 2010, a Mental Health nasceu com a missão de 
                    proporcionar atendimento de qualidade em saúde mental, 
                    integrando diferentes abordagens terapêuticas e respeitando 
                    a individualidade de cada pessoa.
                  </p>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-mentalhealth-brown-600">Nossa História</h2>
                  <p className="mb-6">
                    O que começou como um pequeno consultório com apenas dois profissionais, cresceu para 
                    se tornar uma das principais clínicas de saúde mental da cidade. Ao longo dos anos, 
                    expandimos nossa equipe e serviços, mantendo sempre o compromisso com a qualidade 
                    e humanização do atendimento.
                  </p>
                  
                  <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-md">
                      <img 
                        src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80" 
                        alt="Ambiente da clínica" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-md">
                      <img 
                        src="https://images.unsplash.com/photo-1721322800607-8c38375eef04?auto=format&fit=crop&w=800&q=80" 
                        alt="Sala de terapia" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-mentalhealth-brown-600">Nossa Missão</h2>
                  <p className="mb-6">
                    Promover saúde mental e bem-estar através de atendimento ético, humanizado e baseado 
                    em evidências científicas, respeitando a singularidade de cada pessoa e contribuindo 
                    para uma sociedade mentalmente mais saudável.
                  </p>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-mentalhealth-brown-600">Nossos Valores</h2>
                  <ul className="list-disc pl-5 mb-6">
                    <li className="mb-2">
                      <strong>Ética:</strong> Atuamos com transparência e respeito ao sigilo e confidencialidade.
                    </li>
                    <li className="mb-2">
                      <strong>Empatia:</strong> Colocamo-nos no lugar do outro para compreender suas necessidades.
                    </li>
                    <li className="mb-2">
                      <strong>Excelência:</strong> Buscamos constantemente o aprimoramento de nossos serviços.
                    </li>
                    <li className="mb-2">
                      <strong>Humanização:</strong> Valorizamos a singularidade e a história de cada pessoa.
                    </li>
                    <li className="mb-2">
                      <strong>Ciência:</strong> Baseamos nossas práticas em evidências científicas atualizadas.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nova seção: Nossa Abordagem */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">Nossa Abordagem</h2>
                <p className="text-lg text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                  Priorizamos uma abordagem integrada que considera todos os aspectos que influenciam a saúde mental.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-mentalhealth-beige-50 rounded-lg p-6 shadow-sm transition-transform hover:transform hover:scale-105">
                  <div className="w-12 h-12 bg-mentalhealth-beige-500 rounded-full flex items-center justify-center mb-4 text-white text-xl">1</div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Acolhimento Personalizado</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Cada pessoa que nos procura é recebida com atenção individualizada, respeitando sua história única e necessidades específicas.
                  </p>
                </div>
                
                <div className="bg-mentalhealth-beige-50 rounded-lg p-6 shadow-sm transition-transform hover:transform hover:scale-105">
                  <div className="w-12 h-12 bg-mentalhealth-beige-500 rounded-full flex items-center justify-center mb-4 text-white text-xl">2</div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Diagnóstico Preciso</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Realizamos uma avaliação completa para entender os desafios e potencialidades, possibilitando um plano terapêutico adequado.
                  </p>
                </div>
                
                <div className="bg-mentalhealth-beige-50 rounded-lg p-6 shadow-sm transition-transform hover:transform hover:scale-105">
                  <div className="w-12 h-12 bg-mentalhealth-beige-500 rounded-full flex items-center justify-center mb-4 text-white text-xl">3</div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Acompanhamento Contínuo</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Estabelecemos um vínculo terapêutico sólido, com acompanhamento personalizado e adaptado aos progressos e necessidades.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nova seção: Nossa Estrutura */}
        <section className="bg-mentalhealth-orange-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-6">Nossa Estrutura</h2>
                  <p className="text-lg text-mentalhealth-brown-600/80 mb-6">
                    Contamos com instalações modernas e acolhedoras, projetadas para proporcionar conforto e privacidade durante os atendimentos.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-mentalhealth-beige-500 rounded-full flex items-center justify-center text-white shrink-0 mr-4">✓</div>
                      <div>
                        <h3 className="text-lg font-medium text-mentalhealth-brown-600">Salas Individuais</h3>
                        <p className="text-mentalhealth-brown-600/80">Espaços privativos com isolamento acústico para garantir sigilo durante as sessões.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-mentalhealth-beige-500 rounded-full flex items-center justify-center text-white shrink-0 mr-4">✓</div>
                      <div>
                        <h3 className="text-lg font-medium text-mentalhealth-brown-600">Sala de Grupo</h3>
                        <p className="text-mentalhealth-brown-600/80">Ambiente amplo e confortável para terapias em grupo e atividades coletivas.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-mentalhealth-beige-500 rounded-full flex items-center justify-center text-white shrink-0 mr-4">✓</div>
                      <div>
                        <h3 className="text-lg font-medium text-mentalhealth-brown-600">Recepção Acolhedora</h3>
                        <p className="text-mentalhealth-brown-600/80">Espaço de espera confortável com ambiente tranquilo e acolhedor.</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    asChild
                    className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white"
                  >
                    <Link to="/contato">Agende uma Visita</Link>
                  </Button>
                </div>
                
                <div className="relative">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80" 
                      alt="Estrutura da clínica Mental Health" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-mentalhealth-beige-500 rounded-lg opacity-20 hidden lg:block"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
