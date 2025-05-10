
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect } from "react";

const Services = () => {
  useEffect(() => {
    document.title = "Atendimentos - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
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
                    <h3 className="text-xl font-medium mb-3 text-mentalhealth-brown-600">Convênios:</h3>
                    <p className="mb-2">
                      Trabalhamos com os principais convênios e planos de saúde do mercado:
                    </p>
                    <ul className="list-disc pl-5 mb-4">
                      <li className="mb-2">Amil</li>
                      <li className="mb-2">Bradesco Saúde</li>
                      <li className="mb-2">SulAmérica</li>
                      <li className="mb-2">Unimed</li>
                      <li className="mb-2">Porto Seguro</li>
                      <li className="mb-2">Entre outros (consulte disponibilidade)</li>
                    </ul>
                    <p className="mb-2 text-sm italic">
                      * A cobertura dos planos pode variar conforme a categoria e a operadora. 
                      Recomendamos verificar diretamente com seu convênio antes do agendamento.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Services;
