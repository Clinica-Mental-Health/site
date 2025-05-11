
import Layout from "@/components/layout/Layout";
import { useEffect } from "react";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import WhatsAppFaq from "@/components/contact/WhatsAppFaq";

const Contact = () => {
  useEffect(() => {
    document.title = "Contato - Mental Health";
  }, []);

  return (
    <Layout>
      <div className="pt-20">
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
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

        <WhatsAppFaq />
      </div>
    </Layout>
  );
};

export default Contact;
