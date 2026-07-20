import { Service, Client, Metric, CaseStudy, TeamMember, FAQItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'digital-marketing',
    title: 'Marketing Digital de Performance',
    shortDesc: 'Estratégias de funil completo, unindo dados de ponta e criatividade para dominar mercados competitivos.',
    fullDesc: 'Criamos e executamos planos de marketing holísticos com foco absoluto em vendas e escala de negócios. Da atração ao pós-venda, sua empresa posicionada como líder.',
    iconName: 'Sparkles',
    badge: 'Funil Completo',
    metric: '+185%',
    metricLabel: 'Taxa de Conversão Média',
    colorClass: 'from-violet-500 via-indigo-500 to-cyan-500'
  },
  {
    id: 'traffic-management',
    title: 'Gestão de Tráfego Pago',
    shortDesc: 'Campanhas hiper-segmentadas de alta conversão no Meta Ads, Google Ads, LinkedIn Ads e TikTok Ads.',
    fullDesc: 'Não compramos apenas cliques, compramos faturamento. Otimização contínua com IA e dashboards em tempo real para extrair o máximo de ROI de cada real investido.',
    iconName: 'TrendingUp',
    badge: 'ROI Absoluto',
    metric: '4.8x',
    metricLabel: 'ROI Médio dos Clientes',
    colorClass: 'from-cyan-400 via-teal-400 to-indigo-500'
  },
  {
    id: 'branding',
    title: 'Branding & Identidade Visual',
    shortDesc: 'Posicionamento e design de marca de classe mundial para tornar a concorrência irrelevante.',
    fullDesc: 'Desenvolvemos identidades visuais marcantes, tom de voz, brandbook e design de experiência que conectam emocionalmente com seus clientes ideais.',
    iconName: 'Layers',
    badge: 'Design Elite',
    metric: '3.2x',
    metricLabel: 'Aumento em Brand Awareness',
    colorClass: 'from-fuchsia-500 via-pink-500 to-violet-600'
  },
  {
    id: 'seo',
    title: 'SEO de Alta Performance',
    shortDesc: 'Posicionamento orgânico no topo do Google para atrair leads qualificados sem custo por clique.',
    fullDesc: 'SEO moderno e técnico, focado em palavras-chave de intenção de compra comercial. Otimização de velocidade de site, conteúdo otimizado por IA e link building estruturado.',
    iconName: 'Search',
    badge: 'Tráfego Orgânico',
    metric: '+420k',
    metricLabel: 'Visitas Orgânicas Mensais',
    colorClass: 'from-cyan-400 via-blue-500 to-indigo-600'
  },
  {
    id: 'social-media',
    title: 'Social Media & Conteúdo',
    shortDesc: 'Gerenciamento de redes sociais com conteúdo estético que engaja, educa e converte seguidores em clientes.',
    fullDesc: 'Copywriting magnético, design refinado e vídeos no formato Reels/Shorts criados para viralizar e estruturar autoridade inabalável nas redes.',
    iconName: 'MessageSquareShare',
    badge: 'Engajamento Ativo',
    metric: '9.4%',
    metricLabel: 'Engajamento Médio',
    colorClass: 'from-amber-400 via-orange-400 to-fuchsia-500'
  },
  {
    id: 'design',
    title: 'UX/UI & Web Design Premium',
    shortDesc: 'Desenvolvimento de Landing Pages e websites com estética refinada (Stripe/Linear) focados em conversão.',
    fullDesc: 'Projetamos interfaces interativas impressionantes usando as melhores práticas de experiência do usuário. Layouts ultra rápidos, responsivos e otimizados para máxima conversão.',
    iconName: 'Component',
    badge: 'Experiência Fluida',
    metric: '<1.2s',
    metricLabel: 'Tempo de Carregamento',
    colorClass: 'from-pink-500 via-rose-500 to-indigo-500'
  }
];

export const CLIENTS: Client[] = [
  { id: '1', name: 'Veloce Logistics', logoType: 'tech', industry: 'Logística Global' },
  { id: '2', name: 'Apex Capital', logoType: 'crypto', industry: 'Fintech & Investimentos' },
  { id: '3', name: 'Kora SaaS', logoType: 'saas', industry: 'Enterprise Software' },
  { id: '4', name: 'Dune E-commerce', logoType: 'ecom', industry: 'Fashion Direct-to-Consumer' },
  { id: '5', name: 'Aether AI', logoType: 'ai', industry: 'Inteligência Artificial' },
  { id: '6', name: 'Nova Health', logoType: 'growth', industry: 'Telemedicina' }
];

export const METRICS: Metric[] = [
  { value: '+R$ 48M', label: 'Faturamento Gerado', subtext: 'De receita direta gerada em nossos clientes' },
  { value: '4.8x', label: 'ROI Médio em Tráfego', subtext: 'Retorno sobre investimento em mídia paga' },
  { value: '140+', label: 'Empresas Escaladas', subtext: 'No Brasil, EUA e Europa de diversos segmentos' },
  { value: '94.2%', label: 'Taxa de Retenção', subtext: 'Clientes que continuam conosco mês a mês' }
];

export const CASES: CaseStudy[] = [
  {
    id: 'case-saas',
    clientName: 'Apex Capital',
    category: 'Gestão de Tráfego & SEO',
    title: 'Como escalamos o CAC da Apex Fintech e multiplicamos a captação de clientes em 340%',
    description: 'A Apex Capital precisava atrair investidores de alta renda. Implementamos uma infraestrutura de rastreamento avançada, campanhas ultra-segmentadas de Google Ads para termos de intenção comercial intensa e uma esteira de conteúdo institucional altamente persuasiva.',
    metrics: [
      { value: '+340%', label: 'Captação Mensal' },
      { value: '-46%', label: 'Redução no CAC' },
      { value: '5.2x', label: 'ROI Consistente' }
    ],
    accentColor: '#06b6d4',
    imageAlt: 'Dashboard financeiro moderno com curvas de crescimento acentuadas',
    isFeatured: true
  },
  {
    id: 'case-rebranding',
    clientName: 'Kora SaaS',
    category: 'Branding & UX/UI Design',
    title: 'Transformando a identidade corporativa da Kora SaaS para atrair clientes Enterprise',
    description: 'A Kora tinha um software robusto, mas sua identidade de marca parecia defasada, dificultando vendas de tíquetes milionários. Recriamos todo o universo visual da marca, lançando um novo website responsivo no padrão Framer/Linear, com micro-interações impecáveis.',
    metrics: [
      { value: '3x', label: 'Tíquete Médio' },
      { value: '+115%', label: 'MQLs Gerados' },
      { value: '98%', label: 'Satisfação de Design' }
    ],
    accentColor: '#8b5cf6',
    imageAlt: 'Visualização da marca moderna em dispositivos móveis e desktop',
    isFeatured: false
  },
  {
    id: 'case-ecommerce',
    clientName: 'Dune E-commerce',
    category: 'Marketing Digital & Social Media',
    title: 'Como estruturamos a engrenagem de vendas orgânicas e pagas da Dune de R$2M para R$12M',
    description: 'A marca de roupas Dune dependia exclusivamente de descontos. Criamos um ecossistema integrando influenciadores qualificados, criativos dinâmicos em formato Reels de alto impacto estético e funis de remarketing personalizados via e-mail e WhatsApp automatizados.',
    metrics: [
      { value: '600%', label: 'Crescimento de Vendas' },
      { value: 'R$12M/ano', label: 'Faturamento Atingido' },
      { value: '4.1x', label: 'ROI em Anúncios' }
    ],
    accentColor: '#ec4899',
    imageAlt: 'Campanha de moda minimalista com alta taxa de engajamento social',
    isFeatured: false
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Guilherme Sampaio',
    role: 'CEO & Head de Estratégia',
    specialty: 'Marketing de Resposta Direta & Escala',
    avatarUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%238b5cf6" /><stop offset="100%" stop-color="%234f46e5" /></linearGradient></defs><rect width="100" height="100" rx="50" fill="url(%23g1)" /><circle cx="50" cy="50" r="42" fill="none" stroke="white" stroke-width="1.5" stroke-opacity="0.15" /><circle cx="50" cy="50" r="35" fill="none" stroke="white" stroke-width="1" stroke-opacity="0.1" stroke-dasharray="3,3" /><text x="50" y="59" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="28" fill="white" text-anchor="middle">GS</text><circle cx="50" cy="18" r="3" fill="%2334d399" /></svg>',
    linkedin: '#',
    github: '#'
  },
  {
    id: 'team-2',
    name: 'Bernardo Castelo',
    role: 'Head de Mídia Paga',
    specialty: 'Gestão de Tráfego de Alta Performance',
    avatarUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%2310b981" /><stop offset="100%" stop-color="%23059669" /></linearGradient></defs><rect width="100" height="100" rx="50" fill="url(%23g2)" /><circle cx="50" cy="50" r="42" fill="none" stroke="white" stroke-width="1.5" stroke-opacity="0.15" /><circle cx="50" cy="50" r="35" fill="none" stroke="white" stroke-width="1" stroke-opacity="0.1" stroke-dasharray="3,3" /><text x="50" y="59" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="28" fill="white" text-anchor="middle">BC</text><circle cx="50" cy="18" r="3" fill="%238b5cf6" /></svg>',
    linkedin: '#'
  },
  {
    id: 'team-3',
    name: 'Isadora Ramos',
    role: 'Diretora de Design & Branding',
    specialty: 'Aesthetics Premium & UX/UI Humano',
    avatarUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ec4899" /><stop offset="100%" stop-color="%23db2777" /></linearGradient></defs><rect width="100" height="100" rx="50" fill="url(%23g3)" /><circle cx="50" cy="50" r="42" fill="none" stroke="white" stroke-width="1.5" stroke-opacity="0.15" /><circle cx="50" cy="50" r="35" fill="none" stroke="white" stroke-width="1" stroke-opacity="0.1" stroke-dasharray="3,3" /><text x="50" y="59" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="28" fill="white" text-anchor="middle">IR</text><circle cx="50" cy="18" r="3" fill="%2334d399" /></svg>',
    linkedin: '#',
    github: '#'
  },
  {
    id: 'team-4',
    name: 'Thiago Nogueira',
    role: 'Head de SEO & Tech Growth',
    specialty: 'SEO Técnico & Algoritmos do Google',
    avatarUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%2306b6d4" /><stop offset="100%" stop-color="%232563eb" /></linearGradient></defs><rect width="100" height="100" rx="50" fill="url(%23g4)" /><circle cx="50" cy="50" r="42" fill="none" stroke="white" stroke-width="1.5" stroke-opacity="0.15" /><circle cx="50" cy="50" r="35" fill="none" stroke="white" stroke-width="1" stroke-opacity="0.1" stroke-dasharray="3,3" /><text x="50" y="59" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="28" fill="white" text-anchor="middle">TN</text><circle cx="50" cy="18" r="3" fill="%23f59e0b" /></svg>',
    linkedin: '#'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'Geral',
    question: 'Para quais tipos de empresas a Pixel Growth é recomendada?',
    answer: 'Atendemos empresas focadas em escala e posicionamento premium. Nossos clientes ideais são SaaS (softwares), FinTechs, E-commerces maduros, Clínicas Médicas premium e Prestadores de Serviços de alto ticket que faturam acima de R$50k/mês e querem estruturar uma máquina previsível de aquisição de clientes.'
  },
  {
    category: 'Investimento',
    question: 'Qual é o investimento mínimo mensal necessário?',
    answer: 'Para garantir a tração e o desenvolvimento de estratégias robustas de tráfego pago e funil, recomendamos um investimento mínimo em anúncios a partir de R$ 3.000/mês para mídia (paga diretamente aos canais como Meta/Google), além do fee mensal de assessoria da agência, que varia conforme o escopo.'
  },
  {
    category: 'Resultados',
    question: 'Em quanto tempo começarei a ver os resultados das campanhas?',
    answer: 'Para campanhas de Tráfego Pago (Meta/Google), os primeiros resultados, contatos e conversões começam a surgir já na primeira semana pós-lançamento. Para projetos orgânicos como SEO estrutural, o ganho consistente de relevância e tráfego qualificado de alta autoridade ocorre tipicamente entre o 3º e o 6º mês.'
  },
  {
    category: 'Contrato',
    question: 'Há um tempo mínimo de fidelidade no contrato?',
    answer: 'Trabalhamos com contratos iniciais sugeridos de 6 meses. Esse período é essencial para a fase de testes de público, coleta de dados pelo pixel, criação e maturação de funis de e-mail/CRM, e consolidação do posicionamento que garantirá retornos recorrentes e escaláveis de longo prazo.'
  },
  {
    category: 'Operação',
    question: 'Como funciona o reporte e o acompanhamento dos resultados?',
    answer: 'Transparência radical é nossa premissa fundamental. Cada cliente recebe um dashboard exclusivo em tempo real no Looker Studio, onde pode acompanhar cada centavo gasto e o retorno gerado. Além disso, realizamos reuniões de alinhamento quinzenais e reportes semanais rápidos via WhatsApp.'
  },
  {
    category: 'Serviço',
    question: 'A agência também desenvolve os criativos, textos e páginas?',
    answer: 'Sim, entregamos soluções turnkey (chave na mão). Cuidamos do design visual dos criativos, redação persuasiva (copywriting), programação e otimização das Landing Pages e o setup técnico completo de pixels, tags e APIs de conversão.'
  }
];
