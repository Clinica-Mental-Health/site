
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    document.title = "Contato - Mental Health";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission with timeout
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensagem enviada!",
        description: "Entraremos em contato em breve.",
      });
      
      // Reset form
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }, 1500);
  };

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
              <div className="bg-mentalhealth-beige-50 rounded-lg p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">Envie uma Mensagem</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-mentalhealth-brown-600">Nome</label>
                    <Input 
                      id="name" 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required
                      className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-mentalhealth-brown-600">E-mail</label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required
                      className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-mentalhealth-brown-600">Telefone</label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-mentalhealth-brown-600">Mensagem</label>
                    <Textarea 
                      id="message" 
                      rows={5} 
                      value={message} 
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white"
                  >
                    {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                  </Button>
                </form>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">Informações de Contato</h2>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <MapPin className="w-6 h-6 text-mentalhealth-beige-500 mr-4 mt-1" />
                      <div>
                        <h3 className="font-medium text-mentalhealth-brown-600">Endereço</h3>
                        <p className="text-mentalhealth-brown-600/80">
                          Av. Paulista, 1000, Bela Vista<br />
                          São Paulo - SP, 01310-100
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Phone className="w-6 h-6 text-mentalhealth-beige-500 mr-4 mt-1" />
                      <div>
                        <h3 className="font-medium text-mentalhealth-brown-600">Telefone</h3>
                        <p className="text-mentalhealth-brown-600/80">(11) 3456-7890</p>
                        <p className="text-mentalhealth-brown-600/80">(11) 91234-5678 (WhatsApp)</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Mail className="w-6 h-6 text-mentalhealth-beige-500 mr-4 mt-1" />
                      <div>
                        <h3 className="font-medium text-mentalhealth-brown-600">E-mail</h3>
                        <p className="text-mentalhealth-brown-600/80">contato@mentalhealth.com.br</p>
                        <p className="text-mentalhealth-brown-600/80">agendamento@mentalhealth.com.br</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">Horário de Funcionamento</h2>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-mentalhealth-brown-600">Segunda a Sexta</p>
                      <p className="text-mentalhealth-brown-600 font-medium">8h às 20h</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-mentalhealth-brown-600">Sábado</p>
                      <p className="text-mentalhealth-brown-600 font-medium">8h às 12h</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-mentalhealth-brown-600">Domingo e Feriados</p>
                      <p className="text-mentalhealth-brown-600 font-medium">Fechado</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">Nossa Localização</h2>
                  <div className="aspect-video rounded-lg overflow-hidden border border-mentalhealth-brown-50 shadow-sm">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0976797611065!2d-46.654197525080924!3d-23.565023961681745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1715324639943!5m2!1spt-BR!2sbr" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Mapa da localização da clínica Mental Health"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
