import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative bg-mentalhealth-beige-50 text-mentalhealth-brown-600 min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/fundoMentalHealth.png')" }} 
      />
      
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="max-w-xl mx-auto md:mx-0 md:max-w-lg text-center md:text-left">
          <h1 
            className={`mb-4 text-4xl md:text-5xl lg:text-6xl font-semibold text-mentalhealth-brown-600 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-8'}`}
          >
            Bem-vindo à <span className="text-mentalhealth-orange-600">Mental Health</span>
          </h1>
          
          <p 
            className={`mb-8 text-lg md:text-xl text-mentalhealth-brown-600/90 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-8'}`}
          >
            Cuidando da sua saúde mental com profissionalismo, 
            empatia e tratamentos personalizados para o seu bem-estar.
          </p>
          
          <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
            <Link to="/contato">
              <Button 
                size="lg" 
                className="bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white transition-colors font-medium px-6 py-3 text-base rounded-lg"
              >
                Marcar Consulta
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
