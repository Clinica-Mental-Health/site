
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission with timeout
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensagem enviada!",
        description: "Entraremos em contato em breve.",
      });
      
      // Reset form
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }, 1500);
  };

  return (
    <div className="bg-mentalhealth-beige-50 rounded-lg p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-mentalhealth-brown-600 mb-6">
        Envie uma Mensagem
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-mentalhealth-brown-600">
            Nome
          </label>
          <Input 
            id="name" 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required
            className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-mentalhealth-brown-600">
            E-mail
          </label>
          <Input 
            id="email" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required
            className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium text-mentalhealth-brown-600">
            Telefone
          </label>
          <Input 
            id="phone" 
            type="tel" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)}
            required
            className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-mentalhealth-brown-600">
            Mensagem
          </label>
          <Textarea 
            id="message" 
            rows={5} 
            value={message} 
            onChange={(e) => setMessage(e.target.value)}
            required
            className="border-mentalhealth-brown-50 focus:border-mentalhealth-beige-500 focus:ring-mentalhealth-beige-500"
          />
        </div>
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-mentalhealth-beige-500 hover:bg-mentalhealth-orange-600 text-white"
        >
          {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
