import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const specialtiesList = [
  { value: "atendimento_libras", label: "Atendimento em LIBRAS 🤟🏼" },
  { value: "clinica_medica", label: "Clínica Médica" },
  { value: "fonoaudiologia", label: "Fonoaudiologia" },
  { value: "neuropsicologia", label: "Neuropsicologia" },
  { value: "nutricionista", label: "Nutricionista" },
  { value: "orientacao_parental", label: "Orientação Parental" },
  { value: "psicologia_clinica", label: "Psicologia Clínica" },
  { value: "psicologia_adolescente", label: "Psicologia do Adolescente" },
  { value: "psicologia_infantil", label: "Psicologia Infantil" },
  { value: "psicopedagogia", label: "Psicopedagogia" },
  { value: "psiquiatria", label: "Psiquiatria" },
  { value: "terapia_casal_familia", label: "Terapia de Casal e Família" },
  { value: "terapia_ocupacional", label: "Terapia Ocupacional" },
  { value: "nao_sei_ainda", label: "Não sei / Gostaria de orientação" }, // Opção adicional
];

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isPatient, setIsPatient] = useState<string | undefined>(undefined);
  const [whoFor, setWhoFor] = useState<string | undefined>(undefined);
  const [subject, setSubject] = useState<string | undefined>(undefined);
  const [desiredSpecialty, setDesiredSpecialty] = useState<string | undefined>(undefined);
  const [message, setMessage] = useState("");
  const [howDidYouFindUs, setHowDidYouFindUs] = useState<string | undefined>(undefined);
  const [bestTimeToContact, setBestTimeToContact] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !phone || !whoFor || !subject || (subject === 'outros' && !message)) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    const formData = {
      name,
      email,
      phone,
      isPatient,
      whoFor,
      mainSubject: subject,
      desiredSpecialty,
      message,
      howMet: howDidYouFindUs,
      contactPreference: bestTimeToContact,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Mensagem enviada!",
          description: "Entraremos em contato em breve.",
          variant: "default",
        });
        setName("");
        setEmail("");
        setPhone("");
        setIsPatient(undefined);
        setWhoFor(undefined);
        setSubject(undefined);
        setDesiredSpecialty(undefined);
        setMessage("");
        setHowDidYouFindUs(undefined);
        setBestTimeToContact(undefined);
      } else {
        toast({
          title: "Erro ao enviar mensagem",
          description: "Ocorreu um problema. Tente novamente mais tarde.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Falha ao enviar o formulário:", error);
      toast({
        title: "Erro de rede",
        description: "Não foi possível conectar ao servidor. Verifique sua conexão.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-mentalhealth-beige-50 rounded-lg p-6 md:p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">
        Envie uma Mensagem
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name" className="text-sm font-medium text-mentalhealth-brown-600">Nome Completo</Label>
          <Input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500" placeholder="Seu nome completo" />
        </div>

        <div>
          <Label htmlFor="email" className="text-sm font-medium text-mentalhealth-brown-600">E-mail</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500" placeholder="seuemail@exemplo.com" />
        </div>

        <div>
          <Label htmlFor="phone" className="text-sm font-medium text-mentalhealth-brown-600">Telefone (com DDD)</Label>
          <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500" placeholder="(XX) XXXXX-XXXX" />
        </div>

        <div>
          <Label className="text-sm font-medium text-mentalhealth-brown-600">Já é nosso paciente?</Label>
          <RadioGroup value={isPatient} onValueChange={setIsPatient} className="mt-2 flex space-x-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="sim" id="patient_yes" className="text-mentalhealth-beige-500 border-mentalhealth-brown-100" />
              <Label htmlFor="patient_yes" className="font-normal">Sim</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="nao" id="patient_no" className="text-mentalhealth-beige-500 border-mentalhealth-brown-100" />
              <Label htmlFor="patient_no" className="font-normal">Não</Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label htmlFor="whoFor" className="text-sm font-medium text-mentalhealth-brown-600">Para quem é o atendimento?</Label>
          <Select value={whoFor} onValueChange={setWhoFor} required>
            <SelectTrigger id="whoFor" className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500">
              <SelectValue placeholder="Selecione uma opção" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="crianca">Criança</SelectItem>
              <SelectItem value="adolescente">Adolescente</SelectItem>
              <SelectItem value="adulto">Adulto</SelectItem>
              <SelectItem value="casal">Casal</SelectItem>
              <SelectItem value="familia">Família</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="subject" className="text-sm font-medium text-mentalhealth-brown-600">Assunto Principal</Label>
          <Select value={subject} onValueChange={setSubject} required>
            <SelectTrigger id="subject" className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500">
              <SelectValue placeholder="Selecione o motivo do contato" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="agendar_consulta">Agendar primeira consulta</SelectItem>
              <SelectItem value="info_servicos">Informações sobre serviços/especialidades</SelectItem>
              <SelectItem value="duvidas_profissional">Dúvidas sobre um profissional</SelectItem>
              <SelectItem value="cancelar_reagendar">Cancelamento/Reagendamento</SelectItem>
              <SelectItem value="outros">Outros</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="desiredSpecialty" className="text-sm font-medium text-mentalhealth-brown-600">Qual especialidade você busca? (Opcional)</Label>
          <Select value={desiredSpecialty} onValueChange={setDesiredSpecialty}>
            <SelectTrigger id="desiredSpecialty" className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500">
              <SelectValue placeholder="Selecione uma especialidade ou deixe em branco" />
            </SelectTrigger>
            <SelectContent>
              {specialtiesList.map(spec => (
                <SelectItem key={spec.value} value={spec.value}>{spec.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="message" className="text-sm font-medium text-mentalhealth-brown-600">Mensagem {subject === 'outros' ? '(Obrigatório)' : '(Opcional)'}</Label>
          <Textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required={subject === 'outros'} className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500" placeholder="Descreva brevemente sua necessidade ou dúvida..." />
        </div>

        <div>
          <Label htmlFor="howDidYouFindUs" className="text-sm font-medium text-mentalhealth-brown-600">Como nos conheceu? (Opcional)</Label>
          <Select value={howDidYouFindUs} onValueChange={setHowDidYouFindUs}>
            <SelectTrigger id="howDidYouFindUs" className="mt-1 border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500">
              <SelectValue placeholder="Selecione uma opção" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="indicacao_amigo_familiar">Indicação de amigo/familiar</SelectItem>
              <SelectItem value="indicacao_medica">Indicação médica</SelectItem>
              <SelectItem value="google">Pesquisa no Google</SelectItem>
              <SelectItem value="redes_sociais">Redes Sociais</SelectItem>
              <SelectItem value="fachada">Fachada da clínica</SelectItem>
              <SelectItem value="outro_conheceu">Outro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium text-mentalhealth-brown-600">Melhor horário para entrarmos em contato? (Opcional)</Label>
          <RadioGroup value={bestTimeToContact} onValueChange={setBestTimeToContact} className="mt-2 flex space-x-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="manha" id="contact_morning" className="text-mentalhealth-beige-500 border-mentalhealth-brown-100" />
              <Label htmlFor="contact_morning" className="font-normal">Manhã</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="tarde" id="contact_afternoon" className="text-mentalhealth-beige-500 border-mentalhealth-brown-100" />
              <Label htmlFor="contact_afternoon" className="font-normal">Tarde</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="indiferente" id="contact_any" className="text-mentalhealth-beige-500 border-mentalhealth-brown-100" />
              <Label htmlFor="contact_any" className="font-normal">Indiferente</Label>
            </div>
          </RadioGroup>
        </div>
        
        <Button 
          type="submit" 
          disabled={isSubmitting || !name || !email || !phone || !isPatient || !whoFor || !subject || (subject === 'outros' && !message)}
          className="w-full bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white"
        >
          {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
