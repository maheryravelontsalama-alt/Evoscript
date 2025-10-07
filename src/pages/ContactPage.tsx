import React from 'react';
import { motion } from 'framer-motion';
import StyledButton from '../components/StyledButton';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ContactPage: React.FC = () => {
    const { t } = useLanguage();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement form submission logic
        alert(t('Message envoyé ! Notre IA vous répondra bientôt.', 'Message sent! Our AI will reply soon.'));
    };

  return (
    <div className="container mx-auto px-4 pt-24 min-h-screen">
      <h1 className="text-4xl font-display text-gold text-center mb-4">{t('Contactez-nous', 'Contact Us')}</h1>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">{t('Contactez-nous à tout moment — notre IA répond en moins de 5 minutes.', 'Contact us anytime — our AI responds in under 5 minutes.')}</p>
      
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <form onSubmit={handleSubmit} className="space-y-4 glassmorphism p-8 rounded-2xl">
                <input type="text" placeholder={t('Nom', 'Name')} className="w-full p-3 bg-dark/50 rounded-lg border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold" required />
                <input type="email" placeholder="Email" className="w-full p-3 bg-dark/50 rounded-lg border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold" required />
                <textarea placeholder="Message" rows={5} className="w-full p-3 bg-dark/50 rounded-lg border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold" required></textarea>
                <StyledButton type="submit" className="w-full">{t('Envoyer le Message', 'Send Message')}</StyledButton>
            </form>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-6">
            <h3 className="text-2xl font-bold">{t('Nos Coordonnées', 'Our Contact Info')}</h3>
            <div className="flex items-start space-x-4">
                <Mail className="text-gold mt-1" />
                <div>
                    <h4 className="font-bold">Email</h4>
                    <a href="mailto:maheryravelontsalama@gmail.com" className="hover:text-gold">maheryravelontsalama@gmail.com</a>
                </div>
            </div>
            <div className="flex items-start space-x-4">
                <MessageCircle className="text-gold mt-1" />
                <div>
                    <h4 className="font-bold">WhatsApp</h4>
                    <a href="https://wa.me/261335117579" target="_blank" rel="noopener noreferrer" className="hover:text-gold">+261 33 51 175 79</a>
                </div>
            </div>
            <div className="flex items-start space-x-4">
                <MapPin className="text-gold mt-1" />
                <div>
                    <h4 className="font-bold">Localisation</h4>
                    <p>Madagascar</p>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
