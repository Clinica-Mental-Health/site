
import { Card, CardContent } from "@/components/ui/card";

const SpaceGallery = () => {
  const spaceImages = [
    {
      src: "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=600&h=400&q=80",
      alt: "Espaço de terapia"
    },
    {
      src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=600&h=400&q=80",
      alt: "Área de espera"
    },
    {
      src: "https://images.unsplash.com/photo-1527576539890-dfa815648363?auto=format&fit=crop&w=600&h=400&q=80",
      alt: "Consultório"
    },
    {
      src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&h=400&q=80",
      alt: "Sala de terapia em grupo"
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-mentalhealth-beige-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white p-2 rounded-md inline-block mb-4">
            <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600">
              Conheça Nosso Espaço
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <div className="space-y-6">
              <p className="text-lg text-mentalhealth-brown-600/80">
                Nossa clínica foi projetada para proporcionar um ambiente acolhedor e tranquilo, 
                onde você se sinta confortável e seguro durante seu processo terapêutico.
              </p>
              <p className="text-lg text-mentalhealth-brown-600/80">
                Contamos com salas individuais equipadas com isolamento acústico, garantindo 
                privacidade total durante as sessões. Nossa decoração foi pensada para criar 
                uma atmosfera de calma e bem-estar.
              </p>
              <Card className="bg-mentalhealth-orange-50 border-mentalhealth-orange-600/20">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2 text-mentalhealth-brown-600">Acessibilidade</h3>
                  <p className="text-mentalhealth-brown-600/80">
                    Nossa clínica dispõe de acessibilidade completa para pessoas com mobilidade reduzida, 
                    incluindo rampas de acesso, banheiros adaptados e estacionamento reservado.
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {spaceImages.map((image, index) => (
                <div 
                  key={index} 
                  className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover aspect-[3/2] hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpaceGallery;
