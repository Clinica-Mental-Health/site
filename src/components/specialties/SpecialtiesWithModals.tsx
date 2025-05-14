import { Card, CardContent } from "@/components/ui/card";
import SpecialtyModal from "./SpecialtyModal";

const SpecialtiesWithModals = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Atendimento em LIBRAS */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="/images/atendimentoLibras.png" 
                    alt="Profissional realizando atendimento em LIBRAS" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Atendimento em LIBRAS 🤟🏼</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Oferecemos atendimento psicoterapêutico especializado em Língua Brasileira de Sinais (LIBRAS), garantindo comunicação acessível e inclusiva para a comunidade surda.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Atendimento em LIBRAS 🤟🏼" 
                    imageSrc="/images/atendimentoLibras.png"
                  >
                    <p className="text-xs">
                      Reconhecemos a importância da comunicação acessível para a saúde mental. Por isso,
                      disponibilizamos profissionais qualificados para realizar atendimentos em LIBRAS,
                      a Língua Brasileira de Sinais.
                    </p>
                    <p className="text-xs">
                      Nosso compromisso é oferecer um espaço terapêutico acolhedor e culturalmente sensível,
                      onde a comunidade surda possa expressar suas vivências e receber o suporte necessário
                      em sua língua materna.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Serviços disponíveis em LIBRAS:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Psicoterapia individual</li>
                      <li>Avaliação psicológica</li>
                      <li>Orientação e aconselhamento</li>
                      {/* Adicionar outros serviços conforme disponibilidade */}
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Nosso compromisso:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Profissionais fluentes em LIBRAS</li>
                      <li>Respeito à cultura e identidade surda</li>
                      <li>Ambiente sigiloso e seguro</li>
                      <li>Comunicação clara e eficaz</li>
                    </ul>
                    <p className="mt-6 font-medium text-xs">
                      Para agendar um atendimento em LIBRAS ou obter mais informações, entre em contato conosco.
                      Estamos prontos para acolher você.
                    </p>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Clínica Médica */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Clínica Médica" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Clínica Médica</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Atendimento médico geral para avaliação da saúde, diagnóstico, tratamento de doenças
                  comuns e encaminhamento para especialistas quando necessário.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Clínica Médica" 
                    imageSrc="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      A Clínica Médica, também conhecida como Medicina Interna em alguns contextos, é a especialidade
                      que se dedica ao cuidado integral da saúde do paciente adulto. O médico clínico geral é
                      capacitado para diagnosticar e tratar uma ampla variedade de doenças.
                    </p>
                    <p className="text-xs">
                      Este profissional é muitas vezes o primeiro contato do paciente com o sistema de saúde,
                      realizando avaliações abrangentes, solicitando exames, prescrevendo tratamentos para
                      condições comuns e coordenando o cuidado com outros especialistas quando necessário.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais serviços e atendimentos:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Consultas de rotina e check-ups preventivos</li>
                      <li>Diagnóstico e tratamento de doenças agudas (infecções, viroses, etc.)</li>
                      <li>Manejo de doenças crônicas (hipertensão, diabetes, colesterol alto, etc.)</li>
                      <li>Avaliação de sintomas inespecíficos</li>
                      <li>Solicitação e interpretação de exames laboratoriais e de imagem</li>
                      <li>Orientação sobre hábitos saudáveis e prevenção de doenças</li>
                      <li>Encaminhamento para especialistas focais quando indicado</li>
                      <li>Cuidados paliativos em algumas situações</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Quando procurar um Clínico Geral:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Para avaliações de saúde periódicas</li>
                      <li>Na presença de sintomas novos ou persistentes</li>
                      <li>Para manejo de condições crônicas já diagnosticadas</li>
                      <li>Para obter orientações sobre vacinação e prevenção</li>
                      <li>Antes de iniciar atividades físicas ou dietas restritivas</li>
                    </ul>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Fonoaudiologia */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="/images/fonoaudiologia.jpg" 
                    alt="Profissional de fonoaudiologia em atendimento" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Fonoaudiologia</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Prevenção, avaliação, diagnóstico e tratamento de distúrbios da comunicação oral e escrita, voz e audição.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Fonoaudiologia" 
                    imageSrc="/images/fonoaudiologia.jpg"
                  >
                    <p className="text-xs">
                      A Fonoaudiologia é a ciência que tem como objeto de estudo a comunicação humana (oral e escrita, voz e audição) 
                      e as funções neurovegetativas (mastigação, deglutição e respiração). Atua na promoção da saúde, prevenção, 
                      avaliação e diagnóstico, orientação, terapia (habilitação e reabilitação).
                    </p>
                    <p className="text-xs">
                      Nossos fonoaudiólogos trabalham com diversas faixas etárias, desde bebês até idosos, 
                      abordando uma ampla gama de condições que afetam a comunicação e funções relacionadas.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais áreas de atuação:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Linguagem (atrasos de fala, transtornos específicos de linguagem, afasias)</li>
                      <li>Audição (avaliação audiológica, adaptação de aparelhos auditivos)</li>
                      <li>Voz (disfonias, aperfeiçoamento vocal)</li>
                      <li>Motricidade Orofacial (respiração oral, deglutição atípica)</li>
                      <li>Disfagia (dificuldade de engolir)</li>
                      <li>Fala (distúrbios articulatórios, gagueira, apraxia)</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Quando procurar um fonoaudiólogo:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Dificuldades na fala ou linguagem em crianças</li>
                      <li>Problemas de voz (rouquidão frequente, cansaço ao falar)</li>
                      <li>Dificuldades de audição ou zumbido</li>
                      <li>Problemas para engolir alimentos ou líquidos</li>
                      <li>Recuperação da fala após AVC ou TCE</li>
                      <li>Dificuldades de leitura e escrita relacionadas à linguagem</li>
                    </ul>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Neuropsicologia */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Neuropsicologia" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Neuropsicologia</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Avaliação e reabilitação das funções cognitivas e comportamentais relacionadas 
                  ao funcionamento cerebral, utilizando testes especializados.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Neuropsicologia" 
                    imageSrc="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      A Neuropsicologia é uma área especializada que estuda a relação entre o cérebro e o comportamento, 
                      focando na avaliação das funções cognitivas como memória, atenção, linguagem, funções executivas, 
                      entre outras, e sua relação com aspectos neurobiológicos.
                    </p>
                    <p className="text-xs">
                      Nossos neuropsicólogos são profissionais altamente qualificados que realizam avaliações detalhadas 
                      e desenvolvem programas de reabilitação cognitiva personalizados para cada paciente.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais serviços:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Avaliação neuropsicológica completa</li>
                      <li>Diagnóstico de transtornos neurocognitivos</li>
                      <li>Avaliação de déficits cognitivos em transtornos do neurodesenvolvimento</li>
                      <li>Avaliação para TDAH (Transtorno do Déficit de Atenção e Hiperatividade)</li>
                      <li>Avaliação para dificuldades de aprendizagem</li>
                      <li>Reabilitação neuropsicológica</li>
                      <li>Treinamento cognitivo</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Indicações para avaliação neuropsicológica:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Suspeita de transtornos cognitivos</li>
                      <li>Dificuldades de aprendizagem</li>
                      <li>Pós-AVC ou trauma cranioencefálico</li>
                      <li>Investigação de demências</li>
                      <li>Suspeita de TDAH</li>
                      <li>Dificuldades de memória, atenção ou outras funções cognitivas</li>
                      <li>Acompanhamento de condições neurológicas</li>
                    </ul>
                    <p className="mt-6 font-medium text-xs">
                      O processo de avaliação neuropsicológica geralmente envolve várias sessões e inclui entrevistas iniciais, 
                      aplicação de testes padronizados, elaboração de relatório detalhado e devolutiva com orientações. 
                      A reabilitação neuropsicológica é planejada individualmente após a avaliação.
                    </p>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Nutricionista */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Nutricionista" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Nutricionista</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Orientação alimentar e nutricional para promoção da saúde, prevenção e tratamento de doenças, e bem-estar geral.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Nutricionista" 
                    imageSrc="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      O Nutricionista é o profissional de saúde capacitado para atuar na prevenção, promoção e recuperação da saúde humana, 
                      planejando, executando e avaliando ações baseadas nos conhecimentos da ciência da nutrição e alimentação.
                    </p>
                    <p className="text-xs">
                      Nossos nutricionistas oferecem atendimento individualizado e personalizado, considerando as necessidades, 
                      objetivos e estilo de vida de cada paciente, visando uma relação mais saudável e equilibrada com a comida.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais áreas de atuação:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Nutrição Clínica (tratamento de doenças como diabetes, hipertensão, obesidade)</li>
                      <li>Reeducação Alimentar e Emagrecimento Saudável</li>
                      <li>Nutrição Esportiva (melhora do desempenho e composição corporal)</li>
                      <li>Nutrição Materno-Infantil (gestantes, lactantes, crianças e adolescentes)</li>
                      <li>Nutrição Comportamental (mudança de hábitos e relação com a comida)</li>
                      <li>Alergias e Intolerâncias Alimentares</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Benefícios do acompanhamento nutricional:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Melhora da qualidade de vida e bem-estar</li>
                      <li>Prevenção de doenças crônicas</li>
                      <li>Alcance e manutenção de um peso saudável</li>
                      <li>Aumento da disposição e energia</li>
                      <li>Melhora do funcionamento intestinal</li>
                      <li>Aprendizado sobre escolhas alimentares conscientes</li>
                    </ul>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Orientação Parental */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Orientação Parental" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Orientação Parental</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Apoio e direcionamento para pais e cuidadores no desenvolvimento e educação dos filhos,
                  abordando desafios e promovendo um ambiente familiar saudável.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Orientação Parental" 
                    imageSrc="https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      A Orientação Parental é um processo que visa auxiliar pais, mães e cuidadores a compreenderem
                      melhor os desafios do desenvolvimento infantil e adolescente, oferecendo ferramentas e estratégias
                      para lidar com questões comportamentais, emocionais e educacionais.
                    </p>
                    <p className="text-xs">
                      Nosso objetivo é fortalecer as competências parentais, promover um ambiente familiar mais harmônico
                      e auxiliar na construção de um vínculo seguro e positivo com os filhos.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais temas abordados:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Birras e comportamentos desafiadores</li>
                      <li>Estabelecimento de limites e rotinas</li>
                      <li>Comunicação eficaz com os filhos</li>
                      <li>Desfralde e questões do sono</li>
                      <li>Impacto de telas e tecnologia</li>
                      <li>Dificuldades escolares e de aprendizagem</li>
                      <li>Ansiedade infantil e medos</li>
                      <li>Manejo de conflitos entre irmãos</li>
                      <li>Transições familiares (chegada de um novo irmão, separação dos pais, etc.)</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Benefícios:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Pais mais confiantes e preparados</li>
                      <li>Melhora na dinâmica familiar e comunicação</li>
                      <li>Redução de estresse parental</li>
                      <li>Desenvolvimento de estratégias eficazes para lidar com desafios</li>
                      <li>Promoção do desenvolvimento saudável dos filhos</li>
                    </ul>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Psicologia Clínica */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Psicologia Clínica" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Psicologia Clínica</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Atendimento psicológico para questões emocionais, comportamentais e relacionais, 
                  utilizando abordagens terapêuticas baseadas em evidências.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Psicologia Clínica" 
                    imageSrc="https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      A Psicologia Clínica é a área que se dedica ao diagnóstico e tratamento de transtornos mentais, 
                      dificuldades emocionais e problemas comportamentais, visando promover o bem-estar psicológico 
                      e a qualidade de vida dos indivíduos.
                    </p>
                    <p className="text-xs">
                      Em nossa clínica, oferecemos atendimento psicológico clínico com profissionais experientes 
                      e especializados em diversas abordagens terapêuticas, incluindo Terapia Cognitivo-Comportamental (TCC), 
                      Psicanálise, Terapia Sistêmica, entre outras.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais atendimentos:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Tratamento de ansiedade e transtornos relacionados</li>
                      <li>Tratamento de depressão e outros transtornos de humor</li>
                      <li>Terapia para questões de autoestima e autoconhecimento</li>
                      <li>Atendimento para dificuldades de relacionamento</li>
                      <li>Manejo de estresse e desenvolvimento de habilidades de enfrentamento</li>
                      <li>Tratamento de traumas e transtorno de estresse pós-traumático</li>
                      <li>Orientação para desenvolvimento pessoal</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Benefícios:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Melhor compreensão de padrões de pensamento e comportamento</li>
                      <li>Desenvolvimento de estratégias eficazes para lidar com desafios emocionais</li>
                      <li>Redução de sintomas de ansiedade e depressão</li>
                      <li>Melhoria na qualidade dos relacionamentos interpessoais</li>
                      <li>Aumento da autoconsciência e autoconhecimento</li>
                      <li>Desenvolvimento de habilidades para regular emoções</li>
                    </ul>
                    <p className="mt-6 font-medium text-xs">
                      As sessões de psicoterapia têm duração aproximada de 50 minutos e a frequência é definida 
                      de acordo com as necessidades individuais, geralmente sendo semanal no início do tratamento.
                    </p>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Psicologia do Adolescente */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Psicologia do Adolescente" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Psicologia do Adolescente</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Atendimento voltado para as questões específicas da adolescência, como formação de identidade, 
                  relações sociais e desafios emocionais dessa fase.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Psicologia do Adolescente" 
                    imageSrc="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      A Psicologia do Adolescente é uma área especializada que aborda as questões específicas desta fase do 
                      desenvolvimento, caracterizada por intensas transformações físicas, emocionais, cognitivas e sociais.
                    </p>
                    <p className="text-xs">
                      Nossos psicólogos especializados em adolescência compreendem as particularidades deste período e 
                      oferecem um espaço seguro e confidencial para que o adolescente possa expressar suas questões 
                      e trabalhar seu desenvolvimento emocional.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais questões abordadas:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Questões de identidade e autoconhecimento</li>
                      <li>Dificuldades nas relações familiares</li>
                      <li>Problemas de relacionamento com pares</li>
                      <li>Ansiedade social e outras formas de ansiedade</li>
                      <li>Sintomas depressivos</li>
                      <li>Comportamentos de risco</li>
                      <li>Dificuldades escolares e acadêmicas</li>
                      <li>Questões relacionadas à sexualidade</li>
                      <li>Uso de substâncias</li>
                      <li>Transtornos alimentares</li>
                      <li>Autolesão</li>
                      <li>Bullying e cyberbullying</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Nossa abordagem:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Estabelecimento de vínculo terapêutico baseado no respeito e na confidencialidade</li>
                      <li>Atendimento individual adequado às características do adolescente</li>
                      <li>Orientação aos pais/responsáveis, respeitando a privacidade do adolescente</li>
                      <li>Utilização de diversas técnicas terapêuticas adaptadas a esta faixa etária</li>
                      <li>Abordagem integrativa, considerando aspectos biológicos, psicológicos e sociais</li>
                    </ul>
                    <p className="mt-6 font-medium text-xs">
                      As sessões de psicoterapia para adolescentes têm duração de aproximadamente 50 minutos. 
                      A frequência geralmente é semanal, podendo ser ajustada conforme a necessidade. 
                      Periodicamente são realizadas sessões com os pais ou responsáveis para orientações, 
                      sempre respeitando os limites de confidencialidade acordados com o adolescente.
                    </p>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Psicologia Infantil */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Psicologia Infantil" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Psicologia Infantil</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Atendimento especializado para crianças, utilizando técnicas apropriadas como 
                  ludoterapia para abordar questões emocionais e comportamentais.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Psicologia Infantil" 
                    imageSrc="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      A Psicologia Infantil é uma área especializada que se dedica à avaliação e tratamento de questões 
                      emocionais, comportamentais e de desenvolvimento em crianças. Utiliza abordagens específicas para 
                      esta faixa etária, como a ludoterapia (terapia através do brincar).
                    </p>
                    <p className="text-xs">
                      Nossos psicólogos infantis são especializados em compreender o universo da criança e utilizar 
                      recursos terapêuticos apropriados, criando um ambiente seguro e acolhedor para o processo terapêutico.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais atendimentos:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Dificuldades de adaptação escolar</li>
                      <li>Transtornos de ansiedade na infância</li>
                      <li>Problemas comportamentais</li>
                      <li>Transtornos do neurodesenvolvimento</li>
                      <li>Medos e fobias específicas</li>
                      <li>Dificuldades após eventos traumáticos</li>
                      <li>Problemas de socialização</li>
                      <li>Manejo de situações de luto</li>
                      <li>Acompanhamento em processos de separação dos pais</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Nossa abordagem:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Avaliação inicial com os pais/responsáveis para compreender o contexto</li>
                      <li>Utilização de técnicas lúdicas adequadas à idade da criança</li>
                      <li>Sessões individuais com a criança</li>
                      <li>Orientação parental regular</li>
                      <li>Comunicação com a escola quando necessário (mediante autorização)</li>
                      <li>Trabalho em equipe multidisciplinar quando indicado</li>
                    </ul>
                    <p className="mt-6 font-medium text-xs">
                      As sessões de psicoterapia infantil têm duração aproximada de 45 a 50 minutos e são realizadas 
                      em salas especialmente preparadas com recursos lúdicos. Periodicamente, são realizadas 
                      sessões de orientação com os pais ou responsáveis para acompanhamento do processo terapêutico.
                    </p>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Psicopedagogia */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="/images/psicopedagogia.jpg" 
                    alt="Atendimento de psicopedagogia com material lúdico" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Psicopedagogia</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Atuação especializada nos processos de aprendizagem e suas dificuldades, 
                  buscando identificar, prevenir e intervir em problemas de aprendizagem.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Psicopedagogia" 
                    imageSrc="/images/psicopedagogia.jpg"
                  >
                    <p className="text-xs">
                      A Psicopedagogia é uma área de conhecimento e atuação que estuda os processos de aprendizagem humana
                      e suas dificuldades. O psicopedagogo investiga as causas dos problemas de aprendizagem, considerando
                      aspectos cognitivos, emocionais, sociais e pedagógicos.
                    </p>
                    <p className="text-xs">
                      O trabalho psicopedagógico pode ser realizado em âmbito clínico ou institucional (escolas),
                      com o objetivo de promover a aprendizagem, prevenir dificuldades e intervir nos transtornos
                      de aprendizagem.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais focos de atuação:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Diagnóstico e intervenção em dificuldades de leitura e escrita (dislexia, disortografia)</li>
                      <li>Dificuldades de raciocínio lógico-matemático (discalculia)</li>
                      <li>Transtorno do Déficit de Atenção e Hiperatividade (TDAH) e seus impactos na aprendizagem</li>
                      <li>Transtornos do Espectro Autista (TEA) e estratégias de ensino</li>
                      <li>Desenvolvimento de habilidades de estudo e organização</li>
                      <li>Orientação a pais e professores sobre estratégias de ensino-aprendizagem</li>
                      <li>Adaptação de materiais e métodos pedagógicos</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Como a Psicopedagogia pode ajudar:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Identificação precisa das causas das dificuldades de aprendizagem</li>
                      <li>Desenvolvimento de um plano de intervenção personalizado</li>
                      <li>Estímulo ao desenvolvimento de habilidades cognitivas e metacognitivas</li>
                      <li>Melhora da autoestima e motivação para aprender</li>
                      <li>Superacão de bloqueios e dificuldades no processo de aprendizagem</li>
                    </ul>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Psiquiatria */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="/images/Psiquiatria.jpg" 
                    alt="Médica psiquiatra em consulta" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Psiquiatria</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Avaliação, diagnóstico e tratamento médico de transtornos mentais por meio de 
                  intervenções medicamentosas e outras abordagens terapêuticas.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Psiquiatria" 
                    imageSrc="/images/Psiquiatria.jpg"
                  >
                    <p className="text-xs">
                      A Psiquiatria é a especialidade médica dedicada ao diagnóstico, prevenção e tratamento de transtornos mentais, 
                      emocionais e comportamentais. O médico psiquiatra está capacitado para prescrever medicamentos e realizar 
                      intervenções terapêuticas para tratar diversos quadros psiquiátricos.
                    </p>
                    <p className="text-xs">
                      Na Mental Health, contamos com psiquiatras experientes que trabalham de forma integrada com outros profissionais 
                      de saúde mental para oferecer um tratamento abrangente e personalizado.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais atendimentos:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Diagnóstico e tratamento de transtornos de ansiedade</li>
                      <li>Tratamento de depressão e transtornos de humor</li>
                      <li>Manejo de transtornos psicóticos</li>
                      <li>Tratamento de transtornos de déficit de atenção e hiperatividade (TDAH)</li>
                      <li>Abordagem de transtornos alimentares</li>
                      <li>Tratamento para dependência química e outros transtornos por uso de substâncias</li>
                      <li>Manejo de transtornos do sono</li>
                      <li>Psiquiatria geriátrica</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">O processo de atendimento inclui:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Avaliação médica completa</li>
                      <li>Diagnóstico preciso baseado em critérios clínicos</li>
                      <li>Elaboração de plano terapêutico individualizado</li>
                      <li>Prescrição de medicamentos quando necessário</li>
                      <li>Monitoramento contínuo da evolução e ajustes no tratamento</li>
                      <li>Trabalho integrado com psicólogos e outros profissionais quando indicado</li>
                    </ul>
                    <p className="mt-6 font-medium text-xs">
                      As consultas iniciais têm duração de aproximadamente 60 minutos, e as consultas de retorno 
                      variam entre 20 e 30 minutos. A frequência das consultas é determinada de acordo com as 
                      necessidades individuais e o estágio do tratamento.
                    </p>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Terapia de Casal e Família */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Terapia de Casal e Família" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Terapia de Casal e Família</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Abordagem terapêutica voltada para relações interpessoais, resolução de conflitos 
                  e melhoria da comunicação entre casais e familiares.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Terapia de Casal e Família" 
                    imageSrc="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&h=400&q=80"
                  >
                    <p className="text-xs">
                      A Terapia de Casal e Família é uma modalidade especializada de psicoterapia que aborda os padrões de 
                      relacionamento e dinâmicas interpessoais entre membros de uma família ou casal. O foco está na compreensão 
                      e modificação de padrões disfuncionais de interação.
                    </p>
                    <p className="text-xs">
                      Nossos terapeutas de casal e família utilizam abordagens baseadas em evidências, como a Terapia Sistêmica, 
                      para ajudar a resolver conflitos, melhorar a comunicação e fortalecer os laços familiares.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais indicações:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Conflitos conjugais recorrentes</li>
                      <li>Dificuldades de comunicação entre os membros da família</li>
                      <li>Problemas relacionados à infidelidade</li>
                      <li>Processos de separação e divórcio</li>
                      <li>Dificuldades na criação dos filhos</li>
                      <li>Conflitos entre pais e filhos adolescentes</li>
                      <li>Famílias reconstituídas (com padrastos, madrastas, etc.)</li>
                      <li>Transições de ciclo de vida familiar (nascimento de filhos, saída dos filhos de casa, etc.)</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Benefícios da terapia:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Melhoria na qualidade da comunicação entre os membros</li>
                      <li>Desenvolvimento de habilidades de resolução de conflitos</li>
                      <li>Aumento da compreensão mútua e empatia</li>
                      <li>Fortalecimento dos vínculos afetivos</li>
                      <li>Restauração da confiança em relacionamentos abalados</li>
                      <li>Estabelecimento de limites saudáveis</li>
                      <li>Elaboração de estratégias para lidar com desafios familiares específicos</li>
                    </ul>
                    <p className="mt-6 font-medium text-xs">
                      As sessões de terapia de casal e família têm duração aproximada de 60 a 90 minutos, 
                      dependendo do número de participantes. A frequência é geralmente semanal ou quinzenal, 
                      e o formato pode incluir sessões com todos os membros da família ou em arranjos específicos, 
                      conforme a necessidade terapêutica.
                    </p>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>

            {/* Terapia Ocupacional */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="/images/TerapiaOcupacional.jpg" 
                    alt="Terapeuta ocupacional em atividade com paciente" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Terapia Ocupacional</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Intervenção focada na promoção da saúde e bem-estar através da ocupação, 
                  habilitando pessoas a participar das atividades da vida diária.
                </p>
                <div className="mt-auto flex justify-center">
                  <SpecialtyModal 
                    title="Terapia Ocupacional" 
                    imageSrc="/images/TerapiaOcupacional.jpg"
                  >
                    <p className="text-xs">
                      A Terapia Ocupacional (TO) é uma profissão da área da saúde que promove a prevenção, tratamento e reabilitação 
                      de indivíduos com alterações cognitivas, afetivas, perceptivas e psicomotoras, decorrentes ou não de distúrbios 
                      genéticos, traumáticos ou de doenças adquiridas.
                    </p>
                    <p className="text-xs">
                      O terapeuta ocupacional utiliza atividades humanas (ocupações) como recurso terapêutico para desenvolver, 
                      restaurar ou ampliar as capacidades funcionais dos indivíduos, buscando sua autonomia e independência 
                      nas atividades de vida diária (AVDs), trabalho, lazer e participação social.
                    </p>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Áreas de atuação e intervenção:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Desenvolvimento infantil (atrasos, TEA, TDAH)</li>
                      <li>Saúde mental (transtornos psiquiátricos, dificuldades emocionais)</li>
                      <li>Reabilitação física (neurológica, ortopédica)</li>
                      <li>Gerontologia (envelhecimento ativo, demências)</li>
                      <li>Contextos sociais (inclusão, adaptação)</li>
                      <li>Educação (dificuldades de aprendizagem, inclusão escolar)</li>
                    </ul>
                    <h4 className="text-xs font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Benefícios da Terapia Ocupacional:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li>Melhora da coordenação motora e habilidades manuais</li>
                      <li>Desenvolvimento da autonomia e independência nas AVDs</li>
                      <li>Estimulação cognitiva (memória, atenção, raciocínio)</li>
                      <li>Melhora da interação social e comunicação</li>
                      <li>Adaptação de ambientes e tecnologias assistivas</li>
                      <li>Promoção da qualidade de vida e participação social</li>
                    </ul>
                  </SpecialtyModal>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesWithModals;
