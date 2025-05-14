import { Helmet } from "react-helmet";
import AboutSections from "@/components/about/AboutSections";
import ContactCTA from "@/components/home/ContactCTA";
import TeamPreview from "@/components/home/TeamPreview";
import Layout from "@/components/layout/Layout";

const AboutPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Sobre Nós - Mental Health</title>
        <meta name="description" content="Conheça a história, missão, visão e valores da Clínica Mental Health. Nosso compromisso com o seu bem-estar psicológico." />
      </Helmet>
      <div className="bg-white">
        <div className="container mx-auto px-4 py-12 md:py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-mentalhealth-darkgreen-700 mb-6">
            Sobre a Mental Health
          </h1>
          <p className="text-lg md:text-xl text-mentalhealth-brown-600 max-w-2xl mx-auto">
            Conheça nossa história, missão e os valores que nos guiam na busca por uma sociedade com mais saúde mental e bem-estar psicológico.
          </p>
        </div>
      </div>
      <AboutSections />
      <TeamPreview />
      <ContactCTA />
    </Layout>
  );
};

export default AboutPage;
