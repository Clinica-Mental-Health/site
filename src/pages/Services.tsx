
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Services = () => {
  useEffect(() => {
    document.title = "Atendimentos - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
        {/* Seção Principal com Tabs */}
        <section className="bg-mentalhealth-beige-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6">
                Atendimentos
              </h1>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Na Mental Health, oferecemos diferentes modalidades de atendimento para 
                melhor se adaptar às suas necessidades e ao seu estilo de vida.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
              <Tabs defaultValue="inperson" className="w-full">
                <div className="border-b border-mentalhealth-brown-50">
                  <TabsList className="w-full justify-start rounded-none bg-transparent border-b overflow-x-auto">
                    <TabsTrigger 
                      value="inperson"
                      className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-mentalhealth-beige-500 data-[state=active]:text-mentalhealth-brown-600 data-[state=active]:shadow-none rounded-none"
                    >
                      Atendimento Presencial
                    </TabsTrigger>
                    <TabsTrigger 
                      value="online"
                      className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-mentalhealth-beige-500 data-[state=active]:text-mentalhealth-brown-600 data-[state=active]:shadow-none rounded-none"
                    >
                      Atendimento Online
                    </TabsTrigger>
                    <TabsTrigger 
                      value="payment"
                      className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-mentalhealth-beige-500 data-[state=active]:text-mentalhealth-brown-600 data-[state=active]:shadow-none rounded-none"
                    >
                      Formas de Pagamento
                    </TabsTrigger>
                  </TabsList>
                </div>
                
                <TabsContent value="inperson" className="p-8">
                  <div className="prose max-w-none text-mentalhealth-brown-600/90">
                    <h2 className="text-2xl font-semibold mb-4 text-mentalhealth-brown-600">Atendimento Presencial</h2>
                    <p className="mb-4">
                      Nosso atendimento presencial é realizado em um ambiente acolhedor e confortável, 
                      projetado para proporcionar segurança e privacidade durante as sessões.
                    </p>
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Como Funciona:</h3>
                    <ul className="list-disc pl-5 mb-4">
                      <li className="mb-2">Consultas realizadas na sede da clínica</li>
                      <li className="mb-2">Duração média de 50 minutos por sessão</li>
                      <li className="mb-2">Salas individuais com isolamento acústico</li>
                      <li className="mb-2">Ambiente climatizado e confortável</li>
                      <li className="mb-2">Recepção acolhedora com sala de espera</li>
                    </ul>
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Horário de Funcionamento:</h3>
                    <p className="mb-2">Segunda a sexta: 8h às 20h</p>
                    <p className="mb-4">Sábados: 8h às 12h</p>
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Como Agendar:</h3>
                    <p className="mb-2">
                      Para agendar sua consulta presencial, entre em contato por telefone ou WhatsApp: 
                      <strong className="text-mentalhealth-orange-600"> (11) 3456-7890</strong>
                    </p>
                    <p className="mb-4">
                      Você também pode agendar através do nosso e-mail: 
                      <a href="mailto:agendamento@mentalhealth.com.br" className="text-mentalhealth-orange-600"> agendamento@mentalhealth.com.br</a>
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="online" className="p-8">
                  <div className="prose max-w-none text-mentalhealth-brown-600/90">
                    <h2 className="text-2xl font-semibold mb-4 text-mentalhealth-brown-600">Atendimento Online</h2>
                    <p className="mb-4">
                      O atendimento online oferece a mesma qualidade do atendimento presencial, 
                      com a conveniência de poder ser realizado de qualquer lugar, através de videoconferência.
                    </p>
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Vantagens:</h3>
                    <ul className="list-disc pl-5 mb-4">
                      <li className="mb-2">Comodidade de realizar sessões no conforto de casa</li>
                      <li className="mb-2">Economia de tempo e custos de deslocamento</li>
                      <li className="mb-2">Mesmo padrão de qualidade do atendimento presencial</li>
                      <li className="mb-2">Plataforma segura e criptografada</li>
                      <li className="mb-2">Flexibilidade de horários</li>
                    </ul>
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Requisitos Técnicos:</h3>
                    <ul className="list-disc pl-5 mb-4">
                      <li className="mb-2">Conexão estável com internet</li>
                      <li className="mb-2">Dispositivo com câmera e microfone</li>
                      <li className="mb-2">Ambiente tranquilo e privado para a sessão</li>
                    </ul>
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Como Funciona:</h3>
                    <p className="mb-2">
                      Após o agendamento, você receberá um link para acesso à sala virtual.
                      Basta clicar no link no horário marcado para iniciar sua sessão.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="payment" className="p-8">
                  <div className="prose max-w-none text-mentalhealth-brown-600/90">
                    <h2 className="text-2xl font-semibold mb-4 text-mentalhealth-brown-600">Formas de Pagamento</h2>
                    <p className="mb-4">
                      Na Mental Health, oferecemos diversas opções de pagamento para sua conveniência.
                    </p>
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Aceitamos:</h3>
                    <ul className="list-disc pl-5 mb-4">
                      <li className="mb-2">Dinheiro</li>
                      <li className="mb-2">Cartões de crédito (parcelamento em até 3x sem juros)</li>
                      <li className="mb-2">Cartões de débito</li>
                      <li className="mb-2">Transferência PIX</li>
                    </ul>
                    <div className="p-4 bg-mentalhealth-beige-50 rounded-md border border-mentalhealth-beige-200 mb-4">
                      <p className="text-sm italic">
                        <strong>Nota:</strong> Não atendemos por planos de saúde ou convênios. Todos os nossos 
                        atendimentos são particulares, garantindo assim total flexibilidade e personalização 
                        do tratamento conforme as necessidades específicas de cada paciente.
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Nova Seção: Primeira Consulta */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">Sua Primeira Consulta</h2>
                <p className="text-lg text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                  Entendemos que buscar ajuda pode gerar inseguranças. Conheça como funciona sua primeira consulta conosco.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <span className="w-10 h-10 rounded-full bg-mentalhealth-beige-500 text-white flex items-center justify-center font-semibold mr-3">1</span>
                      <h3 className="text-xl font-medium text-mentalhealth-brown-600">Agendamento</h3>
                    </div>
                    <p className="text-mentalhealth-brown-600/80 pl-14">
                      Entre em contato por telefone, WhatsApp ou email para agendar sua primeira consulta. 
                      Nossa equipe irá auxiliá-lo na escolha do profissional mais adequado para suas necessidades.
                    </p>
                  </div>
                  
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <span className="w-10 h-10 rounded-full bg-mentalhealth-beige-500 text-white flex items-center justify-center font-semibold mr-3">2</span>
                      <h3 className="text-xl font-medium text-mentalhealth-brown-600">Chegada</h3>
                    </div>
                    <p className="text-mentalhealth-brown-600/80 pl-14">
                      Recomendamos chegar com 15 minutos de antecedência para preencher uma ficha inicial. 
                      Você será recebido em nossa recepção acolhedora enquanto aguarda ser chamado.
                    </p>
                  </div>
                </div>
                
                <div>
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <span className="w-10 h-10 rounded-full bg-mentalhealth-beige-500 text-white flex items-center justify-center font-semibold mr-3">3</span>
                      <h3 className="text-xl font-medium text-mentalhealth-brown-600">A Consulta</h3>
                    </div>
                    <p className="text-mentalhealth-brown-600/80 pl-14">
                      Durante a primeira sessão, o terapeuta fará perguntas para compreender melhor sua situação.
                      Esta é uma oportunidade para você expressar suas preocupações e expectativas quanto ao tratamento.
                    </p>
                  </div>
                  
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <span className="w-10 h-10 rounded-full bg-mentalhealth-beige-500 text-white flex items-center justify-center font-semibold mr-3">4</span>
                      <h3 className="text-xl font-medium text-mentalhealth-brown-600">Próximos Passos</h3>
                    </div>
                    <p className="text-mentalhealth-brown-600/80 pl-14">
                      Ao final da primeira consulta, o profissional proporá um plano terapêutico personalizado,
                      incluindo a frequência recomendada das sessões e possíveis abordagens para seu caso.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <Button 
                  asChild
                  className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white px-8 py-6 text-lg"
                >
                  <Link to="/contato">Agende Sua Primeira Consulta</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Nova Seção: Perguntas Frequentes */}
        <section className="bg-mentalhealth-beige-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">Perguntas Frequentes</h2>
                <p className="text-lg text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                  Esclarecemos as dúvidas mais comuns sobre nossos atendimentos.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-medium text-mentalhealth-brown-600 mb-3">Qual a duração das sessões?</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Nossas sessões têm duração padrão de 50 minutos, o que é considerado o tempo ideal 
                    para um atendimento terapêutico eficaz.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-medium text-mentalhealth-brown-600 mb-3">Com que frequência devo ir às sessões?</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    A frequência é determinada junto com seu terapeuta, de acordo com suas necessidades específicas. 
                    Geralmente, iniciamos com sessões semanais e ajustamos conforme o progresso.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-medium text-mentalhealth-brown-600 mb-3">Posso trocar de terapeuta?</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Sim. A relação terapêutica é fundamental para o sucesso do tratamento. 
                    Se você sentir que não houve uma boa conexão, pode solicitar a troca de profissional.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-medium text-mentalhealth-brown-600 mb-3">O atendimento online é eficaz?</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Sim. Pesquisas mostram que a psicoterapia online pode ser tão eficaz quanto a presencial, 
                    mantendo o mesmo nível de qualidade e resultados terapêuticos.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-medium text-mentalhealth-brown-600 mb-3">Quanto tempo dura um tratamento?</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    O tempo de tratamento varia de acordo com cada caso. Alguns benefícios podem ser percebidos 
                    logo nas primeiras sessões, enquanto processos mais profundos demandam mais tempo.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-medium text-mentalhealth-brown-600 mb-3">Preciso me preparar para a sessão?</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Não há necessidade de preparação específica. Apenas venha como você está, 
                    com disposição para falar sobre o que estiver sentindo naquele momento.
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

export default Services;
