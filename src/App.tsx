import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';

import Header from './components/Header';
import Footer from './components/Footer';
import EvoBot from './components/EvoBot';

import HomePage from './pages/HomePage';
import EbookShopPage from './pages/EbookShopPage';
import PaymentPage from './pages/PaymentPage';
import ClubPage from './pages/ClubPage';
import ContactPage from './pages/ContactPage';
import AdminDashboardPage from './pages/AdminDashboardPage'; // For demonstration

const App: React.FC = () => {
    return (
        <LanguageProvider>
            <Router>
                <Header />
                <main className="min-h-screen">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/ebooks" element={<EbookShopPage />} />
                        <Route path="/payment" element={<PaymentPage />} />
                        <Route path="/club" element={<ClubPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/admin" element={<AdminDashboardPage />} />
                    </Routes>
                </main>
                <EvoBot />
                <Footer />
            </Router>
        </LanguageProvider>
    );
}

export default App;
