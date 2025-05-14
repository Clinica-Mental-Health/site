import Layout from "@/components/layout/Layout";
import { useEffect } from "react";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import WhatsAppFaq from "@/components/contact/WhatsAppFaq";
import { Card, CardContent } from "@/components/ui/card";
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
      style={{ border:0 }} 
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
                  <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-2">Endereço</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Reis Executive Center - R. dos Ferroviários, 215 - Sala 1007 - Centro<br />
                    Esteio - RS, 93265-150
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
              <ContactForm />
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
