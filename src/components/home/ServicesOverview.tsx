
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Psicoterapia Individual",
    description: "Atendimento personalizado para ajudar no autoconhecimento e na superação de desafios emocionais.",
    icon: "🧠"
  },
  {
    title: "Terapia de Casal",
    description: "Mediação de conflitos e fortalecimento de vínculos para relacionamentos mais saudáveis.",
    icon: "❤️"
  },
  {
    title: "Avaliação Psicológica",
    description: "Diagnósticos precisos para orientar os melhores caminhos de tratamento e acompanhamento.",
    icon: "📋"
  },
  {
    title: "Terapia em Grupo",
    description: "Compartilhamento de experiências em um ambiente seguro e acolhedor para crescimento coletivo.",
    icon: "👥"
  }
];

const ServicesOverview = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">Nossos Serviços</h2>
          <p className="text-lg text-mentalhealth-brown-600/80 max-w-2xl mx-auto">
            Oferecemos uma variedade de serviços especializados para cuidar da sua saúde mental e promover o seu bem-estar.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border border-mentalhealth-brown-50 hover:shadow-md transition-shadow group hover:border-mentalhealth-beige-500">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-mentalhealth-beige-50 rounded-full flex items-center justify-center mb-4 text-2xl group-hover:bg-mentalhealth-beige-500 transition-colors">
                  {service.icon}
                </div>
                <CardTitle className="text-xl text-mentalhealth-brown-600">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-mentalhealth-brown-600/80">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Button 
            asChild
            className="bg-transparent hover:bg-mentalhealth-beige-500 text-mentalhealth-brown-600 hover:text-white border border-mentalhealth-beige-500 transition-colors"
            variant="outline"
          >
            <Link to="/especialidades">Ver Todas as Especialidades</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
