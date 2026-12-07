// Conteúdo extraído do projeto Veritas (Framer), já com os dados da Morseli & Berto.
export const site = {
  name: "Morseli & Berto",
  fullName: "Morseli & Berto Advocacia",
  whatsapp: "https://wa.me/5511974400708", // WhatsApp do Dr. Valter Berto
  phone: "(11) 93392-5517",
  phoneHref: "tel:+5511933925517",
  address: "São Paulo - SP",
  instagram: "https://www.instagram.com/morselibertoadv/",
  mapsUrl:
    "https://www.google.com/maps/place/Advocacia+Morseli+Berto/@-23.5528302,-46.5469021,70m",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d304.1909302724327!2d-46.5469021!3d-23.5528302!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5f00700a9381%3A0x48d17872f689f870!2sAdvocacia%20Morseli%20Berto!5e1!3m2!1sen!2sbr!4v1796471776920!5m2!1sen!2sbr",
};

export const nav = [
  { label: "Início", href: "/#hero" },
  { label: "Sobre", href: "/#about" },
  { label: "Áreas de atuação", href: "/#practice-areas" },
  { label: "Equipe", href: "/#team" },
];

export const hero = {
  badge: "Advocacia e Assessoria Empresarial",
  title: "Sua causa, nossa prioridade",
  text: "Atendimento personalizado e segurança jurídica para você, sua família e sua empresa. Atuação em Direito Penal, Violência Doméstica, Regularização Imobiliária e Assessoria Trabalhista Empresarial.",
  cta: "Fale com um advogado",
  trust: "Avaliações de clientes",
  avatars: [
    "/images/avatar-1.png",
    "/images/avatar-2.png",
    "/images/avatar-3.png",
    "/images/avatar-4.png",
  ],
};

export const about = {
  badge: "Sobre nós",
  title: "Uma advocacia que coloca você em primeiro lugar",
  text: "Na Morseli & Berto, unimos conhecimento técnico e compromisso com cada cliente. Cada caso é tratado com atenção individual, sigilo e uma estratégia pensada para proteger o que é seu — seja você pessoa física ou empresa.",
  features: [
    { icon: "users", title: "Atendimento personalizado", text: "Seus objetivos guiam tudo o que fazemos. Primeiro ouvimos você, depois construímos uma estratégia sob medida para o seu caso." },
    { icon: "trophy", title: "Atuação técnica e estratégica", text: "Do Direito Penal à regularização de imóveis e à assessoria empresarial, cada demanda recebe análise criteriosa e segurança jurídica." },
    { icon: "chat", title: "Comunicação clara e honesta", text: "Sem juridiquês e sem surpresas. Mantemos você informado em cada etapa para que saiba sempre onde seu caso está." },
  ],
  metrics: [
    { end: 100, title: "Atendimento personalizado", text: "Cada caso recebe atenção individual e uma estratégia própria" },
    { end: 100, title: "Sigilo profissional", text: "Suas informações tratadas com total confidencialidade e ética" },
    { end: 100, title: "Foco em segurança jurídica", text: "Atuação técnica e preventiva para proteger seus direitos e seu patrimônio" },
  ],
};

export type Practice = {
  slug: string;
  order: string;
  title: string;
  description: string;
  tags: string[];
};

export const practices: Practice[] = [
  {
    slug: "direito-penal",
    order: "1 /",
    title: "Direito Penal",
    description: "Defesa técnica e estratégica em crimes em geral, no Tribunal do Júri e em todas as fases do processo, com acompanhamento desde a delegacia.",
    tags: ["Crimes em geral", "Tribunal do Júri", "Acompanhamento em delegacias", "Defesa em processos criminais"],
  },
  {
    slug: "violencia-domestica",
    order: "2 /",
    title: "Violência Doméstica",
    description: "Orientação jurídica e medidas de proteção pela Lei Maria da Penha, com acolhimento, sigilo e respeito. Você não está sozinha.",
    tags: ["Medidas protetivas", "Apoio jurídico", "Acolhimento em rede de apoio", "Direitos à moradia e trabalho"],
  },
  {
    slug: "regularizacao-imobiliaria",
    order: "3 /",
    title: "Regularização Imobiliária",
    description: "Regularize hoje, tranquilidade para sempre: atuação completa na área imobiliária, com segurança jurídica para você e seu patrimônio.",
    tags: ["Usucapião judicial e extrajudicial", "Retificação de registro de imóveis", "Desmembramento e remembramento", "Regularização de construções"],
  },
  {
    slug: "assessoria-trabalhista-empresarial",
    order: "4 /",
    title: "Assessoria Trabalhista Empresarial",
    description: "Evite problemas, proteja sua empresa e mantenha o foco no seu crescimento, com assessoria trabalhista preventiva.",
    tags: ["Contratos de trabalho", "Admissões e demissões", "Prevenção de passivos", "Adequação à CLT"],
  },
];

export const practicesSection = {
  badge: "Áreas de atuação",
  title: "Soluções jurídicas sob medida para você",
  text: "Atuamos em diferentes áreas do Direito, sempre com atendimento próximo e orientação clara. Seja qual for a sua necessidade, conte com uma equipe preparada para defender seus interesses.",
};

export const team = {
  badge: "Nossa equipe",
  title: "Conheça a equipe por trás do seu caso",
  text: "Profissionais dedicados, que acompanham cada caso de perto, com ética, sigilo e atenção a cada detalhe.",
  lawyers: [
    { name: "Dr. Valter Berto", title: "Advogado", job: "Direito Penal e Violência Doméstica", image: "/images/valter.jpg", alt: "Dr. Valter Berto, advogado da Morseli & Berto Advocacia" },
    { name: "Equipe Morseli & Berto", title: "Advocacia e Assessoria Empresarial", job: "Assessoria Trabalhista Empresarial", image: "/images/advogada.jpg", alt: "Advogada da Morseli & Berto Advocacia" },
  ],
};

// Avaliações reais do Google Maps (Advocacia Morseli Berto).
export const testimonials = {
  badge: "Depoimentos",
  title: "O que nossos clientes dizem",
  items: [
    { name: "Rodrigo Santos", stars: 5, review: "Excelente atendimento, marcado pela atenção, cordialidade e profissionalismo. Fui muito bem recebido(a), com clareza nas orientações e dedicação em cada etapa. Um serviço de advocacia que transmite confiança e segurança. Recomendo!", image: "/images/reviews/r1.jpg" },
    { name: "Pedro Rocha", stars: 5, review: "Uma experiência muito boa! Profissionais excelentes, empenhados e muito atenciosos com os clientes. Fui muito bem atendido e fiquei muito satisfeito com a experiência. Recomendo a todos e, com certeza, voltaria novamente!", image: "/images/reviews/r2.jpg" },
    { name: "Lucas Dubas", stars: 5, review: "Excelentes profissionais, Dr. Valter e Dra. Lygia muito competentes e solícitos! Gratidão. 🙏🏻", image: "/images/reviews/r4.jpg" },
    { name: "Julio Villarreal", stars: 5, review: "Profissionais extremamente atenciosos e comprometidos. Já estão me acompanhando há mais de um ano em um processo no qual sempre se mostram disponíveis para esclarecer dúvidas, traduzir termos técnicos e explicar cada etapa. Além disso, acompanham de perto todas as atualizações e me mantêm informado durante todo o processo. Recomendo muito o trabalho deles!", image: "/images/reviews/r3.jpg" },
    { name: "4YOU ADS Marketing e Performance", stars: 5, review: "Recomendo muito a Morseli Advogados! Equipe extremamente atenciosa e humanizada, que trata cada cliente com cuidado e respeito. Respondem sempre rápido, explicam tudo com clareza e acompanham cada etapa do processo de perto. Já tive vários processos com eles e sempre tive êxito. Profissionais sérios, competentes e de total confiança. Nota 10!", image: "/images/reviews/r5.jpg" },
  ],
};

export const steps = {
  badge: "Como funciona",
  title: "Do primeiro contato à solução do caso",
  text: "Simplificamos o processo para que você saiba sempre o que esperar. Veja como trabalhamos, passo a passo.",
  items: [
    { n: "1", image: "/images/step-1.jpg", title: "Fale conosco", text: "Entre em contato pelo WhatsApp ou telefone e conte a sua situação. Vamos ouvir você com atenção e entender os detalhes do seu caso." },
    { n: "2", image: "/images/step-2.jpg", title: "Análise e estratégia", text: "Analisamos o caso com atenção a documentos e prazos e traçamos a estratégia mais segura, de forma personalizada para você." },
    { n: "3", image: "/images/step-3.jpg", title: "Atuação e acompanhamento", text: "Conduzimos cada etapa, da orientação à atuação em audiências e na Justiça, mantendo você informado do início ao fim." },
  ],
};

export const faq = {
  badge: "Perguntas frequentes",
  title: "Respostas para as dúvidas mais comuns",
  text: "Sabemos que questões jurídicas podem ser difíceis de entender. Reunimos aqui as respostas para as perguntas que mais recebemos.",
  items: [
    { q: "Como saber se preciso de um advogado?", a: "Sempre que você enfrentar um problema jurídico — uma acusação, um contrato importante, um imóvel irregular, um conflito no trabalho ou uma situação de violência — vale buscar orientação. Quanto antes, mais opções de atuação." },
    { q: "Como funciona a primeira conversa?", a: "Você entra em contato pelo WhatsApp ou telefone, conta brevemente o seu caso e combinamos o melhor formato de atendimento. Os honorários são explicados com clareza e formalizados antes do início do trabalho." },
    { q: "Quanto tempo leva o meu caso?", a: "Cada caso é diferente. O prazo depende da área, da complexidade e do andamento do Judiciário. Na análise inicial, damos uma estimativa realista e acompanhamos você até o fim." },
    { q: "Vou falar diretamente com um advogado?", a: "Sim. Nosso atendimento é personalizado: você sabe com quem falar e acompanha cada etapa do seu caso de perto." },
    { q: "Quais documentos devo levar?", a: "Leve os documentos relacionados ao seu caso — contratos, notificações, intimações, boletins de ocorrência, escrituras ou matrículas de imóveis e documento de identificação. Quanto mais contexto, melhor a nossa análise." },
    { q: "Quais áreas vocês atendem?", a: "Atuamos em Direito Penal (crimes em geral, Tribunal do Júri e acompanhamento em delegacias), Violência Doméstica e Lei Maria da Penha, Regularização Imobiliária e Assessoria Trabalhista Empresarial. Para outros temas, conversamos e indicamos o melhor caminho." },
  ],
};

export const contact = {
  badge: "Contato",
  title: "Agende sua consulta",
  text: "Tem uma dúvida jurídica ou quer iniciar o seu caso? Preencha o formulário e nossa equipe entrará em contato.",
  areas: [
    "Direito Penal",
    "Tribunal do Júri",
    "Violência Doméstica",
    "Regularização Imobiliária",
    "Assessoria Trabalhista Empresarial",
    "Outro",
  ],
};

export const footer = {
  description:
    "Advocacia e Assessoria Empresarial. Segurança jurídica, atendimento personalizado e atuação estratégica para proteger o que é seu.",
};
