import React from 'react';
import './App.css';
import TopHeader from './components/TopHeader';
import Navigation from './components/Navigation';
import MainLayout from './components/MainLayout';
import ProductCategories from './components/ProductCategories';
import QuoteSection from './components/QuoteSection';
import RecommendedItems from './components/RecommendedItems';
import ExtraServices from './components/ExtraServices';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <TopHeader />
      <Navigation />
      <MainLayout />
      <ProductCategories />
      <QuoteSection />
      <RecommendedItems />
      <ExtraServices />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;