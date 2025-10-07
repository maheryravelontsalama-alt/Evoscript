import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Ebook } from '../types';
import StyledButton from './StyledButton';

interface EbookCardProps {
  ebook: Ebook;
}

const EbookCard: React.FC<EbookCardProps> = ({ ebook }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.03, boxShadow: '0 10px 30px rgba(255, 215, 0, 0.3)' }}
      className="glassmorphism rounded-2xl overflow-hidden p-4 flex flex-col"
    >
      <div className="aspect-[2/3] w-full mb-4 rounded-lg overflow-hidden">
        <img src={ebook.coverUrl} alt={`Couverture de ${ebook.title}`} className="w-full h-full object-cover" />
      </div>
      <h3 className="font-display text-xl text-gold mb-2 flex-grow">{ebook.title}</h3>
      <div className="flex justify-between items-center mb-4">
        <p className="font-bold text-lg">{ebook.price.ariary.toLocaleString('fr-FR')} Ar</p>
        <p className="text-gray-400 text-sm">${ebook.price.usd}</p>
      </div>
      <Link to={`/payment?ebookId=${ebook.id}&ebookTitle=${encodeURIComponent(ebook.title)}`}>
        <StyledButton className="w-full">Acheter maintenant</StyledButton>
      </Link>
    </motion.div>
  );
};

export default EbookCard;
