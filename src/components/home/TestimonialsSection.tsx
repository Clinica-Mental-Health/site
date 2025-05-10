
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Mariana Costa",
    testimonial: "A terapia na Mental Health transformou minha vida. O ambiente acolhedor e os profissionais qualificados fizeram toda a diferença no meu processo de autoconhecimento.",
  },
  {
    name: "Pedro Almeida",
    testimonial: "Após meses de ansiedade, encontrei na Mental Health o suporte que precisava. Os atendimentos personalizados me ajudaram a desenvolver ferramentas para lidar com os desafios diários.",
  },
  {
    name: "Juliana Mendes",
    testimonial: "A terapia de casal salvou meu relacionamento. Aprendemos a nos comunicar melhor e a valorizar o que construímos juntos. Somos muito gratos à equipe da Mental Health.",
  },
  {
    name: "Carlos Eduardo",
    testimonial: "O acompanhamento psiquiátrico na Mental Health foi fundamental para minha recuperação. Tratamento humanizado e atualizado com as melhores práticas médicas.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-mentalhealth-beige-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-mentalhealth-brown-600 mb-4">O Que Nossos Pacientes Dizem</h2>
          <p className="text-lg text-mentalhealth-brown-600/80 max-w-2xl mx-auto">
            Histórias reais de pessoas que transformaram suas vidas com nosso acompanhamento.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="border-mentalhealth-brown-50 h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex-grow">
                      <div className="flex mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            className="w-5 h-5 text-mentalhealth-beige-500"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                            ></path>
                          </svg>
                        ))}
                      </div>
                      <p className="text-mentalhealth-brown-600/80 italic mb-6">"{testimonial.testimonial}"</p>
                    </div>
                    <div className="flex items-center">
                      <div className="ml-3">
                        <p className="font-semibold text-mentalhealth-brown-600">{testimonial.name}</p>
                        <p className="text-sm text-mentalhealth-brown-600/60">Paciente</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8 space-x-4">
            <CarouselPrevious className="static transform-none bg-white border-mentalhealth-beige-500 text-mentalhealth-brown-600" />
            <CarouselNext className="static transform-none bg-white border-mentalhealth-beige-500 text-mentalhealth-brown-600" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
