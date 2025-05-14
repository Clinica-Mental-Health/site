import { Phone, Mail, MessageSquare, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Definição do SocialMedia (mantida e estilizada como Card consistente)
const SocialMedia = () => (
  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm flex flex-col">
    <CardContent className="p-6 flex-grow">
      <h3 className="font-medium text-mentalhealth-brown-600 mb-2">Redes Sociais</h3>
      <div className="flex space-x-4">
        <Button asChild variant="outline" size="icon" className="rounded-full border-mentalhealth-beige-500">
          <a href="https://www.instagram.com/mentalhealthclinica_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram className="h-5 w-5 text-mentalhealth-beige-500" />
          </a>
        </Button>
      </div>
    </CardContent>
  </Card>
);

// Componente para Horário de Atendimento (reintegrado aqui)
const BusinessHoursCard = () => (
  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm flex flex-col">
    <CardContent className="p-6 flex-grow">
      <h3 className="font-medium text-mentalhealth-brown-600 mb-2">Horário de Atendimento</h3>
      <div className="space-y-1 text-sm text-mentalhealth-brown-600/90"> {/* Ajustado espaçamento e tamanho/cor da fonte */}
        <div className="flex justify-between">
          <span>Segunda a Sexta</span>
          <span className="font-medium">8h às 20h</span>
        </div>
        <div className="flex justify-between">
          <span>Sábado</span>
          <span className="font-medium">8h às 12h</span>
        </div>
        <div className="flex justify-between">
          <span>Domingo e Feriados</span>
          <span className="font-medium">Fechado</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

const ContactInfo = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">Informações de Contato</h2>
        
      <div className="flex flex-col gap-6">
        {/* 1. Card Telefone */}
        <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm flex flex-col">
          <CardContent className="p-6 flex-grow">
            <div className="flex items-start">
              <Phone className="w-6 h-6 text-mentalhealth-beige-500 mr-4 mt-1" />
              <div>
                <h3 className="font-medium text-mentalhealth-brown-600">Telefone</h3>
                <p className="text-mentalhealth-brown-600/80">+55 (51) 98127-7972</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. Card WhatsApp */}
        <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm flex flex-col">
          <CardContent className="p-6 flex-grow">
            <div className="flex items-start">
              <MessageSquare className="w-6 h-6 text-green-500 mr-4 mt-1" />
              <div>
                <h3 className="font-medium text-mentalhealth-brown-600">WhatsApp</h3>
                <p className="text-mentalhealth-brown-600/80">+55 (51) 98127-7972</p>
                <Button asChild size="sm" className="mt-2 bg-green-500 hover:bg-green-600">
                  <a 
                    href="https://api.whatsapp.com/send/?phone=5551981277972&text=Ol%C3%A1%2C+tudo+bem%3F+Estava+olhando+o+site+de+voc%C3%AAs+e+gostaria+de+mais+informa%C3%A7%C3%B5es.&type=phone_number&app_absent=0" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Iniciar conversa
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3. Card E-mail */}
        <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm flex flex-col">
          <CardContent className="p-6 flex-grow">
            <div className="flex items-start">
              <Mail className="w-6 h-6 text-mentalhealth-beige-500 mr-4 mt-1" />
              <div>
                <h3 className="font-medium text-mentalhealth-brown-600">E-mail</h3>
                <p className="text-mentalhealth-brown-600/80">mentalhealthclin@gmail.com</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* 4. Redes Sociais */}
        <SocialMedia />

        {/* 5. Horário de Atendimento */}
        <BusinessHoursCard />
        
      </div>
    </div>
  );
};

export default ContactInfo;
