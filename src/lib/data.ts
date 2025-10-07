import { faker } from '@faker-js/faker';
import { Ebook, Testimonial } from '../types';

const generatePrice = () => {
  const usd = parseFloat(faker.commerce.price({ min: 10, max: 50, dec: 0 }));
  const ariary = usd * 4500; // Approximate conversion
  return { usd, ariary };
};

export const ebooks: Ebook[] = [
  {
    id: '1',
    title: 'Business IA – Gagner de l’argent avec l’IA',
    description: 'Le guide complet pour monétiser vos compétences en IA.',
    coverUrl: `https://img-wrapper.vercel.app/image?url=https://placehold.co/400x600/000000/FFD700?text=Business\\nIA`,
    price: generatePrice(),
  },
  {
    id: '2',
    title: 'TikTok Viral Script',
    description: 'Des scripts IA pour des vidéos qui percent sur TikTok.',
    coverUrl: `https://img-wrapper.vercel.app/image?url=https://placehold.co/400x600/000000/FFD700?text=TikTok\\nViral`,
    price: generatePrice(),
  },
  {
    id: '3',
    title: 'Formation IA: Débutant → Pro',
    description: 'Maîtrisez l’IA de zéro et devenez un expert.',
    coverUrl: `https://img-wrapper.vercel.app/image?url=https://placehold.co/400x600/000000/FFD700?text=Formation\\nIA`,
    price: generatePrice(),
  },
  {
    id: '4',
    title: 'Entreprendre avec l’IA',
    description: 'Lancez votre startup IA avec succès.',
    coverUrl: `https://img-wrapper.vercel.app/image?url=https://placehold.co/400x600/000000/FFD700?text=Entreprendre\\nIA`,
    price: generatePrice(),
  },
  {
    id: '5',
    title: 'Monétiser ChatGPT',
    description: 'Transformez vos prompts en sources de revenus.',
    coverUrl: `https://img-wrapper.vercel.app/image?url=https://placehold.co/400x600/000000/FFD700?text=Monétiser\\nChatGPT`,
    price: generatePrice(),
  },
  {
    id: '6',
    title: 'Secrets IA pour Freelancers',
    description: 'Optimisez vos services et décuplez vos revenus.',
    coverUrl: `https://img-wrapper.vercel.app/image?url=https://placehold.co/400x600/000000/FFD700?text=Secrets\\nIA`,
    price: generatePrice(),
  },
];

export const testimonials: Testimonial[] = Array.from({ length: 3 }, () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  avatarUrl: faker.image.avatar(),
  quote: faker.lorem.paragraph(),
}));

export const stats = {
  sales: 120,
  clients: 85,
  countries: 15
};
