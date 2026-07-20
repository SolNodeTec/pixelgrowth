import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function RoiCalculator() {
  const [faturamento, setFaturamento] = useState<number>(50000);
  const [investimento, setInvestimento] = useState<number>(5000);
  const [ticketMedio, setTicketMedio] = useState<number>(500);
  const [scenario, setScenario] = useState<'conservador' | 'realista' | 'agressivo'>('realista');

  // ROI multipliers based on scenarios
  const multipliers = {
    conservador: 3.2,
    realista: 4.8,
    agressivo: 6.5,
  };

  const currentRoi = multipliers[scenario];
  const receitaGerada = investimento * currentRoi;
  const faturamentoTotal = faturamento + receitaGerada;
  const novosClientes = Math.round(receitaGerada / ticketMedio);

  // Formats to BRL currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handlePreFillContact = () => {
    // Fill values to local storage so the contact form can read it, then scroll to contact form
    localStorage.setItem(
      'pixel_roi_sim',
      JSON.stringify({
        faturamento,
        investimento,
        ticketMedio,
        scenario,
        receitaGerada,
      })
    );

    // Custom event to notify ContactForm
    window.dispatchEvent(new Event('roi_simulation_updated'));

    const contactSection = document.getElementById('contato');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-zinc-950/40 border border-white/5 rounded-3xl p-6 md:p-10 backdrop-blur-xl relative overflow-hidden shadow-2xl">
      {/* Decorative gradient glowing orb */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 relative z-10">
        {/* Sliders Area (8 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-white">
                Simulador de Escala de Faturamento
              </h3>
              <p className="text-xs text-neutral-400">
                Ajuste os valores para visualizar seu potencial de crescimento.
              </p>
            </div>
          </div>

          {/* Slider 1: Faturamento Mensal */}
          <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-400 font-medium">Faturamento Mensal Atual</span>
              <span className="text-white font-mono font-semibold text-base">
                {formatCurrency(faturamento)}
              </span>
            </div>
            <input
              type="range"
              min="5000"
              max="500000"
              step="5000"
              value={faturamento}
              onChange={(e) => setFaturamento(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
              <span>R$ 5 mil</span>
              <span>R$ 250 mil</span>
              <span>R$ 500 mil+</span>
            </div>
          </div>

          {/* Slider 2: Investimento em Mídia */}
          <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-400 font-medium">Orçamento Mensal em Anúncios</span>
              <span className="text-cyan-400 font-mono font-semibold text-base">
                {formatCurrency(investimento)}
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="100000"
              step="1000"
              value={investimento}
              onChange={(e) => setInvestimento(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
              <span>R$ 1 mil</span>
              <span>R$ 50 mil</span>
              <span>R$ 100 mil+</span>
            </div>
          </div>

          {/* Slider 3: Ticket Médio do Produto */}
          <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-400 font-medium">Ticket Médio (Preço do seu Produto/Serviço)</span>
              <span className="text-white font-mono font-semibold text-base">
                {formatCurrency(ticketMedio)}
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="10000"
              step="50"
              value={ticketMedio}
              onChange={(e) => setTicketMedio(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
              <span>R$ 50</span>
              <span>R$ 5.000</span>
              <span>R$ 10.000+</span>
            </div>
          </div>

          {/* Scenario Buttons */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Cenário de Conversão & Otimização
            </span>
            <div className="grid grid-cols-3 gap-3">
              {(['conservador', 'realista', 'agressivo'] as const).map((scen) => (
                <button
                  key={scen}
                  onClick={() => setScenario(scen)}
                  className={`py-2 px-3 rounded-lg border text-xs font-semibold capitalize transition-all cursor-pointer ${
                    scenario === scen
                      ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-sm shadow-cyan-400/10'
                      : 'bg-[#121214]/60 border-white/5 text-neutral-400 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  {scen === 'conservador' && 'Conservador (3.2x)'}
                  {scen === 'realista' && 'Realista (4.8x)'}
                  {scen === 'agressivo' && 'Agressivo (6.5x)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Area (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-zinc-900/60 border border-white/5 p-6 rounded-2xl relative overflow-hidden">
          {/* Glassmorphic border lines */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Resultado Projetado pela Pixel
              </span>
            </div>

            {/* Metric Display 1: Receita Incremental */}
            <div className="space-y-1">
              <span className="text-xs text-neutral-400 block font-medium">
                Nova Receita Mensal Estimada
              </span>
              <span className="text-4xl md:text-5xl font-grotesk font-extrabold text-white tracking-tight block">
                {formatCurrency(receitaGerada)}
              </span>
              <p className="text-xs text-cyan-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> Retorno de {currentRoi}x sobre o investimento
              </p>
            </div>

            <hr className="border-white/5" />

            {/* Breakdown details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[11px] text-neutral-400 font-medium">Novos Clientes</span>
                <span className="text-lg font-mono font-bold text-white block">
                  ~ {novosClientes} /mês
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-neutral-400 font-medium">Novo Faturamento Total</span>
                <span className="text-lg font-mono font-bold text-indigo-400 block">
                  {formatCurrency(faturamentoTotal)}
                </span>
              </div>
            </div>

            {/* Comparative Bar Chart */}
            <div className="space-y-3 mt-2 bg-white/[0.02] p-3 rounded-lg border border-white/5">
              <span className="text-[11px] font-semibold text-neutral-400 block uppercase tracking-wider">
                Comparação de Faturamento Mensal
              </span>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[10px] text-neutral-400 mb-1">
                    <span>Faturamento Atual</span>
                    <span>{formatCurrency(faturamento)}</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-neutral-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(15, Math.min(100, (faturamento / faturamentoTotal) * 100))}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-cyan-400 mb-1">
                    <span className="font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Faturamento Estimado com Pixel
                    </span>
                    <span>{formatCurrency(faturamentoTotal)}</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 rounded-full transition-all duration-500"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={handlePreFillContact}
              className="w-full py-4 px-4 bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 text-white font-extrabold rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              Garantir Plano de Escala <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-[10px] text-neutral-500 text-center block mt-2.5">
              *Estimativa com base no histórico médio auditado da agência.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
