
import { Card, CardContent } from "@/components/ui/card";

const AboutSections = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Nossa História */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-6">Nossa História</h2>
              <div className="space-y-4 text-mentalhealth-brown-600/80 text-lg">
                <p>
                  Fundada em 2010 por um grupo de profissionais dedicados à saúde mental, a Mental Health
                  nasceu com a missão de transformar a forma como tratamos os cuidados psicológicos em nossa sociedade.
                </p>
                <p>
                  O que começou como uma pequena clínica com apenas três profissionais tornou-se um centro
                  de referência em saúde mental na cidade de São Paulo, reunindo especialistas
                  de diversas áreas da psicologia e psiquiatria.
                </p>
                <p>
                  Ao longo desses anos, ampliamos nosso espaço físico e equipe para atender a uma demanda
                  crescente, sempre mantendo como prioridade o bem-estar e a recuperação de cada paciente,
                  com atendimento humanizado e abordagens baseadas em evidências científicas.
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&h=400&q=80"
                alt="História da Mental Health"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Nossa Missão */}
          <div className="bg-mentalhealth-beige-50 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="rounded-lg overflow-hidden shadow-lg order-2 lg:order-1">
                <img
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&h=400&q=80"
                  alt="Missão da Mental Health"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-6">Nossa Missão</h2>
                <div className="space-y-4 text-mentalhealth-brown-600/80 text-lg">
                  <p>
                    Promover saúde mental e bem-estar através de atendimento humanizado e baseado em 
                    evidências científicas, contribuindo para uma sociedade mais saudável e consciente.
                  </p>
                  <p>
                    Nos comprometemos a oferecer cuidado integral, acessível e de excelência técnica,
                    respeitando a individualidade e dignidade de cada pessoa.
                  </p>
                  <p>
                    Buscamos desmistificar o cuidado com a saúde mental e torná-lo parte essencial 
                    do autocuidado, colaborando assim para a redução do estigma e maior adesão aos tratamentos.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Nossos Valores */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-10 text-center">
              Nossos Valores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-mentalhealth-beige-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Ética</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Atuamos com o mais alto padrão ético, respeitando os códigos profissionais e a 
                    confidencialidade de nossos pacientes.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-mentalhealth-beige-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Empatia</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Priorizamos a compreensão da experiência de cada indivíduo, 
                    colocando-nos em seu lugar para oferecer um atendimento realmente humanizado.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-mentalhealth-beige-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Ciência</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Baseamos nossa prática em evidências científicas, mantendo-nos atualizados 
                    sobre os mais recentes avanços em saúde mental.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-mentalhealth-beige-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Inovação</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Buscamos constantemente aprimorar nossos métodos e abordagens, 
                    incorporando novas tecnologias e conhecimentos ao nosso trabalho.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-mentalhealth-beige-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Acessibilidade</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Comprometemo-nos em tornar nossos serviços acessíveis para diferentes 
                    públicos, necessidades e realidades socioeconômicas.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-mentalhealth-beige-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Equidade</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Valorizamos a equidade no atendimento, considerando as particularidades 
                    de cada pessoa e promovendo inclusão e respeito à diversidade.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSections;
