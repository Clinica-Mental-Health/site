import Layout from "@/components/layout/Layout";
import { useEffect } from "react";
import ContactInfo from "@/components/contact/ContactInfo";
import WhatsAppFaq from "@/components/contact/WhatsAppFaq";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaWhatsapp } from 'react-icons/fa';
import { MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const LocationMap = () => (
  <div className="aspect-video rounded-lg overflow-hidden border border-mentalhealth-brown-50 shadow-sm">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13842.168369621932!2d-51.1819813!3d-29.8486365!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95196f2c8e67b9f9%3A0xeda52301ba9a4d06!2sMental%20Health%20-%20Sa%C3%BAde%20mental%20e%20avalia%C3%A7%C3%A3o%20neuropsicol%C3%B3gica!5e0!3m2!1spt-PT!2sbr!4v1747164811286!5m2!1spt-PT!2sbr"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Mapa da localização da clínica Mental Health"
    ></iframe>
  </div>
);

const AddressLocationSection = () => (
  <section className="py-12 md:py-16">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-12 text-center">Nosso Endereço e Localização</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="space-y-6">
          <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start">
                <MapPin className="w-8 h-8 text-mentalhealth-beige-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Unidade Esteio</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Reis Executive Center - R. dos Ferroviários, 215 - Sala 1007 - Centro<br />
                    Esteio - RS, 93265-150
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start">
                <MapPin className="w-8 h-8 text-mentalhealth-beige-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Unidade Tramandaí</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Av Atlântico 1698, Centro<br />
                    Tramandaí - RS, 95590-000
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <div>
            <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-4">Reis Executive Center</h3>
            <Dialog>
              <DialogTrigger asChild>
                <div
                  className="cursor-pointer mx-auto md:mx-0 rounded-lg overflow-hidden shadow-md hover:opacity-80 transition-opacity"
                  style={{ width: '30%' }}
                >
                  <img
                    src="/images/reisFachada1.png"
                    alt="Fachada do Prédio Reis Executive Center - Clique para ampliar"
                    className="w-full h-auto object-cover aspect-[4/3]"
                  />
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-3xl p-2 sm:p-4 flex justify-center items-center">
                <img
                  src="/images/reisFachada1.png"
                  alt="Fachada do Prédio Reis Executive Center Ampliada"
                  className="rounded-md w-4/5 max-h-[85vh] object-contain"
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className="min-h-[300px] md:min-h-[400px]">
          <LocationMap />
        </div>
      </div>
    </div>
  </section>
);

const WhatsAppContactCard = () => (
  <Card className="h-full flex flex-col bg-mentalhealth-beige-50 border-mentalhealth-green-600 shadow-lg">
    <CardHeader className="pb-4">
      <CardTitle className="text-2xl font-semibold text-mentalhealth-green-700 flex items-center">
        <FaWhatsapp className="w-7 h-7 mr-3 text-mentalhealth-green-600" />
        Fale Conosco Pelo WhatsApp
      </CardTitle>
      <CardDescription className="text-mentalhealth-brown-600/90 pt-2 text-base">
        Entre em contato de forma rápida e prática! Nossa equipe está pronta para te atender e tirar suas dúvidas.
      </CardDescription>
    </CardHeader>
    <CardContent className="flex-grow flex flex-col justify-center items-center text-center">
      <div className="mb-6 space-y-4 text-mentalhealth-brown-600/90">
        <h4 className="font-semibold text-xl text-mentalhealth-green-700">
          Como funciona nosso atendimento via WhatsApp:
        </h4>
        <ol className="list-decimal list-inside text-left space-y-2 text-base">
          <li><strong>Primeiro Contato:</strong> Ao clicar no botão abaixo, você iniciará uma conversa conosco com uma mensagem automática.</li>
          <li><strong>Triagem Inicial:</strong> Nossa equipe de atendimento responderá o mais breve possível para entender sua necessidade (agendamento, informações, etc.).</li>
          <li><strong>Direcionamento:</strong> Encaminharemos sua solicitação ao setor ou profissional mais indicado para te ajudar.</li>
          <li><strong>Agendamento (se necessário):</strong> Caso deseje marcar uma consulta, te auxiliaremos a encontrar o melhor horário e o especialista ideal para você.</li>
        </ol>
        <div className="pt-3 text-left">
          <h5 className="font-semibold text-mentalhealth-green-700 mb-1">Pelo WhatsApp, você pode:</h5>
          <ul className="list-disc list-inside space-y-1 text-base">
            <li>Solicitar informações sobre nossos serviços e especialidades.</li>
            <li>Verificar horários disponíveis e agendar sua consulta.</li>
            <li>Tirar dúvidas rápidas sobre tratamentos e abordagens.</li>
            <li>Obter informações sobre valores e formas de pagamento.</li>
            <li>Confirmar ou reagendar seus atendimentos.</li>
          </ul>
        </div>
        <p className="pt-4 text-base">
          Estamos aqui para facilitar seu acesso aos nossos serviços e garantir um atendimento ágil e humanizado.
        </p>
      </div>
      <Button
        asChild
        className="bg-mentalhealth-green-500 hover:bg-mentalhealth-green-600 text-white py-3 px-6 text-lg rounded-md w-full md:w-3/4 lg:w-2/3"
      >
        <a
          href="https://api.whatsapp.com/send/?phone=5551981277972&text=Ol%C3%A1%2C+tudo+bem%3F+Estava+olhando+o+site+de+voc%C3%AAs+e+gostaria+de+mais+informa%C3%A7%C3%B5es.&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center"
        >
          <FaWhatsapp className="w-5 h-5 mr-2 text-white" />
          Conversar via WhatsApp
        </a>
      </Button>
    </CardContent>
  </Card>
);

const Contact = () => {
  useEffect(() => {
    document.title = "Contato - Mental Health";
  }, []);

  return (
    <Layout>
      <div>
        <section className="bg-white pt-16 md:pt-24 pb-8 md:pb-12">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 md:mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold text-mentalhealth-brown-600 mb-6">
                Entre em Contato
              </h1>
              <p className="text-xl text-mentalhealth-brown-600/80 max-w-3xl mx-auto">
                Estamos à disposição para responder suas dúvidas, receber sugestões
                ou agendar sua consulta. Entre em contato conosco por um dos nossos canais.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <WhatsAppContactCard />
              <ContactInfo />
            </div>
          </div>
        </section>

        <AddressLocationSection />

        <WhatsAppFaq />
      </div>
    </Layout>
  );
};

export default Contact;
