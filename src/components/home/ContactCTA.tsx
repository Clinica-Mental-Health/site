import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-mentalhealth-beige-50 relative overflow-hidden">
      <div 
        className="absolute inset-0 z-0 opacity-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80')"
        }}
      ></div>
      <div className="container mx-auto relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 lg:p-16 max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600 mb-4">Pronto para Dar o Primeiro Passo?</h2>
            <p className="text-lg text-mentalhealth-brown-600/80 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco para agendar sua consulta ou tirar dúvidas sobre nossos serviços. 
              Estamos aqui para ajudar você nessa jornada de autoconhecimento e bem-estar.
            </p>
            <div className="flex justify-center">
              <Button 
                asChild
                className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white flex items-center"
                size="lg"
              >
                <a 
                  href="https://api.whatsapp.com/send/?phone=5551981277972&text=Ol%C3%A1%2C+tudo+bem%3F+Estava+olhando+o+site+de+voc%C3%AAs+e+gostaria+de+mais+informa%C3%A7%C3%B5es.&type=phone_number&app_absent=0" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Fale conosco e agende sua consulta
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
