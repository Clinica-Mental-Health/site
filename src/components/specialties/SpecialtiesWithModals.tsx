
import { Card, CardContent } from "@/components/ui/card";
import SpecialtyModal from "./SpecialtyModal";

const SpecialtiesWithModals = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Psicologia Clínica */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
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
                <SpecialtyModal 
                  title="Psicologia Clínica" 
                  imageSrc="https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&w=800&h=400&q=80"
                >
                  <p>
                    A Psicologia Clínica é a área que se dedica ao diagnóstico e tratamento de transtornos mentais, 
                    dificuldades emocionais e problemas comportamentais, visando promover o bem-estar psicológico 
                    e a qualidade de vida dos indivíduos.
                  </p>
                  <p>
                    Em nossa clínica, oferecemos atendimento psicológico clínico com profissionais experientes 
                    e especializados em diversas abordagens terapêuticas, incluindo Terapia Cognitivo-Comportamental (TCC), 
                    Psicanálise, Terapia Sistêmica, entre outras.
                  </p>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais atendimentos:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Tratamento de ansiedade e transtornos relacionados</li>
                    <li>Tratamento de depressão e outros transtornos de humor</li>
                    <li>Terapia para questões de autoestima e autoconhecimento</li>
                    <li>Atendimento para dificuldades de relacionamento</li>
                    <li>Manejo de estresse e desenvolvimento de habilidades de enfrentamento</li>
                    <li>Tratamento de traumas e transtorno de estresse pós-traumático</li>
                    <li>Orientação para desenvolvimento pessoal</li>
                  </ul>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Benefícios:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Melhor compreensão de padrões de pensamento e comportamento</li>
                    <li>Desenvolvimento de estratégias eficazes para lidar com desafios emocionais</li>
                    <li>Redução de sintomas de ansiedade e depressão</li>
                    <li>Melhoria na qualidade dos relacionamentos interpessoais</li>
                    <li>Aumento da autoconsciência e autoconhecimento</li>
                    <li>Desenvolvimento de habilidades para regular emoções</li>
                  </ul>
                  <p className="mt-6 font-medium">
                    As sessões de psicoterapia têm duração aproximada de 50 minutos e a frequência é definida 
                    de acordo com as necessidades individuais, geralmente sendo semanal no início do tratamento.
                  </p>
                </SpecialtyModal>
              </CardContent>
            </Card>

            {/* Psiquiatria */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1631815588090-d1bcbe9a3491?auto=format&fit=crop&w=400&h=240&q=80" 
                    alt="Psiquiatria" 
                    className="w-full h-48 object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-mentalhealth-brown-600 mb-3">Psiquiatria</h3>
                <p className="text-mentalhealth-brown-600/80 mb-6">
                  Avaliação, diagnóstico e tratamento médico de transtornos mentais por meio de 
                  intervenções medicamentosas e outras abordagens terapêuticas.
                </p>
                <SpecialtyModal 
                  title="Psiquiatria" 
                  imageSrc="https://images.unsplash.com/photo-1631815588090-d1bcbe9a3491?auto=format&fit=crop&w=800&h=400&q=80"
                >
                  <p>
                    A Psiquiatria é a especialidade médica dedicada ao diagnóstico, prevenção e tratamento de transtornos mentais, 
                    emocionais e comportamentais. O médico psiquiatra está capacitado para prescrever medicamentos e realizar 
                    intervenções terapêuticas para tratar diversos quadros psiquiátricos.
                  </p>
                  <p>
                    Na Mental Health, contamos com psiquiatras experientes que trabalham de forma integrada com outros profissionais 
                    de saúde mental para oferecer um tratamento abrangente e personalizado.
                  </p>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais atendimentos:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Diagnóstico e tratamento de transtornos de ansiedade</li>
                    <li>Tratamento de depressão e transtornos de humor</li>
                    <li>Manejo de transtornos psicóticos</li>
                    <li>Tratamento de transtornos de déficit de atenção e hiperatividade (TDAH)</li>
                    <li>Abordagem de transtornos alimentares</li>
                    <li>Tratamento para dependência química e outros transtornos por uso de substâncias</li>
                    <li>Manejo de transtornos do sono</li>
                    <li>Psiquiatria geriátrica</li>
                  </ul>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">O processo de atendimento inclui:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Avaliação médica completa</li>
                    <li>Diagnóstico preciso baseado em critérios clínicos</li>
                    <li>Elaboração de plano terapêutico individualizado</li>
                    <li>Prescrição de medicamentos quando necessário</li>
                    <li>Monitoramento contínuo da evolução e ajustes no tratamento</li>
                    <li>Trabalho integrado com psicólogos e outros profissionais quando indicado</li>
                  </ul>
                  <p className="mt-6 font-medium">
                    As consultas iniciais têm duração de aproximadamente 60 minutos, e as consultas de retorno 
                    variam entre 20 e 30 minutos. A frequência das consultas é determinada de acordo com as 
                    necessidades individuais e o estágio do tratamento.
                  </p>
                </SpecialtyModal>
              </CardContent>
            </Card>

            {/* Neuropsicologia */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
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
                <SpecialtyModal 
                  title="Neuropsicologia" 
                  imageSrc="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&h=400&q=80"
                >
                  <p>
                    A Neuropsicologia é uma área especializada que estuda a relação entre o cérebro e o comportamento, 
                    focando na avaliação das funções cognitivas como memória, atenção, linguagem, funções executivas, 
                    entre outras, e sua relação com aspectos neurobiológicos.
                  </p>
                  <p>
                    Nossos neuropsicólogos são profissionais altamente qualificados que realizam avaliações detalhadas 
                    e desenvolvem programas de reabilitação cognitiva personalizados para cada paciente.
                  </p>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais serviços:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Avaliação neuropsicológica completa</li>
                    <li>Diagnóstico de transtornos neurocognitivos</li>
                    <li>Avaliação de déficits cognitivos em transtornos do neurodesenvolvimento</li>
                    <li>Avaliação para TDAH (Transtorno do Déficit de Atenção e Hiperatividade)</li>
                    <li>Avaliação para dificuldades de aprendizagem</li>
                    <li>Reabilitação neuropsicológica</li>
                    <li>Treinamento cognitivo</li>
                  </ul>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Indicações para avaliação neuropsicológica:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Suspeita de transtornos cognitivos</li>
                    <li>Dificuldades de aprendizagem</li>
                    <li>Pós-AVC ou trauma cranioencefálico</li>
                    <li>Investigação de demências</li>
                    <li>Suspeita de TDAH</li>
                    <li>Dificuldades de memória, atenção ou outras funções cognitivas</li>
                    <li>Acompanhamento de condições neurológicas</li>
                  </ul>
                  <p className="mt-6 font-medium">
                    O processo de avaliação neuropsicológica geralmente envolve várias sessões e inclui entrevistas iniciais, 
                    aplicação de testes padronizados, elaboração de relatório detalhado e devolutiva com orientações. 
                    A reabilitação neuropsicológica é planejada individualmente após a avaliação.
                  </p>
                </SpecialtyModal>
              </CardContent>
            </Card>

            {/* Terapia de Casal e Família */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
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
                <SpecialtyModal 
                  title="Terapia de Casal e Família" 
                  imageSrc="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&h=400&q=80"
                >
                  <p>
                    A Terapia de Casal e Família é uma modalidade especializada de psicoterapia que aborda os padrões de 
                    relacionamento e dinâmicas interpessoais entre membros de uma família ou casal. O foco está na compreensão 
                    e modificação de padrões disfuncionais de interação.
                  </p>
                  <p>
                    Nossos terapeutas de casal e família utilizam abordagens baseadas em evidências, como a Terapia Sistêmica, 
                    para ajudar a resolver conflitos, melhorar a comunicação e fortalecer os laços familiares.
                  </p>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais indicações:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Conflitos conjugais recorrentes</li>
                    <li>Dificuldades de comunicação entre os membros da família</li>
                    <li>Problemas relacionados à infidelidade</li>
                    <li>Processos de separação e divórcio</li>
                    <li>Dificuldades na criação dos filhos</li>
                    <li>Conflitos entre pais e filhos adolescentes</li>
                    <li>Famílias reconstituídas (com padrastos, madrastas, etc.)</li>
                    <li>Transições de ciclo de vida familiar (nascimento de filhos, saída dos filhos de casa, etc.)</li>
                  </ul>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Benefícios da terapia:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Melhoria na qualidade da comunicação entre os membros</li>
                    <li>Desenvolvimento de habilidades de resolução de conflitos</li>
                    <li>Aumento da compreensão mútua e empatia</li>
                    <li>Fortalecimento dos vínculos afetivos</li>
                    <li>Restauração da confiança em relacionamentos abalados</li>
                    <li>Estabelecimento de limites saudáveis</li>
                    <li>Elaboração de estratégias para lidar com desafios familiares específicos</li>
                  </ul>
                  <p className="mt-6 font-medium">
                    As sessões de terapia de casal e família têm duração aproximada de 60 a 90 minutos, 
                    dependendo do número de participantes. A frequência é geralmente semanal ou quinzenal, 
                    e o formato pode incluir sessões com todos os membros da família ou em arranjos específicos, 
                    conforme a necessidade terapêutica.
                  </p>
                </SpecialtyModal>
              </CardContent>
            </Card>

            {/* Psicologia Infantil */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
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
                <SpecialtyModal 
                  title="Psicologia Infantil" 
                  imageSrc="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&h=400&q=80"
                >
                  <p>
                    A Psicologia Infantil é uma área especializada que se dedica à avaliação e tratamento de questões 
                    emocionais, comportamentais e de desenvolvimento em crianças. Utiliza abordagens específicas para 
                    esta faixa etária, como a ludoterapia (terapia através do brincar).
                  </p>
                  <p>
                    Nossos psicólogos infantis são especializados em compreender o universo da criança e utilizar 
                    recursos terapêuticos apropriados, criando um ambiente seguro e acolhedor para o processo terapêutico.
                  </p>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais atendimentos:</h4>
                  <ul className="list-disc pl-5 space-y-2">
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
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Nossa abordagem:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Avaliação inicial com os pais/responsáveis para compreender o contexto</li>
                    <li>Utilização de técnicas lúdicas adequadas à idade da criança</li>
                    <li>Sessões individuais com a criança</li>
                    <li>Orientação parental regular</li>
                    <li>Comunicação com a escola quando necessário (mediante autorização)</li>
                    <li>Trabalho em equipe multidisciplinar quando indicado</li>
                  </ul>
                  <p className="mt-6 font-medium">
                    As sessões de psicoterapia infantil têm duração aproximada de 45 a 50 minutos e são realizadas 
                    em salas especialmente preparadas com recursos lúdicos. Periodicamente, são realizadas 
                    sessões de orientação com os pais ou responsáveis para acompanhamento do processo terapêutico.
                  </p>
                </SpecialtyModal>
              </CardContent>
            </Card>

            {/* Psicologia do Adolescente */}
            <Card className="bg-white border-mentalhealth-brown-50 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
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
                <SpecialtyModal 
                  title="Psicologia do Adolescente" 
                  imageSrc="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&h=400&q=80"
                >
                  <p>
                    A Psicologia do Adolescente é uma área especializada que aborda as questões específicas desta fase do 
                    desenvolvimento, caracterizada por intensas transformações físicas, emocionais, cognitivas e sociais.
                  </p>
                  <p>
                    Nossos psicólogos especializados em adolescência compreendem as particularidades deste período e 
                    oferecem um espaço seguro e confidencial para que o adolescente possa expressar suas questões 
                    e trabalhar seu desenvolvimento emocional.
                  </p>
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Principais questões abordadas:</h4>
                  <ul className="list-disc pl-5 space-y-2">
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
                  <h4 className="text-lg font-semibold text-mentalhealth-brown-600 mt-6 mb-3">Nossa abordagem:</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Estabelecimento de vínculo terapêutico baseado no respeito e na confidencialidade</li>
                    <li>Atendimento individual adequado às características do adolescente</li>
                    <li>Orientação aos pais/responsáveis, respeitando a privacidade do adolescente</li>
                    <li>Utilização de diversas técnicas terapêuticas adaptadas a esta faixa etária</li>
                    <li>Abordagem integrativa, considerando aspectos biológicos, psicológicos e sociais</li>
                  </ul>
                  <p className="mt-6 font-medium">
                    As sessões de psicoterapia para adolescentes têm duração de aproximadamente 50 minutos. 
                    A frequência geralmente é semanal, podendo ser ajustada conforme a necessidade. 
                    Periodicamente são realizadas sessões com os pais ou responsáveis para orientações, 
                    sempre respeitando os limites de confidencialidade acordados com o adolescente.
                  </p>
                </SpecialtyModal>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesWithModals;
