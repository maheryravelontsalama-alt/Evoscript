import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const { t, toggleLanguage, language } = useLanguage();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors hover:text-gold ${isActive ? 'text-gold' : 'text-white'}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 glassmorphism">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-display font-bold text-gold animate-text-glow">
          EvoScript
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          <NavLink to="/" className={navLinkClass} end>{t('Accueil', 'Home')}</NavLink>
          <NavLink to="/ebooks" className={navLinkClass}>{t('Ebooks', 'Ebooks')}</NavLink>
          <NavLink to="/club" className={navLinkClass}>{t('Club IA', 'AI Club')}</NavLink>
          <NavLink to="/contact" className={navLinkClass}>{t('Contact', 'Contact')}</NavLink>
        </nav>
        <div className="flex items-center space-x-4">
          <button onClick={toggleLanguage} className="flex items-center space-x-2 text-white hover:text-gold transition-colors">
            <Globe size={20} />
            <span className="font-bold">{language.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
