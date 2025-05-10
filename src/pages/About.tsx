
import Layout from "@/components/layout/Layout";
import { useEffect } from "react";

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
                  
                  <h2 className="text-2xl font-semibold mb-4 text-mentalhealth-brown-600">Nossa Abordagem</h2>
                  <p className="mb-6">
                    Acreditamos que cada pessoa é única e, por isso, oferecemos tratamentos personalizados 
                    que consideram não apenas os sintomas, mas o indivíduo como um todo. Nossa equipe 
                    multidisciplinar trabalha de forma integrada para proporcionar um cuidado abrangente 
                    e efetivo.
                  </p>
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
