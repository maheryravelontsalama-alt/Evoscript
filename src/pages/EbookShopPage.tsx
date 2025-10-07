import React from 'react';
import { ebooks } from '../lib/data';
import EbookCard from '../components/EbookCard';
import { useLanguage } from '../contexts/LanguageContext';

const EbookShopPage: React.FC = () => {
    const { t } = useLanguage();
  return (
    <div className="container mx-auto px-4 pt-24">
      <h1 className="text-4xl font-display text-gold text-center mb-12">{t('Notre collection d\'Ebooks IA', 'Our AI Ebook Collection')}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {ebooks.map(ebook => (
          <EbookCard key={ebook.id} ebook={ebook} />
        ))}
      </div>
    </div>
  );
};

export default EbookShopPage;
