import React from 'react';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { ContactSection } from './components/ContactSection';
import { BackgroundGraphics } from './components/BackgroundGraphics';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-slate-50 selection:bg-blue-200 selection:text-blue-900 font-sans">
      
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
         <BackgroundGraphics />
      </div>

      {/* Main Scrollable Content */}
      <main className="relative z-10 w-full max-w-6xl mx-auto p-4 md:py-12">
        
        {/* Poster Card Container */}
        <div className="bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-blue-900/10 border border-white overflow-hidden ring-1 ring-slate-900/5">
          
          <Header />
          
          <ProductGrid />
          
          <ContactSection />

        </div>

      </main>
    </div>
  );
};

export default App;