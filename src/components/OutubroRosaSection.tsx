import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  '/images/outubro1.jpg',
  '/images/outubro2.jpg',
  '/images/outubro3.jpg',
  '/images/outubro4.jpg'
];

export const OutubroRosaSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full py-16 bg-gradient-to-b from-pink-50 to-pink-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4">
            Outubro Rosa & Dia das Crianças
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-6">
            Em outubro, celebramos a conscientização sobre o câncer de mama com Outubro Rosa e também comemoramos o Dia das Crianças! 
            Duas datas importantes que nos lembram da importância da prevenção e do cuidado com nossa saúde e com as crianças.
          </p>
          <p className="text-md text-pink-700 font-medium">
            🎀 Prevenção é cuidado | 🧒 Crianças felizes, famílias felizes
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="relative overflow-hidden rounded-lg shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <img
                    src={image}
                    alt={`Outubro Rosa ${index + 1}`}
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Navigation buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              aria-label="Imagem anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              aria-label="Próxima imagem"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex 
                      ? 'bg-pink-500 scale-125' 
                      : 'bg-white/60 hover:bg-white/80'
                  }`}
                  aria-label={`Ir para imagem ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="http://heylink.me/clinicamentalhealth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Saiba Mais - Outubro Rosa
            </a>
            <a
              href="/especialidades"
              className="inline-block bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Conheça Nossas Especialidades Infantis
            </a>
          </div>
          <p className="text-gray-600 text-sm">
            🎀 Outubro Rosa: Conscientização sobre o câncer de mama | 🧒 Dia das Crianças: Celebrando nossas crianças especiais
          </p>
        </div>
      </div>
    </section>
  );
};