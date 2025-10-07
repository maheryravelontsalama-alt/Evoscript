import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { DollarSign, Users, Target, Download } from 'lucide-react';

// NOTE: This is a mock dashboard. Access should be restricted to admins in a real application.
const AdminDashboardPage: React.FC = () => {
    const { t } = useLanguage();
    const monthlyGoal = 400000;
    const totalSales = 250000;
    const goalProgress = (totalSales / monthlyGoal) * 100;

  return (
    <div className="container mx-auto px-4 pt-24">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display text-gold">{t('Tableau de Bord Admin', 'Admin Dashboard')}</h1>
        <button className="flex items-center gap-2 text-sm bg-gold/20 px-4 py-2 rounded-lg hover:bg-gold/30">
            <Download size={16} />
            {t('Exporter en CSV', 'Export CSV')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glassmorphism p-6 rounded-2xl">
            <div className="flex items-center gap-4">
                <DollarSign className="text-gold" size={32} />
                <div>
                    <p className="text-gray-400">{t('Ventes Totales', 'Total Sales')}</p>
                    <p className="text-2xl font-bold">{totalSales.toLocaleString('fr-FR')} Ar</p>
                </div>
            </div>
        </div>
        <div className="glassmorphism p-6 rounded-2xl">
            <div className="flex items-center gap-4">
                <Users className="text-gold" size={32} />
                <div>
                    <p className="text-gray-400">{t('Clients Actifs', 'Active Clients')}</p>
                    <p className="text-2xl font-bold">85</p>
                </div>
            </div>
        </div>
        <div className="glassmorphism p-6 rounded-2xl">
            <div className="flex items-center gap-4">
                <Target className="text-gold" size={32} />
                <div>
                    <p className="text-gray-400">{t('Objectif Mensuel', 'Monthly Goal')}</p>
                    <p className="text-2xl font-bold">{monthlyGoal.toLocaleString('fr-FR')} Ar</p>
                </div>
            </div>
        </div>
      </div>
      
      <div className="glassmorphism p-6 rounded-2xl mb-8">
        <h3 className="font-bold mb-4">{t('Progression vers l\'objectif', 'Progress to Goal')}</h3>
        <div className="w-full bg-dark/50 rounded-full h-4">
            <div className="bg-gold h-4 rounded-full" style={{ width: `${goalProgress}%` }}></div>
        </div>
        <p className="text-right mt-2 text-sm text-gold">{goalProgress.toFixed(2)}%</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glassmorphism p-6 rounded-2xl">
              <h3 className="font-bold mb-4">{t('Revenus par Ebook', 'Revenue by Ebook')}</h3>
              {/* Placeholder for a graph */}
              <div className="h-64 bg-dark/50 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">{t('Graphique à venir', 'Chart coming soon')}</p>
              </div>
          </div>
          <div className="glassmorphism p-6 rounded-2xl">
              <h3 className="font-bold mb-4">{t('Liste des Paiements', 'Payment List')}</h3>
              {/* Placeholder for payment list */}
              <div className="h-64 bg-dark/50 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">{t('Liste à venir', 'List coming soon')}</p>
              </div>
          </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
