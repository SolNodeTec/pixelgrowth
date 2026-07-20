import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, ArrowRight, CheckCircle2, AlertCircle, Building, Sparkles, Trash2 } from 'lucide-react';
import { SERVICES } from '../data';
import { ContactSubmission } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('10k-30k');
  const [message, setMessage] = useState('');

  const [simulatedMetrics, setSimulatedMetrics] = useState<any | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [loadingStep, setLoadingStep] = useState(0);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);

  // Steps shown during submission
  const loadingSteps = [
    'Analisando mercado e concorrência direta...',
    'Cruzando dados de investimento com ROI esperado...',
    'Estruturando plano de escala de tráfego personalizado...',
    'Reservando horário com nossa equipe estratégica...'
  ];

  useEffect(() => {
    // Load historical submissions from localStorage
    const saved = localStorage.getItem('pixel_contact_submissions');
    if (saved) {
      setSubmissions(JSON.parse(saved));
    }

    // Load any pre-filled ROI simulation
    checkRoiSimulation();

    // Listen for custom events when ROI Calculator updates
    const handleRoiUpdate = () => {
      checkRoiSimulation();
    };
    window.addEventListener('roi_simulation_updated', handleRoiUpdate);
    return () => window.removeEventListener('roi_simulation_updated', handleRoiUpdate);
  }, []);

  const checkRoiSimulation = () => {
    const rawSim = localStorage.getItem('pixel_roi_sim');
    if (rawSim) {
      const sim = JSON.parse(rawSim);
      setSimulatedMetrics(sim);
      setService('traffic-management');
      
      // Map ad spend to budget tiers
      if (sim.investimento < 5000) {
        setBudget('3k-5k');
      } else if (sim.investimento <= 15000) {
        setBudget('5k-15k');
      } else if (sim.investimento <= 30000) {
        setBudget('15k-30k');
      } else {
        setBudget('30k+');
      }
      
      const formatBrl = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v);
      
      setMessage(
        `Olá! Realizei a simulação na calculadora da agência. Meu faturamento atual é de ${formatBrl(sim.faturamento)}, e gostaria de investir ${formatBrl(sim.investimento)} para gerar uma nova receita estimada de ${formatBrl(sim.receitaGerada)} em meu negócio com tráfego pago de performance.`
      );
    }
  };

  const clearSimulation = () => {
    localStorage.removeItem('pixel_roi_sim');
    setSimulatedMetrics(null);
    setMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !company) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    setLoadingStep(0);

    // Multi-step loading simulator for high fidelity premium effect
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            const newSubmission: ContactSubmission = {
              id: Math.random().toString(36).substr(2, 9),
              name,
              email,
              company,
              service: SERVICES.find(s => s.id === service)?.title || service || 'Assessoria Completa',
              budget,
              message,
              createdAt: new Date().toLocaleDateString('pt-BR', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
              })
            };

            const updated = [newSubmission, ...submissions];
            setSubmissions(updated);
            localStorage.setItem('pixel_contact_submissions', JSON.stringify(updated));
            setStatus('success');
            
            // Clean inputs
            setName('');
            setEmail('');
            setCompany('');
            setService('');
            setMessage('');
            localStorage.removeItem('pixel_roi_sim');
            setSimulatedMetrics(null);
          }, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const handleDeleteSubmission = (id: string) => {
    const filtered = submissions.filter(s => s.id !== id);
    setSubmissions(filtered);
    localStorage.setItem('pixel_contact_submissions', JSON.stringify(filtered));
  };

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Visual left info card (5 cols) */}
      <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
        <div className="p-1 px-3 w-fit rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold tracking-wider uppercase">
          Contato Direto
        </div>
        <h3 className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight leading-none">
          Pronto para escalar seu faturamento?
        </h3>
        <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
          Preencha o formulário para agendar uma reunião de diagnóstico gratuita de 30 minutos com nossos estrategistas seniores. Analisaremos seus números e criaremos seu plano personalizado de tração.
        </p>

        <div className="space-y-4 pt-4 border-t border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-neutral-400">
              <Mail className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 block font-semibold uppercase">E-mail Corporativo</span>
              <a href="mailto:parcerias@pixelgrowth.com" className="text-sm font-medium text-white hover:text-cyan-400 transition-colors">
                parcerias@pixelgrowth.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-neutral-400">
              <Phone className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 block font-semibold uppercase">WhatsApp Direct</span>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="text-sm font-medium text-white hover:text-cyan-400 transition-colors">
                +55 (11) 99999-9999
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-neutral-400">
              <Calendar className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 block font-semibold uppercase">Horário de Operação</span>
              <span className="text-sm font-medium text-neutral-300">
                Segunda a Sexta • 09:00 às 19:00 (UTC-3)
              </span>
            </div>
          </div>
        </div>

        {/* Small live badge representing real-time available spots */}
        <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          <span className="text-xs text-neutral-300">
            Apenas <strong className="text-cyan-400">3 vagas</strong> disponíveis para novos parceiros este mês.
          </span>
        </div>
      </div>

      {/* Main interactive form card (7 cols) */}
      <div className="lg:col-span-7 bg-zinc-950/50 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-xl relative shadow-2xl">
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

        <AnimatePresence mode="wait">
          {status === 'loading' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center text-center space-y-6"
            >
              {/* Spinner */}
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-500/10" />
                <div className="absolute inset-0 rounded-full border-2 border-t-cyan-400 animate-spin" />
              </div>
              <div className="space-y-2">
                <p className="text-cyan-400 font-mono font-semibold tracking-wider text-xs uppercase">
                  Agendando Estratégia
                </p>
                <h4 className="font-display font-bold text-lg text-white">
                  Processando Diagnóstico Corporativo
                </h4>
                <p className="text-neutral-400 text-sm max-w-sm mx-auto h-12 flex items-center justify-center">
                  {loadingSteps[loadingStep]}
                </p>
              </div>
            </motion.div>
          ) : status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-8 text-center space-y-6"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="font-display font-bold text-2xl text-white">
                  Diagnóstico Solicitado com Sucesso!
                </h4>
                <p className="text-neutral-300 text-sm max-w-md mx-auto">
                  Entraremos em contato via e-mail e WhatsApp nas próximas <strong className="text-cyan-400">2 horas úteis</strong> para confirmar o link de acesso da nossa sala no Google Meet.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900 border border-white/5 max-w-xs mx-auto text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Atendimento Privado:</span>
                  <span className="text-white font-mono font-bold"># {Math.floor(1000 + Math.random() * 9000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Tempo de Resposta:</span>
                  <span className="text-cyan-400 font-semibold">Instante</span>
                </div>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-2.5 bg-white text-black font-semibold rounded-lg text-xs hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Voltar ao Formulário
              </button>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              {/* ROI Pre-filled feedback */}
              {simulatedMetrics && (
                <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 flex items-start justify-between gap-3 text-xs">
                  <div className="flex gap-2.5">
                    <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white font-semibold">Simulação de ROI Aplicada!</p>
                      <p className="text-neutral-400">
                        Os dados da calculadora foram vinculados ao seu contato.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearSimulation}
                    className="text-[10px] text-rose-400 hover:underline font-semibold cursor-pointer shrink-0"
                  >
                    Remover
                  </button>
                </div>
              )}

              {/* Grid 1: Nome e E-mail */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                    Seu Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Guilherme Silva"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-900 border border-white/5 rounded-xl text-sm text-white placeholder-neutral-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                    E-mail de Trabalho
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ex: nome@empresa.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-900 border border-white/5 rounded-xl text-sm text-white placeholder-neutral-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Grid 2: Empresa e Especialidade */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                    Nome da Empresa
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="ex: Kora SaaS"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-white/5 rounded-xl text-sm text-white placeholder-neutral-500 focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                    <Building className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3.5" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                    Qual o seu foco principal?
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-900 border border-white/5 rounded-xl text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Selecione um serviço principal...</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                    <option value="completo">Assessoria Multicanal Completa</option>
                  </select>
                </div>
              </div>

              {/* Budget radio/pill selector */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                  Orçamento de Anúncios Disponível (Mensal)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { value: '3k-5k', label: 'R$ 3k a R$ 5k' },
                    { value: '5k-15k', label: 'R$ 5k a R$ 15k' },
                    { value: '15k-30k', label: 'R$ 15k a R$ 30k' },
                    { value: '30k+', label: 'Acima de R$ 30k' }
                  ].map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      onClick={() => setBudget(b.value)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        budget === b.value
                          ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400'
                          : 'bg-zinc-900 border-white/5 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                  Detalhes adicionais (opcional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Conte um pouco sobre sua operação comercial e objetivos..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-900 border border-white/5 rounded-xl text-sm text-white placeholder-neutral-500 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                />
              </div>

              {status === 'error' && (
                <div className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/15 text-rose-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Por favor, preencha todos os campos obrigatórios (*).</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 text-white font-extrabold rounded-xl text-sm shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                Garantir Meu Diagnóstico Gratuito <ArrowRight className="w-4 h-4" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Live scheduled list of diagnostic sessions for high conversion urgency and social proof */}
        {submissions.length > 0 && (
          <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
            <h5 className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Seus Agendamentos de Análise
            </h5>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
              {submissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-3 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-between text-xs gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="text-white font-bold">{sub.company}</p>
                    <p className="text-neutral-400">
                      Foco: {sub.service} • Orçamento: <strong className="text-cyan-400">{sub.budget}</strong>
                    </p>
                    <p className="text-[10px] text-neutral-500 font-mono">Solicitado em {sub.createdAt}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteSubmission(sub.id)}
                    className="p-1.5 text-neutral-500 hover:text-rose-400 rounded-lg hover:bg-white/5 transition-all"
                    title="Remover Agendamento"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
