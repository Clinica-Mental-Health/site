import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-mentalhealth-beige-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600">
              Sobre a Mental Health
            </h2>
            <p className="text-mentalhealth-brown-600/80 text-lg leading-relaxed">
              Na Mental Health, acreditamos que cuidar da saúde mental é mais do que oferecer um serviço — é construir um espaço onde cada pessoa se sinta ouvida, respeitada e acolhida em sua essência. Nascemos do desejo profundo de oferecer um cuidado que une afeto, ética e ciência, olhando com sensibilidade para as dores e potencialidades de cada história.
            </p>
            <p className="text-mentalhealth-brown-600/80 text-lg leading-relaxed">
              Aqui, cada detalhe foi pensado para que você se sinta seguro em ser quem é. Nossa equipe atua com escuta verdadeira, empatia e compromisso, promovendo bem-estar emocional e autonomia em todas as fases da vida. Porque, para nós, saúde mental começa quando alguém te vê de verdade.
            </p>
            <Button asChild size="lg" className="bg-[rgb(255,186,40)] hover:bg-[rgb(230,167,36)] text-white">
              <Link to="/sobre">Saiba Mais Sobre Nós</Link>
            </Button>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <img 
                src="/images/clinica12.png" 
                alt="Ambiente acolhedor da clínica Mental Health" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-mentalhealth-beige-500 rounded-lg hidden lg:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
