
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone, MessageSquare, Facebook, Instagram } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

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
                <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">Informações de Contato</h2>
                  
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
                    <CardContent className="p-6">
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
                    </CardContent>
                  </Card>
                    
                  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start">
                        <Phone className="w-6 h-6 text-mentalhealth-beige-500 mr-4 mt-1" />
                        <div>
                          <h3 className="font-medium text-mentalhealth-brown-600">Telefone</h3>
                          <p className="text-mentalhealth-brown-600/80">(11) 3456-7890</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                    
                  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start">
                        <Mail className="w-6 h-6 text-mentalhealth-beige-500 mr-4 mt-1" />
                        <div>
                          <h3 className="font-medium text-mentalhealth-brown-600">E-mail</h3>
                          <p className="text-mentalhealth-brown-600/80">contato@mentalhealth.com.br</p>
                          <p className="text-mentalhealth-brown-600/80">agendamento@mentalhealth.com.br</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                    
                  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start">
                        <MessageSquare className="w-6 h-6 text-green-500 mr-4 mt-1" />
                        <div>
                          <h3 className="font-medium text-mentalhealth-brown-600">WhatsApp</h3>
                          <p className="text-mentalhealth-brown-600/80">(11) 91234-5678</p>
                          <Button asChild size="sm" className="mt-2 bg-green-500 hover:bg-green-600">
                            <a 
                              href="https://wa.me/5511912345678" 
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
                </div>
                
                <div className="mt-12">
                  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-4">Horário de Atendimento</h3>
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
                    </CardContent>
                  </Card>
                </div>
                
                <div>
                  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-4">Nossa Localização</h3>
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
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-8">
                  <Card className="bg-white border border-mentalhealth-brown-50 shadow-sm">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-4">Redes Sociais</h3>
                      <div className="flex space-x-4">
                        <Button asChild variant="outline" size="icon" className="rounded-full border-mentalhealth-beige-500">
                          <a href="#" aria-label="Instagram">
                            <Instagram className="h-5 w-5 text-mentalhealth-beige-500" />
                          </a>
                        </Button>
                        <Button asChild variant="outline" size="icon" className="rounded-full border-mentalhealth-beige-500">
                          <a href="#" aria-label="Facebook">
                            <Facebook className="h-5 w-5 text-mentalhealth-beige-500" />
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WhatsApp Additional Info Section */}
        <section className="bg-gradient-to-br from-[#8B5CF6] to-[#0EA5E9] py-12 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-6">Dúvidas Frequentes sobre Atendimento</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2">Tempo de Resposta</h3>
                      <p>Respondemos mensagens pelo WhatsApp em até 2 horas durante nosso horário comercial.</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2">Primeiras Consultas</h3>
                      <p>Para agendar sua primeira consulta, recomendamos contato por telefone ou WhatsApp.</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2">Emergências</h3>
                      <p>Em casos de emergência, ligue para (11) 3456-7890 ou procure atendimento médico imediato.</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2">Cancelamentos</h3>
                      <p>Cancelamentos devem ser feitos com pelo menos 24 horas de antecedência pelo mesmo canal do agendamento.</p>
                    </CardContent>
                  </Card>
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
