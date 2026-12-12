// Translations
const translations = {
    en: {
        "meta.title": "Adenir Souza | Senior .NET Engineer",
        "nav.home": "Home",
        "nav.about": "About",
        "nav.projects": "Projects",
        "nav.skills": "Skills",
        "nav.experience": "Experience",
        "nav.contact": "Contact",
        "hero.greeting": "Hello, I am",
        "hero.role": "Senior .NET Engineer",
        "hero.bio": "Senior .NET Engineer with 9 years of experience building scalable systems with C#, ASP.NET Core, AWS, SQL Server, and React.",
        "hero.cta-experience": "View Experience",
        "hero.cta-contact": "Contact",
        "about.title": "About Me",
        "about.p1": "Senior .NET Engineer with 9 years of experience building systems with C#, ASP.NET Core, AWS (Amazon Web Services), and SQL Server, mostly in banking, credit cards, foreign exchange, loyalty, and logistics.",
        "about.achievements_title": "Key highlights:",
        "about.achievements_item1": "Built serverless services on AWS Lambda and REST APIs for new credit card products, and integrated anti-fraud systems into critical cash-in operations.",
        "about.achievements_item2": "Migrated legacy VB.NET monolithic applications to microservices on AWS Lambda for foreign exchange operations, and worked on a cloud migration from Azure to AWS keeping products stable.",
        "about.achievements_item3": "Optimized complex SQL Server queries and stored procedures, cutting execution time by about 70%.",
        "about.achievements_item4": "Delivered around 40% operational efficiency gain in logistics delivery routes through custom route optimization algorithms.",
        "about.p2": "I work full stack with .NET Core and React, have collaborated with teams in North America and India, and use AI-assisted development daily (GitHub Copilot, Cursor, Claude, ChatGPT).",
        "about.p3": "Let's talk about how I can contribute to your upcoming projects. Get in touch!",
        "about.education": "Education",
        "about.degree": "Bachelor's in Computer Science",
        "about.university": "Federal University of Alfenas (Unifal-MG) · 2011 – 2018",
        "about.languages_title": "Languages",
        "about.lang_pt": "Portuguese: Native",
        "about.lang_en": "English: Upper-Intermediate",
        "projects.title": "Featured Projects",
        "projects.p1.title": "Gerenciador Maçônico",
        "projects.p1.desc": "The complete and modern solution for managing your Lodge. Simplify the administration of the Treasury and Chancellery, track brothers' attendance, manage payments, and keep all Masonic history secure and accessible in one place.",
        "projects.p1.tag1": "Lodge",
        "projects.p1.tag2": "Management",
        "projects.p2.title": "THF-3D",
        "projects.p2.desc": "A complete product for 3D printing management, built to streamline the workflow of makers and 3D printing businesses. Includes features for generating accurate quotes, as well as tracking sales and managing customer orders.",
        "projects.p2.tag1": "3D Printing",
        "projects.p2.tag2": "Quotes",
        "projects.p2.tag3": "Sales & Orders",
        "projects.p3.title": "Band Way",
        "projects.p3.desc": "Manage your band with harmony. Organize rehearsals, centralize repertoires, track finances, and plan your shows in a single place, without distractions.",
        "projects.p3.tag1": "Musicians",
        "projects.p3.tag2": "Shows",
        "projects.p3.tag3": "Schedule",
        "projects.link.access": "Access",
        "skills.title": "Technical Skills",
        "skills.backend": "Backend & .NET",
        "skills.frontend": "Frontend & Mobile",
        "skills.devops": "Cloud & DevOps",
        "skills.database": "Databases",
        "skills.query_opt": "Query Optimization",
        "skills.architecture": "Architecture & APIs",
        "skills.microservices": "Microservices",
        "skills.rest_apis": "REST APIs",
        "skills.ai": "AI-Assisted Development",
        "experience.title": "Professional Experience",
        "exp.fullstack_engineer": "Full Stack Engineer",
        "exp.fullstack": "Full Stack Developer",
        "exp.se_consultant": "Software Engineering Consultant",
        "exp.achievements": "Achievements",
        "exp.frenet.period": "Jun 2026 – Present",
        "exp.frenet.item1": "Work across all layers of a platform that connects online stores to several carriers and quotes shipping automatically.",
        "exp.frenet.item2": "Build features in C# and .NET that let store owners offer their customers the best delivery option.",
        "exp.frenet.item3": "Take part in technical discovery with the team before development.",
        "exp.frenet.ach1": "Work end to end on a logistics product for e-commerce, from technical discovery to delivery.",
        "exp.deal.period": "Sep 2021 – May 2026",
        "exp.deal.intro": "Worked as a software consultant, allocated to one client at a time on financial, loyalty, and legal systems.",
        "exp.deal.bmp.item1": "Built serverless services on AWS Lambda and REST APIs in .NET for new credit card products, took part in the architecture definition, and integrated anti-fraud systems into critical cash-in operations.",
        "exp.deal.ouribank.item1": "Migrated legacy VB.NET monolithic applications to microservices on AWS Lambda for foreign exchange (eFX) operations, building and maintaining workers and APIs.",
        "exp.deal.bs2.item1": "Developed on the core banking system (payments, bank slips, remittances, and compliance) with .NET Framework, .NET Core, SQL Server, and Razor, optimized queries and stored procedures, and took part in implementing CI/CD in Azure DevOps.",
        "exp.deal.vertem.item1": "Worked on the migration from Azure to AWS while keeping loyalty and cashback products stable, and maintained, refactored, and built new features with .NET Core, React, and SQL Server across three allocations.",
        "exp.deal.rioapps.item1": "Built API integrations to sync Microsoft Outlook calendars with legal management platforms, with daily technical alignment with teams in North America and India.",
        "exp.deal.ach1": "Delivered new credit card products on a serverless foundation on AWS.",
        "exp.deal.ach2": "Kept loyalty and cashback products stable during the Azure to AWS migration.",
        "exp.deal.ach3": "Contributed to more efficient, higher-quality delivery on the core banking system with automated CI/CD.",
        "exp.brasil-risk.period": "Apr 2019 – Aug 2021",
        "exp.brasil-risk.item1": "Built end-to-end logistics monitoring solutions with C# and ASP.NET on the backend and JavaScript, jQuery, HTML5, and CSS3 on the frontend.",
        "exp.brasil-risk.item2": "Optimized complex SQL Server queries and database structures.",
        "exp.brasil-risk.item3": "Improved scalability and performance through backend refactoring and database tuning.",
        "exp.brasil-risk.item4": "Modernized corporate systems by refactoring legacy code and improving UX.",
        "exp.brasil-risk.ach1": "Cut the execution time of complex SQL queries by about 70%.",
        "exp.ats.title": "ATS Consulting (self-employed)",
        "exp.ats.period": "Apr 2018 – Apr 2019",
        "exp.ats.item1": "Built custom applications for banking and real estate clients with C# (.NET Core), JavaScript, and PHP.",
        "exp.ats.item2": "Ran feature planning, UX analysis, and the restructuring of legacy systems together with each client.",
        "exp.ats.concrelongo": "Built the Concrete Management System end to end, from design to deployment, including logistics route optimization algorithms.",
        "exp.ats.meanas": "Built mobile apps and backend services with React Native and Node.js, and provided architecture consulting for .NET Core with AngularJS integration.",
        "exp.ats.ach1": "Delivered around 40% operational efficiency gain in Concrelongo's delivery routes with the system built.",
        "exp.past.title": "Past Professional Experiences",
        "exp.past.subtitle": "Web & Front End Development",
        "exp.past.period": "Jan 2016 – Mar 2018",
        "exp.past.item1": "Web Developer at Unidesk Consultoria e Informática · Oct 2017 – Mar 2018",
        "exp.past.item2": "Front End Developer at SearchOnMath · Jun 2017 – Oct 2017",
        "exp.past.item3": "Web Developer at the Federal University of Alfenas (NTI) · Jan 2016 – Apr 2016",
        "contact.title": "Contact",
        "contact.subtitle": "Get in touch using the links below:",
        "footer.copyright": "© 2026 Adenir Teixeira de Souza. All rights reserved."
    },
    pt: {
        "meta.title": "Adenir Souza | Engenheiro .NET Sênior",
        "nav.home": "Início",
        "nav.about": "Sobre",
        "nav.projects": "Projetos",
        "nav.skills": "Habilidades",
        "nav.experience": "Experiência",
        "nav.contact": "Contato",
        "hero.greeting": "Olá, eu sou",
        "hero.role": "Engenheiro .NET Sênior",
        "hero.bio": "Engenheiro .NET Sênior com 9 anos de experiência construindo sistemas escaláveis com C#, ASP.NET Core, AWS, SQL Server e React.",
        "hero.cta-experience": "Ver Experiência",
        "hero.cta-contact": "Contato",
        "about.title": "Sobre Mim",
        "about.p1": "Engenheiro .NET Sênior com 9 anos de experiência construindo sistemas com C#, ASP.NET Core, AWS (Amazon Web Services) e SQL Server, atuando principalmente nos setores bancário, cartões de crédito, câmbio, fidelidade e logística.",
        "about.achievements_title": "Principais destaques:",
        "about.achievements_item1": "Construção de serviços serverless na AWS Lambda e APIs REST para novos produtos de cartão de crédito, além da integração de sistemas antifraude em operações críticas de cash-in.",
        "about.achievements_item2": "Migração de aplicações monolíticas legadas em VB.NET para microsserviços na AWS Lambda em operações de câmbio (eFX), além de atuação em migração de nuvem do Azure para a AWS mantendo os produtos estáveis.",
        "about.achievements_item3": "Otimização de consultas complexas e stored procedures em SQL Server, reduzindo o tempo de execução em cerca de 70%.",
        "about.achievements_item4": "Entrega de cerca de 40% de ganho de eficiência operacional em rotas de entrega logística com algoritmos de otimização de rotas.",
        "about.p2": "Atuo como full stack com .NET Core e React, já colaborei com equipes na América do Norte e na Índia, e utilizo desenvolvimento assistido por IA no dia a dia (GitHub Copilot, Cursor, Claude, ChatGPT).",
        "about.p3": "Vamos conversar sobre como posso contribuir para seus próximos projetos? Entre em contato!",
        "about.education": "Formação",
        "about.degree": "Bacharel em Ciência da Computação",
        "about.university": "Universidade Federal de Alfenas (Unifal-MG) · 2011 – 2018",
        "about.languages_title": "Idiomas",
        "about.lang_pt": "Português: Nativo",
        "about.lang_en": "Inglês: Intermediário-Avançado",
        "projects.title": "Projetos em Destaque",
        "projects.p1.title": "Gerenciador Maçônico",
        "projects.p1.desc": "A solução completa e moderna para a gestão da sua Loja. Simplifique a administração da Tesouraria e Chancelaria, acompanhe a frequência dos irmãos, gerencie pagamentos e tenha todo o histórico maçônico de forma segura e acessível em um só lugar.",
        "projects.p1.tag1": "Loja",
        "projects.p1.tag2": "Gestão",
        "projects.p2.title": "THF-3D",
        "projects.p2.desc": "Produto completo para gestão de impressão 3D, desenvolvido para simplificar a rotina de quem produz e vende peças sob demanda. Conta com funcionalidades para elaboração de orçamentos precisos, controle de vendas e acompanhamento de encomendas.",
        "projects.p2.tag1": "Impressão 3D",
        "projects.p2.tag2": "Orçamentos",
        "projects.p2.tag3": "Vendas e Encomendas",
        "projects.p3.title": "Band Way",
        "projects.p3.desc": "Gerencie sua banda com harmonia. Organize ensaios, centralize repertórios, controle finanças e planeje seus shows em um único lugar, sem distrações.",
        "projects.p3.tag1": "Músicos",
        "projects.p3.tag2": "Shows",
        "projects.p3.tag3": "Agenda",
        "projects.link.access": "Acessar",
        "skills.title": "Habilidades Técnicas",
        "skills.backend": "Backend & .NET",
        "skills.frontend": "Frontend & Mobile",
        "skills.devops": "Cloud & DevOps",
        "skills.database": "Banco de Dados",
        "skills.query_opt": "Otimização de Queries",
        "skills.architecture": "Arquitetura & APIs",
        "skills.microservices": "Microsserviços",
        "skills.rest_apis": "APIs REST",
        "skills.ai": "Desenvolvimento com IA",
        "experience.title": "Experiência Profissional",
        "exp.fullstack_engineer": "Engenheiro Full Stack",
        "exp.fullstack": "Desenvolvedor Full Stack",
        "exp.se_consultant": "Consultor em Engenharia de Software",
        "exp.achievements": "Conquistas",
        "exp.frenet.period": "Jun 2026 – Atual",
        "exp.frenet.item1": "Atuação em todas as camadas de uma plataforma que conecta lojas virtuais a diversas transportadoras e realiza cotações de frete automaticamente.",
        "exp.frenet.item2": "Construção de funcionalidades em C# e .NET que permitem aos lojistas oferecerem a melhor opção de entrega aos seus clientes.",
        "exp.frenet.item3": "Participação ativa no discovery técnico com o time antes do desenvolvimento.",
        "exp.frenet.ach1": "Atuação de ponta a ponta em um produto de logística para e-commerce, do discovery técnico à entrega.",
        "exp.deal.period": "Set 2021 – Mai 2026",
        "exp.deal.intro": "Atuação como consultor de software, alocado em um cliente por vez em sistemas financeiros, de fidelidade e jurídicos.",
        "exp.deal.bmp.item1": "Construção de serviços serverless na AWS Lambda e APIs REST em .NET para novos produtos de cartão de crédito, participação na definição de arquitetura e integração de sistemas antifraude em operações críticas de cash-in.",
        "exp.deal.ouribank.item1": "Migração de aplicações monolíticas legadas em VB.NET para microsserviços na AWS Lambda para operações de câmbio (eFX), criando e mantendo workers e APIs.",
        "exp.deal.bs2.item1": "Desenvolvimento no core bancário (pagamentos, boletos, remessas e compliance) com .NET Framework, .NET Core, SQL Server e Razor, otimização de consultas e stored procedures, e participação na implementação de CI/CD no Azure DevOps.",
        "exp.deal.vertem.item1": "Atuação na migração do Azure para a AWS mantendo produtos de fidelidade e cashback estáveis, além de manutenção, refatoração e criação de novas funcionalidades com .NET Core, React e SQL Server ao longo de três alocações.",
        "exp.deal.rioapps.item1": "Construção de integrações via API para sincronizar agendas do Microsoft Outlook com plataformas de gestão jurídica, com alinhamentos técnicos diários junto a equipes na América do Norte e na Índia.",
        "exp.deal.ach1": "Entrega de novos produtos de cartão de crédito sobre uma base serverless na AWS.",
        "exp.deal.ach2": "Estabilidade preservada nos produtos de fidelidade e cashback durante a migração do Azure para a AWS.",
        "exp.deal.ach3": "Contribuição para entregas mais eficientes e com maior qualidade no core bancário por meio de CI/CD automatizado.",
        "exp.brasil-risk.period": "Abr 2019 – Ago 2021",
        "exp.brasil-risk.item1": "Desenvolvimento ponta a ponta de soluções de monitoramento logístico com C# e ASP.NET no backend e JavaScript, jQuery, HTML5 e CSS3 no frontend.",
        "exp.brasil-risk.item2": "Otimização de consultas complexas em SQL Server e estruturas de banco de dados.",
        "exp.brasil-risk.item3": "Melhoria de escalabilidade e performance por meio de refatoração de backend e tuning de banco de dados.",
        "exp.brasil-risk.item4": "Modernização de sistemas corporativos com refatoração de código legado e melhorias de UX.",
        "exp.brasil-risk.ach1": "Redução de cerca de 70% no tempo de execução de consultas SQL complexas.",
        "exp.ats.title": "ATS Consulting (Autônomo)",
        "exp.ats.period": "Abr 2018 – Abr 2019",
        "exp.ats.item1": "Construção de aplicações sob medida para clientes dos setores bancário e imobiliário com C# (.NET Core), JavaScript e PHP.",
        "exp.ats.item2": "Planejamento de funcionalidades, análise de UX e reestruturação de sistemas legados em conjunto com cada cliente.",
        "exp.ats.concrelongo": "Construção de ponta a ponta do Sistema de Gestão de Concreto, do design à implantação, incluindo algoritmos de otimização de rotas logísticas.",
        "exp.ats.meanas": "Desenvolvimento de aplicativos móveis e serviços de backend com React Native e Node.js, além de consultoria de arquitetura para integração de .NET Core com AngularJS.",
        "exp.ats.ach1": "Entrega de cerca de 40% de ganho de eficiência operacional nas rotas de entrega da Concrelongo com o sistema desenvolvido.",
        "exp.past.title": "Experiências Profissionais Anteriores",
        "exp.past.subtitle": "Desenvolvimento Web & Front End",
        "exp.past.period": "Jan 2016 – Mar 2018",
        "exp.past.item1": "Desenvolvedor Web na Unidesk Consultoria e Informática · Out 2017 – Mar 2018",
        "exp.past.item2": "Desenvolvedor Front End na SearchOnMath · Jun 2017 – Out 2017",
        "exp.past.item3": "Desenvolvedor Web na Universidade Federal de Alfenas (NTI) · Jan 2016 – Abr 2016",
        "contact.title": "Contato",
        "contact.subtitle": "Entre em contato utilizando os links abaixo:",
        "footer.copyright": "© 2026 Adenir Teixeira de Souza. Todos os direitos reservados."
    }
};

// Current language (default: English)
let currentLang = 'en';

// Function to translate page
function translatePage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;

    // Update HTML lang and document title
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    if (translations[lang]["meta.title"]) {
        document.title = translations[lang]["meta.title"];
    }

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Save language preference
    localStorage.setItem('preferredLanguage', lang);
}

// Language button event listeners
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    translatePage(savedLang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            translatePage(lang);
        });
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Active nav link highlight on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (current && item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Scroll Reveal Animation using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

// Add 'hidden' class to all elements that should animate in, then observe them
document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.section-title, .about-text, .stat-item, .skill-category-card, .project-card, .contact p, .social-btn');
    hiddenElements.forEach((el) => {
        el.classList.add('hidden');
        observer.observe(el);
    });
});
