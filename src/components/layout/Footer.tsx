import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-mentalhealth-beige-50 text-mentalhealth-brown-600 border-t border-mentalhealth-brown-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img src="/images/LOGOTIPO_HORIZONTAL.png" alt="Logo Mental Health" className="h-20 mb-4" />
            <p className="mb-4 text-mentalhealth-brown-600/80">
              Cuidando da sua saúde mental com abordagem humanizada e profissionalismo.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/mentalhealthclinica_/" target="_blank" rel="noopener noreferrer" className="text-mentalhealth-brown-600 hover:text-mentalhealth-beige-500 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path>
                </svg>
              </a>
              <a href="https://api.whatsapp.com/send/?phone=5551981277972&text=Ol%C3%A1%2C+tudo+bem%3F+Estava+olhando+o+site+de+voc%C3%AAs+e+gostaria+de+mais+informa%C3%A7%C3%B5es.&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-mentalhealth-brown-600 hover:text-mentalhealth-beige-500 transition-colors">
                <FaWhatsapp className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-mentalhealth-beige-500 transition-colors">Home</Link></li>
              <li><Link to="/sobre" className="hover:text-mentalhealth-beige-500 transition-colors">Sobre Nós</Link></li>
              <li><Link to="/especialidades" className="hover:text-mentalhealth-beige-500 transition-colors">Especialidades</Link></li>
              <li><Link to="/equipe" className="hover:text-mentalhealth-beige-500 transition-colors">Equipe</Link></li>
              <li><Link to="/atendimentos" className="hover:text-mentalhealth-beige-500 transition-colors">Atendimentos</Link></li>
              <li><Link to="/contato" className="hover:text-mentalhealth-beige-500 transition-colors">Contato</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 text-mentalhealth-beige-500" />
                <p>Reis executive - R. dos Ferroviários, 215 - sala 1007 - Centro<br />Esteio - RS, 93265-150</p>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-mentalhealth-beige-500" />
                <p>+55 (51) 98127-7972</p>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-mentalhealth-beige-500" />
                <p>mentalhealthclin@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-mentalhealth-brown-50/40 mt-8 pt-8 text-sm text-mentalhealth-brown-600/70">
          <p>© {currentYear} Mental Health & E-Omni Dev. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
