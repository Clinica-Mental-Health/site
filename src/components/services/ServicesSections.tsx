
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const ServicesSections = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-20">
          {/* Atendimento Presencial */}
          <div>
            <div className="bg-gradient-to-r from-mentalhealth-beige-500/20 to-mentalhealth-orange-50/20 p-2 rounded-md inline-block mb-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600">
                Atendimento Presencial
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-8">
              <div className="lg:col-span-3 space-y-6">
                <p className="text-lg text-mentalhealth-brown-600/80">
                  Nosso atendimento presencial é realizado em um ambiente acolhedor e 
                  confortável, projetado para proporcionar privacidade e bem-estar durante as sessões.
                </p>
                <p className="text-lg text-mentalhealth-brown-600/80">
                  Contamos com salas individuais, equipadas com isolamento acústico e decoração 
                  que promove tranquilidade, fundamentais para um bom processo terapêutico.
                </p>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mt-6">Como funciona?</h3>
                <div className="space-y-4">
                  <div className="flex">
                    <div className="bg-mentalhealth-beige-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                      <span>1</span>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-mentalhealth-brown-600">Agendamento</h4>
                      <p className="text-mentalhealth-brown-600/80">
                        Entre em contato por telefone, WhatsApp ou email para verificar a disponibilidade de horários.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="bg-mentalhealth-beige-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                      <span>2</span>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-mentalhealth-brown-600">Primeira Consulta</h4>
                      <p className="text-mentalhealth-brown-600/80">
                        Na primeira sessão, o profissional realizará uma avaliação inicial para compreender suas necessidades.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="bg-mentalhealth-beige-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                      <span>3</span>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-mentalhealth-brown-600">Plano Terapêutico</h4>
                      <p className="text-mentalhealth-brown-600/80">
                        Após a avaliação, será estabelecido um plano terapêutico adequado às suas necessidades.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <Button asChild className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white">
                    <Link to="/contato">Agendar Consulta Presencial</Link>
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="rounded-lg overflow-hidden shadow-lg h-full">
                  <img
                    src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=500&h=600&q=80"
                    alt="Atendimento Presencial"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Atendimento Online */}
          <div className="bg-mentalhealth-beige-50 rounded-2xl p-8 md:p-12">
            <div className="bg-white/80 p-2 rounded-md inline-block mb-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600">
                Atendimento Online
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-8">
              <div className="lg:col-span-2 order-2 lg:order-1">
                <div className="rounded-lg overflow-hidden shadow-lg h-full">
                  <img
                    src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=500&h=600&q=80"
                    alt="Atendimento Online"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-3 space-y-6 order-1 lg:order-2">
                <p className="text-lg text-mentalhealth-brown-600/80">
                  O atendimento online oferece a mesma qualidade do presencial, com a conveniência de poder 
                  ser realizado de qualquer lugar com acesso à internet.
                </p>
                <p className="text-lg text-mentalhealth-brown-600/80">
                  Utilizamos plataformas seguras e com criptografia para garantir a confidencialidade das sessões, 
                  seguindo todos os padrões éticos e legais para teleatendimento em saúde mental.
                </p>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mt-6">Vantagens do atendimento online</h3>
                <ul className="space-y-2 list-disc pl-5 text-mentalhealth-brown-600/80">
                  <li>Elimina deslocamentos e tempo em trânsito</li>
                  <li>Possibilita atendimento mesmo durante viagens</li>
                  <li>Facilita o acesso para pessoas com dificuldades de locomoção</li>
                  <li>Mesmo nível de confidencialidade e qualidade do atendimento presencial</li>
                  <li>Maior flexibilidade de horários</li>
                </ul>
                <div className="pt-4">
                  <Button asChild className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white">
                    <Link to="/contato">Agendar Consulta Online</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Formas de Pagamento */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-4">
                Formas de Pagamento
              </h2>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Oferecemos diversas opções de pagamento para facilitar seu acesso aos nossos serviços.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8 flex flex-col items-center">
                  <div className="bg-mentalhealth-beige-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 text-center mb-2">Cartão de Crédito</h3>
                  <p className="text-mentalhealth-brown-600/80 text-center">
                    Aceitamos todas as principais bandeiras, com opção de parcelamento em até 6x sem juros.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8 flex flex-col items-center">
                  <div className="bg-mentalhealth-beige-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 text-center mb-2">Transferência PIX</h3>
                  <p className="text-mentalhealth-brown-600/80 text-center">
                    Pagamento instantâneo via PIX, proporcionando praticidade e segurança.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-mentalhealth-brown-50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8 flex flex-col items-center">
                  <div className="bg-mentalhealth-beige-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-mentalhealth-beige-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 text-center mb-2">Dinheiro</h3>
                  <p className="text-mentalhealth-brown-600/80 text-center">
                    Pagamento em espécie, aceito diretamente na clínica no dia da consulta presencial.
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="mt-12 p-6 bg-mentalhealth-orange-50 rounded-lg border border-mentalhealth-orange-600/20">
              <div className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-mentalhealth-orange-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-mentalhealth-orange-600">Importante sobre convênios</h4>
                  <p className="text-mentalhealth-brown-600/80 mt-1">
                    Atualmente, não atendemos por convênios médicos. Todos os nossos atendimentos são particulares.
                    Para mais informações sobre valores e pacotes de sessões, entre em contato conosco.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSections;
