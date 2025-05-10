
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Especialidades', path: '/especialidades' },
    { name: 'Equipe', path: '/equipe' },
    { name: 'Atendimentos', path: '/atendimentos' },
    { name: 'Contato', path: '/contato' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close menu when route changes
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <span className="text-2xl font-bold text-mentalhealth-brown-600">
            Mental<span className="text-mentalhealth-beige-500">Health</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? 'text-mentalhealth-orange-600 font-semibold'
                  : 'text-mentalhealth-brown-600 hover:text-mentalhealth-orange-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button 
            className="ml-4 bg-mentalhealth-beige-500 text-white hover:bg-mentalhealth-orange-600"
          >
            Marcar Consulta
          </Button>
        </nav>

        {/* Mobile Navigation Toggle */}
        <button
          className="md:hidden text-mentalhealth-brown-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    location.pathname === link.path
                      ? 'text-mentalhealth-orange-600 bg-mentalhealth-orange-50 font-semibold'
                      : 'text-mentalhealth-brown-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Button 
                className="mt-2 bg-mentalhealth-beige-500 text-white hover:bg-mentalhealth-orange-600"
              >
                Marcar Consulta
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
