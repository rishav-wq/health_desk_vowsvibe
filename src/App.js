import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import NutritionSolutions from './components/NutritionSolutions';
import BestSellers from './components/BestSellers';
import BrandTrust from './components/BrandTrust';
import Features from './components/Features';
import CharitableInitiatives from './components/CharitableInitiatives';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <NutritionSolutions />
      <BestSellers />
      <BrandTrust />
      <Features />
      <CharitableInitiatives />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
