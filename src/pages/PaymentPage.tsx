import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import StyledButton from '../components/StyledButton';
import { Phone, Mail, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const PaymentPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const ebookTitle = searchParams.get('ebookTitle') || 'produit';
  const { t } = useLanguage();

  const whatsappMessage = encodeURIComponent(`Bonjour EvoScript 👋, j’ai payé pour ${ebookTitle}.`);
  const whatsappLink = `https://wa.me/261335117579?text=${whatsappMessage}`;

  const paymentMethods = [
    { name: 'Airtel Money', detail: '033 51 175 79 (Tojo Nirina Narindrason)' },
    { name: 'Telma Mvola', detail: t('Bientôt disponible', 'Coming Soon') },
    { name: 'Orange Money', detail: t('Bientôt disponible', 'Coming Soon') },
    { name: 'Tap Tap Send', detail: t('Pour les paiements internationaux', 'For international payments') },
  ];

  return (
    <div className="container mx-auto px-4 pt-24 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto glassmorphism p-8 rounded-2xl text-center"
      >
        <h1 className="text-3xl font-display text-gold mb-4">{t('Finaliser votre Achat', 'Finalize Your Purchase')}</h1>
        <p className="text-gray-300 mb-8">{t('Choisissez votre moyen de paiement. Envoyez la preuve après paiement pour recevoir votre ebook instantanément.', 'Choose your payment method. Send proof of payment to receive your ebook instantly.')}</p>

        <div className="space-y-6 text-left mb-8">
          {paymentMethods.map((method, index) => (
            <div key={index} className="bg-dark/50 p-4 rounded-lg border border-gold/20">
              <h3 className="font-bold text-lg text-gold">{method.name}</h3>
              <p className="text-gray-300">{method.detail}</p>
            </div>
          ))}
        </div>

        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <StyledButton className="w-full">{t('Envoyer la preuve par WhatsApp', 'Send Proof via WhatsApp')}</StyledButton>
        </a>
        <p className="text-xs text-gray-500 mt-4">{t("Vous serez redirigé vers WhatsApp.", "You will be redirected to WhatsApp.")}</p>
      </motion.div>
    </div>
  );
};

export default PaymentPage;
