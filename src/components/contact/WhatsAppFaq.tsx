
import { Card, CardContent } from "@/components/ui/card";

const WhatsAppFaq = () => {
  return (
    <section className="bg-gradient-to-br from-mentalhealth-beige-500/80 to-mentalhealth-orange-600/80 py-12 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">Dúvidas Frequentes sobre Atendimento</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Tempo de Resposta</h3>
                  <p>Respondemos mensagens pelo WhatsApp em até 2 horas durante nosso horário comercial.</p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Primeiras Consultas</h3>
                  <p>Para agendar sua primeira consulta, recomendamos contato por telefone ou WhatsApp.</p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Emergências</h3>
                  <p>Em casos de emergência, ligue para (11) 3456-7890 ou procure atendimento médico imediato.</p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-none text-left">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Cancelamentos</h3>
                  <p>Cancelamentos devem ser feitos com pelo menos 24 horas de antecedência pelo mesmo canal do agendamento.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppFaq;
