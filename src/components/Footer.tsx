import React from 'react';
import { Facebook, Youtube, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 mt-16 border-t border-gold/20">
      <div className="container mx-auto text-center text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-gold"><Facebook /></a>
          <a href="#" className="hover:text-gold"><Youtube /></a>
          <a href="https://wa.me/261335117579" target="_blank" rel="noopener noreferrer" className="hover:text-gold"><MessageCircle /></a>
        </div>
        <p className="mb-2">© {new Date().getFullYear()} EvoScript. Tous droits réservés.</p>
        <p className="text-sm">EvoScript est une marque indépendante. Paiements sécurisés via Mobile Money Madagascar.</p>
        <p className="text-xs mt-4">Conçu par Tojo Nirina Narindrason</p>
      </div>
    </footer>
  );
};

export default Footer;
