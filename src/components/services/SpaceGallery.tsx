import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const SpaceGallery = () => {
  const clinicImages = [
    { src: "/images/clinica8.jpg", alt: "Consultório da Clínica Mental Health 8" },
    { src: "/images/clinica7.jpg", alt: "Consultório da Clínica Mental Health 7" },
    { src: "/images/clinica5.jpg", alt: "Consultório da Clínica Mental Health 5" },
    { src: "/images/clinica6.jpg", alt: "Consultório da Clínica Mental Health 6" },
    { src: "/images/clinica2.jpg", alt: "Consultório da Clínica Mental Health 2" },
    { src: "/images/clinica1.jpg", alt: "Consultório da Clínica Mental Health 1" },
    { src: "/images/clinica10.jpg", alt: "Área de espera da Clínica Mental Health 10" },
    { src: "/images/clinica11.jpg", alt: "Detalhe da decoração da Clínica Mental Health 11" },
  ];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-24 bg-mentalhealth-beige-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-mentalhealth-brown-600">
            Conheça Nosso Espaço
          </h2>
        </div>
        
        <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {clinicImages.map((image, index) => (
              <DialogTrigger key={index} asChild onClick={() => setSelectedImage(image.src)}>
                <div 
                  className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer group"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </DialogTrigger>
            ))}
          </div>
          {selectedImage && (
            <DialogContent className="max-w-3xl p-2 sm:p-4">
              <img src={selectedImage} alt="Imagem ampliada da clínica" className="rounded-md w-full object-contain max-h-[80vh]" />
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  );
};

export default SpaceGallery;
