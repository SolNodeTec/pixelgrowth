import React, { useState } from 'react';
import { CASES } from '../data';
import { CaseStudy } from '../types';
import { CheckCircle2, TrendingUp, ArrowUpRight, BarChart3, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CaseDetails() {
  const [activeTab, setActiveTab] = useState<string>(CASES[0].id);

  const activeCase = CASES.find((c) => c.id === activeTab) || CASES[0];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Case Tabs Selector */}
      <div className="flex flex-wrap gap-2 md:gap-3 justify-center pb-4">
        {CASES.map((c) => {
          const isActive = c.id === activeTab;
          return (
            <button
              key={c.id}
              onClick={() => setActiveTab(c.id)}
              className={`px-5 py-3 rounded-2xl border text-xs md:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-zinc-900 border-cyan-400 text-white shadow-lg shadow-cyan-500/5'
                  : 'bg-zinc-950/20 border-white/5 text-neutral-400 hover:border-neutral-700 hover:text-white'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-cyan-400' : 'bg-neutral-600'}`} />
              {c.clientName}
            </button>
          );
        })}
      </div>

      {/* Selected Case Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCase.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-zinc-950/30 border border-white/5 rounded-3xl p-6 md:p-10 backdrop-blur-md relative overflow-hidden"
        >
          {/* Subtle colored shadow depending on active case color */}
          <div 
            className="absolute -top-32 -left-32 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none"
            style={{ backgroundColor: activeCase.accentColor }}
          />

          {/* Left Column: Metrics & Visual Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest">
                  Estudo de Caso • {activeCase.category}
                </span>
              </div>
              <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-tight">
                {activeCase.title}
              </h3>
            </div>

            {/* Visual Big Metrics in Space Grotesk */}
            <div className="grid grid-cols-3 gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
              {activeCase.metrics.map((m, i) => (
                <div key={i} className="text-center space-y-1">
                  <span className="text-2xl md:text-3xl font-grotesk font-extrabold text-white block tracking-tight">
                    {m.value}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-medium block leading-tight">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick trust guarantee info */}
            <div className="flex items-center gap-2 text-xs text-neutral-400 bg-neutral-900/40 p-3 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Resultados 100% auditados pelo Google e Meta Analytics.</span>
            </div>
          </div>

          {/* Right Column: Narrative details (7 cols) */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
            {/* Context Narrative */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  O Desafio Comercial
                </span>
                <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
                  {activeCase.description}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                  Estratégia Executada pela Pixel Growth
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm text-neutral-400">
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>Mapeamento de públicos-alvo com alta intenção comercial.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>Criativos em formato de vídeo estéticos e persuasivos.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>Otimização técnica do funil de vendas pós-clique.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>Acompanhamento e recalibragem de lances em tempo real.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Link to schedule */}
            <div className="pt-4 border-t border-white/5">
              <button
                onClick={() => {
                  const element = document.getElementById('contato');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group cursor-pointer"
              >
                Quero obter resultados semelhantes para minha empresa
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
