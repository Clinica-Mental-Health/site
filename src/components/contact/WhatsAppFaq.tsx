import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    id: "item-1",
    question: "Qual o tempo de resposta para contato via WhatsApp?",
    answer: "Respondemos mensagens pelo WhatsApp em até 2 horas durante nosso horário comercial (Segunda a Sexta, das 8h às 20h; Sábados, das 8h às 12h)."
  },
  {
    id: "item-2",
    question: "Como posso agendar minha primeira consulta?",
    answer: "Para agendar sua primeira consulta, você pode entrar em contato conosco por telefone ou WhatsApp. Nossa equipe irá orientá-lo sobre os próximos passos e disponibilidade dos profissionais."
  },
  {
    id: "item-3",
    question: "O que devo fazer em caso de emergência psiquiátrica?",
    answer: "Em casos de emergência psiquiátrica, ligue para o nosso número de contato de emergência +55 (51) 98127-7972 para orientações. Se for uma situação de risco imediato, procure o serviço de emergência médica mais próximo (SAMU 192) ou um hospital com pronto-atendimento psiquiátrico."
  },
  {
    id: "item-4",
    question: "Qual a política para cancelamento ou reagendamento de consultas?",
    answer: "Solicitamos que cancelamentos ou pedidos de reagendamento sejam feitos com, no mínimo, 24 horas de antecedência. Isso pode ser feito através do mesmo canal utilizado para o agendamento (telefone ou WhatsApp). Ausências não comunicadas ou cancelamentos fora do prazo podem estar sujeitos a taxas."
  },
  {
    id: "item-5",
    question: "Vocês aceitam planos de saúde ou convênios?",
    answer: "Atualmente, nossos atendimentos são realizados na modalidade particular. No entanto, fornecemos recibos detalhados para que você possa solicitar o reembolso junto ao seu plano de saúde, conforme as políticas da sua operadora."
  },
  {
    id: "item-6",
    question: "Qual a duração média de uma sessão de terapia ou consulta psiquiátrica?",
    answer: "A duração padrão de uma sessão de psicoterapia é de aproximadamente 50 minutos. Consultas psiquiátricas, especialmente a primeira, podem ter uma duração um pouco maior, variando entre 50 a 90 minutos, dependendo da necessidade de avaliação detalhada."
  },
  {
    id: "item-7",
    question: "Como o sigilo e a privacidade das minhas informações são garantidos?",
    answer: "O sigilo profissional é um pilar fundamental em todos os nossos atendimentos. Todas as informações compartilhadas durante as sessões são estritamente confidenciais, em conformidade com o Código de Ética Profissional do Psicólogo e as diretrizes do Conselho Federal de Medicina. Seus dados são protegidos e não são compartilhados com terceiros sem o seu consentimento explícito, exceto em situações específicas previstas em lei (como risco iminente à vida)."
  }
];

const WhatsAppFaq = () => {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-mentalhealth-brown-600">Dúvidas Frequentes sobre Atendimento</h2>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item) => (
              <AccordionItem 
                value={item.id} 
                key={item.id}
                className="border border-mentalhealth-brown-100 rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow duration-200"
              >
                <AccordionTrigger className="text-left hover:no-underline text-mentalhealth-brown-600 text-base font-medium p-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-mentalhealth-brown-600/80 text-sm p-4 pt-0">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppFaq;
