import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import StyledButton from '../components/StyledButton';
import Logo3D from '../components/Logo3D';
import { stats, testimonials } from '../lib/data';
import { User } from 'lucide-react';

const HomePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 pt-24 text-center">
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="h-[50vh] flex flex-col justify-center items-center"
      >
        <div className="w-full h-full">
          <Logo3D />
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-bold mt-[-4rem] relative z-10">
          {t('Découvrez EvoScript', 'Discover EvoScript')}
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mt-4 max-w-2xl mx-auto">
          {t("L’IA au service de ton succès digital.", "AI at the service of your digital success.")}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link to="/ebooks"><StyledButton>{t('Explorer les Ebooks', 'Explore Ebooks')}</StyledButton></Link>
          <Link to="/club"><StyledButton>{t('Rejoindre le Club IA', 'Join the AI Club')}</StyledButton></Link>
        </div>
      </motion.section>

      <section className="py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glassmorphism p-8 rounded-2xl">
            <h3 className="text-4xl font-bold text-gold">{stats.sales}+</h3>
            <p className="text-gray-300 mt-2">{t('Ventes', 'Sales')}</p>
          </div>
          <div className="glassmorphism p-8 rounded-2xl">
            <h3 className="text-4xl font-bold text-gold">{stats.clients}+</h3>
            <p className="text-gray-300 mt-2">{t('Clients Satisfaits', 'Happy Clients')}</p>
          </div>
          <div className="glassmorphism p-8 rounded-2xl">
            <h3 className="text-4xl font-bold text-gold">{stats.countries}+</h3>
            <p className="text-gray-300 mt-2">{t('Pays', 'Countries')}</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <h2 className="text-3xl font-display text-gold mb-12">{t('Ce que nos clients disent', 'What Our Clients Say')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glassmorphism p-6 rounded-2xl text-left"
            >
              <div className="flex items-center mb-4">
                <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-gold">Client vérifié</p>
                </div>
              </div>
              <p className="text-gray-300 italic">"{testimonial.quote}"</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
