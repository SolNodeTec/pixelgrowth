import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RoiCalculator from './components/RoiCalculator';
import ServiceCard from './components/ServiceCard';
import FaqAccordion from './components/FaqAccordion';
import ContactForm from './components/ContactForm';
import CaseDetails from './components/CaseDetails';
import { SERVICES, CLIENTS, METRICS, FAQS, TEAM } from './data';
import { Service } from './types';
import { 
  ArrowRight, 
  Sparkles, 
  Check, 
  ChevronRight, 
  TrendingUp, 
  Target, 
  Award, 
  Zap, 
  X, 
  Plus,
  Play,
  Github,
  Linkedin,
  HelpCircle,
  Globe,
  LineChart,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [heroTimer, setHeroTimer] = useState(0);

  // Simple interval to cycle some micro-states in the Hero diagram for extra visual life
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroTimer((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-neutral-100 relative overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-300">
      
      {/* Decorative Grid and Lighting */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none z-0" />
      <div className="absolute top-0 left-0 right-0 h-[800px] radial-glow pointer-events-none z-0" />
      <div className="absolute top-[800px] right-0 w-full h-[600px] radial-glow-cyan pointer-events-none z-0" />
      <div className="absolute top-[1800px] left-0 w-full h-[600px] radial-glow-purple pointer-events-none z-0" />

      {/* Header / Navigation */}
      <Header />

      {/* 1. HERO SECTION */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
            {/* Visual top announcement tag */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-md text-xs text-neutral-300"
            >
              <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>Escala e Performance Comercial Garantida</span>
              <ChevronRight className="w-3 h-3 text-neutral-500" />
            </motion.div>

            {/* Title / Heading */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-none"
              >
                Tráfego Pago, Design e Marketing{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                  de Elite.
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-neutral-400 text-base md:text-lg max-w-xl leading-relaxed"
              >
                Não compre apenas cliques. Desenvolva uma máquina ultra-previsível de aquisição de clientes com estética inspirada na elite tecnológica (Stripe/Linear) e estratégias orientadas a faturamento real.
              </motion.p>
            </div>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => scrollToSection('calculadora')}
                className="px-6 py-4 bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 text-white font-extrabold rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                Simular Meu Faturamento <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('serviços')}
                className="px-6 py-4 bg-zinc-900 border border-white/5 hover:border-white/10 text-neutral-300 hover:text-white font-semibold rounded-xl text-sm transition-colors cursor-pointer"
              >
                Conhecer Especialidades
              </button>
            </motion.div>

            {/* Highlights bullet row */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 max-w-md text-xs md:text-sm"
            >
              <div className="space-y-1">
                <p className="font-semibold text-white">4.8x ROI</p>
                <p className="text-[10px] text-neutral-500 font-medium">Retorno Médio</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-white">100% Data</p>
                <p className="text-[10px] text-neutral-500 font-medium">Decisões Decifradas</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-white">Turnkey</p>
                <p className="text-[10px] text-neutral-500 font-medium">Estrutura Completa</p>
              </div>
            </motion.div>
          </div>

          {/* Right Hero Visual (Sleek Linear/Stripe Inspired Floating Interface Diagram) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Background glowing circle */}
            <div className="absolute w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-3xl" />

            {/* Outer Mock Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="w-full max-w-[480px] bg-zinc-950/80 border border-white/10 rounded-2xl p-4 md:p-6 shadow-2xl relative overflow-hidden backdrop-blur-md"
            >
              {/* Vercel-like Top Bar details */}
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-500/80" />
                </div>
                <span className="text-[10px] font-mono font-medium text-neutral-500">
                  PIXEL_DASHBOARD_LIVE.EXE
                </span>
                <span className="text-[10px] bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 px-2 py-0.5 rounded-full font-mono font-bold animate-pulse">
                  ONLINE
                </span>
              </div>

              {/* Main Simulated Metrics Card */}
              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1 relative">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 block tracking-widest">
                    Receita Gerada em Campanhas
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-grotesk font-extrabold text-white tracking-tight">
                      R$ 4.852.190
                    </span>
                    <span className="text-xs bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded flex items-center gap-0.5 font-mono">
                      + 340% <TrendingUp className="w-3 h-3" />
                    </span>
                  </div>

                  {/* SVG Line Chart representing growth curve (extremely crisp vector) */}
                  <div className="h-16 w-full pt-4 relative overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,25 Q15,22 30,12 T60,18 T90,3 L100,2"
                        fill="none"
                        stroke="url(#chart-grad)"
                        strokeWidth="3"
                        className="opacity-30"
                      />
                      <motion.path
                        d="M0,25 Q15,22 30,12 T60,18 T90,3 L100,2"
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: 'easeOut' }}
                      />
                      <path
                        d="M0,25 Q15,22 30,12 T60,18 T90,3 L100,2 L100,30 L0,30 Z"
                        fill="url(#chart-grad)"
                      />
                    </svg>
                  </div>
                </div>

                {/* Sub row showing split stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[9px] uppercase font-bold text-neutral-500 block">ROI Médio Realizado</span>
                    <span className="text-xl font-grotesk font-extrabold text-indigo-400">4.8x</span>
                    <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: '80%' }} />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[9px] uppercase font-bold text-neutral-500 block">Custo Por Lead (CPL)</span>
                    <span className="text-xl font-grotesk font-extrabold text-cyan-400">- 46.2%</span>
                    <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                </div>

                {/* Simulated live feeds showing optimizations */}
                <div className="p-3 bg-[#0d0d0f] rounded-xl border border-white/5 space-y-2">
                  <span className="text-[9px] uppercase font-bold text-neutral-500 block tracking-widest">
                    Otimização de Lances em Tempo Real
                  </span>
                  
                  <div className="space-y-1.5 font-mono text-[10px]">
                    <div className="flex justify-between items-center text-neutral-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" /> Google Ads Bid
                      </span>
                      <span className="text-violet-400">Otimizado para Conversão</span>
                    </div>
                    <div className="flex justify-between items-center text-neutral-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Meta CBO Engine
                      </span>
                      <span className="text-cyan-400">Escalando Criativo Vencedor</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating aesthetic card overlay (Social Media Integration check) */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -bottom-4 -right-4 bg-zinc-900 border border-white/10 p-3.5 rounded-xl shadow-2xl flex items-center gap-3"
              >
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white leading-none">Público Semelhante</p>
                  <p className="text-[9px] text-neutral-400 mt-0.5">Criado via API de Conversões</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. CLIENTS ROW (Logos Sliders) */}
      <section id="clientes" className="relative py-12 border-y border-white/5 bg-zinc-950/20 backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-neutral-500 mb-8">
            Empresas escaladas e transformadas por nossa equipe estratégica
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-items-center opacity-70">
            {CLIENTS.map((c) => (
              <div 
                key={c.id} 
                className="group flex flex-col items-center justify-center p-3 text-center rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-transparent hover:border-white/5 transition-all w-full cursor-default"
              >
                <span className="text-white font-display font-bold text-sm md:text-base tracking-tight group-hover:text-cyan-400 transition-colors">
                  {c.name}
                </span>
                <span className="text-[9px] text-neutral-500 uppercase tracking-widest block mt-0.5 group-hover:text-neutral-400 transition-colors">
                  {c.industry}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="serviços" className="relative py-20 md:py-28 px-6 z-10 max-w-7xl mx-auto text-center space-y-16">
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="p-1 px-3 w-fit mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold tracking-wider uppercase">
            Nosso Escopo de Elite
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-none">
            Especialidades que aceleram faturamento orgânico e pago
          </h2>
          <p className="text-neutral-400 text-sm md:text-base">
            Abordagem unificada, conectando os pilares cruciais que sua empresa precisa para se destacar esteticamente e faturar múltiplos milhões.
          </p>
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              index={index} 
              onSelect={(s) => setSelectedService(s)}
            />
          ))}
        </div>
      </section>

      {/* 4. CASES SECTION (Success Cases switcher) */}
      <section id="cases" className="relative py-20 md:py-28 px-6 z-10 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="p-1 px-3 w-fit mx-auto rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold tracking-wider uppercase">
            Estudos de Sucesso
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-none">
            Resultados práticos de quem confiou na Pixel Growth
          </h2>
          <p className="text-neutral-400 text-sm md:text-base">
            Explore narrativas completas detalhando o desafio comercial de nossos parceiros e a engenharia estratégica aplicada para gerar retornos consistentes.
          </p>
        </div>

        <CaseDetails />
      </section>

      {/* 5. RESULTS & METRICS SECTION */}
      <section id="resultados" className="relative py-20 px-6 z-10 border-y border-white/5 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Explanatory side */}
            <div className="lg:col-span-4 space-y-5 text-left">
              <span className="text-xs font-bold uppercase text-cyan-400 tracking-wider">
                Auditoria de Resultados
              </span>
              <h3 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight leading-none">
                Estatísticas provadas por dados, não promessas.
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Nossa premissa é a responsabilidade técnica corporativa. Acreditamos que o faturamento de nossos parceiros é o único scorecard real de relevância.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => scrollToSection('contato')}
                  className="px-5 py-3 rounded-xl bg-white/5 border border-white/5 text-xs text-white hover:bg-white/10 transition-colors inline-flex items-center gap-2 cursor-pointer font-semibold"
                >
                  Conhecer Nossa Auditoria <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Big bold metrics grids */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {METRICS.map((m, i) => (
                <div 
                  key={i}
                  className="p-6 rounded-2xl bg-zinc-950/60 border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between space-y-4"
                >
                  <span className="font-grotesk font-extrabold text-4xl sm:text-5xl text-white block tracking-tight">
                    {m.value}
                  </span>
                  <div className="space-y-1">
                    <span className="font-semibold text-sm text-cyan-400 block">
                      {m.label}
                    </span>
                    <span className="text-xs text-neutral-500 block leading-relaxed">
                      {m.subtext}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 6. CALCULATOR SECTION */}
      <section id="calculadora" className="relative py-20 md:py-28 px-6 z-10 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="p-1 px-3 w-fit mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold tracking-wider uppercase">
            Simulador de Crescimento
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-none">
            Estime seu ROI e capacidade de escala
          </h2>
          <p className="text-neutral-400 text-sm md:text-base">
            Insira os dados atuais da sua operação para prever a receita incremental gerada por funis de tráfego estruturados pela Pixel Growth.
          </p>
        </div>

        <RoiCalculator />
      </section>

      {/* 7. TEAM SECTION */}
      <section id="equipe" className="relative py-20 md:py-28 px-6 z-10 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="p-1 px-3 w-fit mx-auto rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-wider uppercase">
            Mentes Especialistas
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-none">
            Estrategistas prontos para elevar sua marca
          </h2>
          <p className="text-neutral-400 text-sm md:text-base">
            Equipe formada por profissionais seniores experientes em escalar operações de tráfego pago, desenvolvimento e branding corporativo.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-5 rounded-2xl bg-zinc-950/40 border border-white/5 hover:border-white/10 transition-all flex flex-col items-center text-center group"
            >
              {/* Avatar circle wrapper */}
              <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden p-[2px] bg-gradient-to-tr from-cyan-400 via-indigo-500 to-fuchsia-500 shadow-xl">
                <img 
                  src={member.avatarUrl} 
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>

              <div className="space-y-1 mb-4">
                <h4 className="font-display font-semibold text-lg text-white group-hover:text-cyan-400 transition-colors">
                  {member.name}
                </h4>
                <p className="text-xs text-neutral-400 font-medium">{member.role}</p>
                <p className="text-[10px] text-cyan-400 font-semibold">{member.specialty}</p>
              </div>

              {/* Social icons */}
              <div className="flex gap-2.5 pt-3 border-t border-white/5 w-full justify-center">
                <a href={member.linkedin} className="text-neutral-500 hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                {member.github && (
                  <a href={member.github} className="text-neutral-500 hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="relative py-20 md:py-28 px-6 z-10 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="p-1 px-3 w-fit mx-auto rounded-full bg-white/5 border border-white/5 text-neutral-300 text-xs font-semibold tracking-wider uppercase">
            Dúvidas Frequentes
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-none">
            Esclarecimentos Técnicos e Comerciais
          </h2>
          <p className="text-neutral-400 text-sm md:text-base">
            Precisa de respostas sobre investimento, tempo de contrato, entrega de criativos ou relatórios de faturamento? Veja as dúvidas frequentes de nossos parceiros.
          </p>
        </div>

        <FaqAccordion faqs={FAQS} />
      </section>

      {/* 9. CONTACT SECTION */}
      <section id="contato" className="relative py-20 md:py-28 px-6 z-10 border-t border-white/5 bg-zinc-950/20">
        <div className="max-w-7xl mx-auto">
          <ContactForm />
        </div>
      </section>

      {/* 10. PREMIUM INTERACTIVE SERVICE DETAILED MODAL */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-zinc-950 border border-white/10 rounded-3xl p-6 md:p-8 max-w-xl w-full relative overflow-hidden z-10 shadow-2xl space-y-6"
            >
              {/* Accent colored light beam */}
              <div className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-15 bg-gradient-to-br ${selectedService.colorClass}`} />

              <div className="flex justify-between items-start relative z-10">
                <span className="text-[10px] uppercase font-extrabold tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400">
                  {selectedService.badge}
                </span>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-1.5 rounded-full border border-white/5 bg-white/[0.02] text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 relative z-10">
                <h4 className="font-display font-extrabold text-2xl text-white">
                  {selectedService.title}
                </h4>
                <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
                  {selectedService.fullDesc}
                </p>
              </div>

              {/* Detail Metrics Callout */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 relative z-10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider block">
                    Resultado Auditado
                  </span>
                  <span className="text-xs font-semibold text-neutral-300">
                    {selectedService.metricLabel}
                  </span>
                </div>
                <span className="text-2xl font-grotesk font-extrabold text-cyan-400">
                  {selectedService.metric}
                </span>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-white/5 relative z-10 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setSelectedService(null);
                    // Pre-fill selection
                    localStorage.setItem('pixel_roi_sim', JSON.stringify({
                      faturamento: 50000,
                      investimento: 5000,
                      ticketMedio: 500,
                      scenario: 'realista',
                      receitaGerada: 24000 // default mock to trigger
                    }));
                    window.dispatchEvent(new Event('roi_simulation_updated'));
                    scrollToSection('contato');
                  }}
                  className="flex-1 py-3 bg-white text-black font-extrabold rounded-xl text-xs hover:bg-neutral-200 transition-colors cursor-pointer text-center"
                >
                  Garantir Plano Gratuito
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="py-3 px-5 bg-transparent border border-white/5 text-neutral-400 hover:text-white hover:border-white/10 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Fechar Detalhes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 11. FOOTER (Rodapé) */}
      <footer className="bg-black border-t border-white/5 py-16 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Logo & Manifesto (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-400 via-violet-500 to-fuchsia-500 p-[1px]">
                <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                </div>
              </div>
              <span className="font-display font-extrabold text-lg tracking-tight bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
                PIXEL<span className="text-cyan-400">.</span>GROWTH
              </span>
            </div>
            <p className="text-xs text-neutral-500 max-w-sm leading-relaxed">
              Agência boutique focada em escala comercial integrada, unindo tráfego pago sofisticado, copywriting magnético e UX/UI design de elite no padrão Stripe/Linear.
            </p>
          </div>

          {/* Quick links sitemap (4 cols split) */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            <div>
              <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">
                Sitemap
              </h5>
              <ul className="space-y-2 text-xs text-neutral-500 font-medium">
                <li><button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer">Início</button></li>
                <li><button onClick={() => scrollToSection('serviços')} className="hover:text-white transition-colors cursor-pointer">Serviços</button></li>
                <li><button onClick={() => scrollToSection('cases')} className="hover:text-white transition-colors cursor-pointer">Cases de Sucesso</button></li>
                <li><button onClick={() => scrollToSection('calculadora')} className="hover:text-white transition-colors cursor-pointer">Calculadora ROI</button></li>
              </ul>
            </div>
            <div>
              <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">
                Assessoria
              </h5>
              <ul className="space-y-2 text-xs text-neutral-500 font-medium">
                <li><button onClick={() => scrollToSection('equipe')} className="hover:text-white transition-colors cursor-pointer">Especialistas</button></li>
                <li><button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors cursor-pointer">FAQ</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="hover:text-white transition-colors cursor-pointer">Agendar Diagnóstico</button></li>
                <li><span className="text-cyan-400 font-semibold">Parcerias Elite</span></li>
              </ul>
            </div>
          </div>

          {/* High end legal info and metrics guarantee (3 cols) */}
          <div className="md:col-span-3 space-y-4 text-xs">
            <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
              Garantia Operacional
            </h5>
            <div className="p-3 bg-[#0d0d0f] rounded-xl border border-white/5 space-y-2 text-neutral-500 font-mono text-[10px]">
              <p>✔ Criptografia SSL integrada</p>
              <p>✔ Looker Studio 100% Transparente</p>
              <p>✔ Contratos auditados juridicamente</p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-neutral-600 gap-4">
          <p>
            Pixel Growth Assessoria de Marketing LTDA. CNPJ: 00.000.000/0001-00 • Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <span className="hover:text-neutral-400 transition-colors cursor-pointer">Políticas de Privacidade</span>
            <span>•</span>
            <span className="hover:text-neutral-400 transition-colors cursor-pointer">Termos de Serviço</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
