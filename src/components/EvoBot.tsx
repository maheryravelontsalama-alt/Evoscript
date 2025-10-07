import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const EvoBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gold rounded-full flex items-center justify-center text-dark z-50 shadow-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
      </motion.button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 w-80 h-[28rem] glassmorphism rounded-2xl flex flex-col z-50 overflow-hidden"
          >
            <div className="bg-gold/20 p-4 text-center">
              <h3 className="font-display text-lg text-gold">EvoBot</h3>
              <p className="text-xs">{t('Votre assistant IA', 'Your AI Assistant')}</p>
            </div>
            <div className="flex-grow p-4 space-y-4">
              <div className="flex">
                <div className="bg-white/20 p-3 rounded-lg max-w-xs">
                  <p className="text-sm">{t("Bonjour 👋 Je suis EvoBot. Besoin d’un ebook ou d’aide pour le paiement ?", "Hi 👋 I'm EvoBot. Need an ebook or help with payment?")}</p>
                </div>
              </div>
            </div>
            <div className="p-2 border-t border-gold/20 flex items-center">
              <input
                type="text"
                placeholder={t('Écrivez votre message...', 'Type your message...')}
                className="flex-grow bg-transparent focus:outline-none px-2 text-sm"
              />
              <button className="text-gold p-2 rounded-full hover:bg-gold/20">
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EvoBot;
