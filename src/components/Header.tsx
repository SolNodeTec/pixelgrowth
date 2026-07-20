import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-black/70 backdrop-blur-md border-white/5 py-4'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-400 via-violet-500 to-fuchsia-500 p-[1px] shadow-lg shadow-cyan-500/10 transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-[#050508] rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-400 group-hover:text-fuchsia-400 transition-colors" />
              </div>
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
              PIXEL<span className="text-cyan-400 font-bold">.</span>GROWTH
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {['Serviços', 'Cases', 'Resultados', 'Calculadora', 'Equipe', 'FAQ'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-cyan-400 after:transition-all hover:after:w-full"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection('contato')}
              className="relative group overflow-hidden px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-sm transition-transform active:scale-95 cursor-pointer shadow-lg shadow-white/5 hover:shadow-cyan-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-1.5 group-hover:text-white transition-colors">
                Agendar Diagnóstico <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-neutral-400 hover:text-white md:hidden transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[73px] z-40 w-full bg-black/95 backdrop-blur-xl md:hidden px-6 py-8 flex flex-col justify-between border-t border-white/5"
          >
            <div className="flex flex-col gap-6">
              {['Serviços', 'Cases', 'Resultados', 'Calculadora', 'Equipe', 'FAQ'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-2xl font-display font-medium text-neutral-300 hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
            
            <div className="flex flex-col gap-4 pb-12">
              <button
                onClick={() => scrollToSection('contato')}
                className="w-full text-center py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 text-white font-bold flex items-center justify-center gap-2"
              >
                Falar com Consultor <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-center text-xs text-neutral-500">
                Pixel Growth &copy; 2026. Todos os direitos reservados.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
