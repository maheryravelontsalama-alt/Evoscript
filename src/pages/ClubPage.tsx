import React from 'react';
import { motion } from 'framer-motion';
import StyledButton from '../components/StyledButton';
import { useLanguage } from '../contexts/LanguageContext';
import { CheckCircle } from 'lucide-react';

const ClubPage: React.FC = () => {
    const { t } = useLanguage();

    const benefits = [
        t('Ebooks exclusifs gratuits', 'Free exclusive ebooks'),
        t('Conseils business IA hebdomadaires', 'Weekly AI business tips'),
        t('Accès prioritaire aux formations', 'Priority access to trainings'),
        t('Réseau de créateurs malgaches', 'Network of Malagasy creators'),
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement form submission logic to backend
        alert(t('Merci pour votre inscription !', 'Thank you for joining!'));
    };

  return (
    <div className="container mx-auto px-4 pt-24 min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl grid md:grid-cols-2 gap-12 items-center"
      >
        <div className="text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-display text-gold mb-4">{t('EvoScript Club', 'EvoScript Club')}</h1>
            <p className="text-lg text-gray-300 mb-8">{t('Le Club exclusif des créateurs IA de Madagascar.', 'The exclusive club for AI creators in Madagascar.')}</p>
            <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center">
                        <CheckCircle className="text-gold mr-3" size={20} />
                        <span>{benefit}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="glassmorphism p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-center mb-6">{t('Rejoindre gratuitement', 'Join for Free')}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder={t('Nom complet', 'Full Name')} className="w-full p-3 bg-dark/50 rounded-lg border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold" required />
                <input type="email" placeholder="Email" className="w-full p-3 bg-dark/50 rounded-lg border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold" required />
                <input type="tel" placeholder="WhatsApp" className="w-full p-3 bg-dark/50 rounded-lg border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold" required />
                <input type="text" placeholder={t('Occupation (ex: Étudiant)', 'Occupation (e.g., Student)')} className="w-full p-3 bg-dark/50 rounded-lg border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold" />
                <StyledButton type="submit" className="w-full">{t('Je rejoins le Club', 'I Join The Club')}</StyledButton>
            </form>
        </div>
      </motion.div>
    </div>
  );
};

export default ClubPage;
