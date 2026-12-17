/* Traduções do site (PT · EN · ES)
 *
 * Os textos em português ficam no próprio HTML: elementos com data-i18n="chave" (conteúdo) e
 * data-i18n-attr="atributo:chave;..." (atributos). Este script lê esse português ao carregar e
 * troca pelos textos abaixo quando o idioma muda. Para editar um texto em inglês ou espanhol,
 * procure a chave aqui; para editar o português, edite o index.html.
 */
(() => {
  const root = document.documentElement;
  const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

  const dict = {
    // Textos criados pelo JavaScript (não existem no HTML)
    pt: {
      "theme.toLight": "Ativar modo claro",
      "theme.toDark": "Ativar modo escuro",
      "menu.open": "Abrir menu",
      "menu.close": "Fechar menu",
      "a11y.newTab": " (abre em nova aba)",
      "filter.one": "{n} projeto exibido: {f}",
      "filter.many": "{n} projetos exibidos: {f}",
      "carousel.slideRole": "slide",
      "carousel.slide": "{i} de {n}",
      "carousel.dot": "Mostrar {name}",
      "carousel.status": "{name}, projeto {i} de {n}",
      "more.open": "Ver mais",
      "more.close": "Ver menos",
      roles: ["UX/UI Designer", "Web Designer", "Designer Gráfico", "Figma", "Prototipação de Interfaces", "Bacharelando em Sistemas de Informação"],
    },

    en: {
      "theme.toLight": "Switch to light mode",
      "theme.toDark": "Switch to dark mode",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "a11y.newTab": " (opens in a new tab)",
      "filter.one": "{n} project shown: {f}",
      "filter.many": "{n} projects shown: {f}",
      "carousel.slideRole": "slide",
      "carousel.slide": "{i} of {n}",
      "carousel.dot": "Show {name}",
      "carousel.status": "{name}, project {i} of {n}",
      "more.open": "See more",
      "more.close": "See less",
      roles: ["UX/UI Designer", "Web Designer", "Graphic Designer", "Figma", "Interface Prototyping", "Information Systems Student"],

      "meta.desc": "Portfolio of Kauã Dapper: Information Systems student focused on UX/UI Design, user research, Figma prototyping and visual identity.",
      "meta.og": "Intuitive interfaces, user research and visual identity. Kauã Dapper's portfolio.",
      skip: "Skip to content",
      "nav.home": "Kauã Dapper — home",
      "nav.label": "Main",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "lang.label": "Language",

      "hero.roles": "UX/UI Designer, Web Designer, Graphic Designer, Figma, Interface Prototyping, Information Systems Student",
      "hero.lead": "Information Systems student with a solid technical background and hands-on experience in UX research, Figma prototyping and digital design.",
      "hero.cta1": "View projects",
      "hero.cta2": "Let's talk",
      "hero.statsLabel": "Highlights",
      "hero.stat1": "projects on Behance",
      "hero.stat2": "UX/UI at Nova Hartz City Hall",
      "hero.stat3": "advanced English, intermediate Spanish",

      "about.photoAlt": "Kauã Dapper wearing glasses and a white T-shirt",
      "about.eyebrow": "About",
      "about.title": 'Technology and design, <span class="grad-text">side by side</span>.',
      "about.p1": "I'm an Information Systems student at FACCAT looking to break into UX/UI Design, combining my technical background — Python, HTML, CSS and hardware support — with hands-on prototyping and digital design.",
      "about.p2": "I currently work at Nova Hartz City Hall, where I create wireframes and Figma prototypes for institutional systems and websites, while also providing technical support. As a freelancer, I design visual identities and social media content.",
      "about.p3": "I want to keep growing as a creator of intuitive, efficient experiences, with user-centered solutions and real impact on the product.",

      "projects.eyebrow": "Projects",
      "projects.title": "Selected work",
      "projects.sub": "From interface research and prototyping to brand building. Every full project is on Behance.",
      "projects.featured": "Featured projects",
      "carousel.role": "carousel",
      "carousel.prev": "Previous project",
      "carousel.next": "Next project",
      "projects.all": "All projects",
      "filters.label": "Filter projects",
      "filters.all": "All",
      "filters.brand": "Visual identity",
      "filters.graphic": "Social &amp; editorial",
      "tag.identity": "Visual identity",
      "tag.graphic": "Graphic design",
      "card.avaliaai": "Academic work evaluation app",
      "card.greendrop": "E-waste collection app",
      "card.sictur": "Municipal tourism website",
      "card.corretoriaName": "Brokerage Website",
      "card.corretoria": "Institutional website design",
      "card.corujita": "Branding for an after-school program",
      "card.vitalys": "Natural beverage brand (Clericot)",
      "card.assessorj": "Visual identity for an IT company",
      "card.chamas": "Visual identity for a church",
      "card.rrd": "Visual identity for a real estate development",
      "card.rafatintas": "Social media design",
      "card.dezemberfest": "German heritage festival",
      "card.ebookName": "Recipe E-book",
      "card.ebook": "E-book layout design",
      "projects.behance": 'See everything on Behance <span aria-hidden="true">→</span>',

      "feature.eyebrow": "Academic project",
      "feature.title": "Dark Patterns: Gallery and Legal Implications",
      "feature.lead": "Our goal is to raise awareness about the <strong>identification and classification of dark patterns in digital service interfaces: user manipulation and legal implications</strong>.",
      "feature.credits": "Information Systems project at FACCAT, developed with Caio Arruda and Igor Oliveira Fiorio, under the supervision of Prof. Dr. Luís Antônio Licks Missel Machado.",
      "feature.pill1": "Ethical UX",
      "feature.pill3": "Brazilian Consumer Protection Code",
      "feature.pill4": "Digital law",
      "feature.cta": 'Visit darkpatterns.com.br <span aria-hidden="true">↗</span>',
      "feature.i1": "Gallery",
      "feature.i1d": "Each pattern with its category, exploited bias, effect and legal implication.",
      "feature.i2": "Demos",
      "feature.i2d": "The same interface in a manipulative version and an ethical one.",
      "feature.i3": "Challenge",
      "feature.i3d": "A fictional store with 7 hidden patterns to find.",
      "feature.i4": "Legal &amp; quiz",
      "feature.i4d": "Analysis of Brazilian law, comparison with the EU and the US, and scenario-based questions.",

      "exp.eyebrow": "Experience",
      "exp.title": 'Where I\'ve <span class="grad-text">worked</span>',
      "exp.d1": "02/2025 — Present",
      "exp.d3": "Project-based",
      "exp.t1": "Technical Support &amp; UX/UI",
      "exp.o1": "Nova Hartz City Hall",
      "exp.p1": "Creating wireframes and Figma prototypes for institutional systems and websites. Technical support for users and municipal infrastructure. Contributing to interface improvements and the organization of digital workflows.",
      "exp.t2": "Online Customer Service Assistant",
      "exp.p2": "Customer support focused on solving technical and operational issues. Support for POS systems and equipment. Assistance with basic tax information.",
      "exp.t3": "Graphic Design &amp; Social Media",
      "exp.o3": "Freelancer",
      "exp.p3": "Creating visual identities and digital content. Designing social media artwork. Planning visual communication for brands.",

      "skills.eyebrow": "Skills",
      "skills.title": "What I use day to day",
      "skills.h1": "UX &amp; research",
      "skills.ux1": "User-focused research",
      "skills.ux2": "User-centered design",
      "skills.ux3": "Interface flows and structure",
      "skills.h2": "UI &amp; prototyping",
      "skills.ui2": "Wireframes and prototypes",
      "skills.ui3": "Institutional websites and systems",
      "skills.h3": "Technology",
      "skills.tech1": "HTML and CSS",
      "skills.tech3": "Hardware support",
      "skills.tech4": "Fluency in generative AI tools",
      "skills.h4": "Creative",
      "soft.title": "Soft skills",
      "soft.1": "Effective communication",
      "soft.2": "Writing",
      "soft.3": "Creative thinking",
      "soft.4": "Proactivity",
      "soft.5": "Ethics and organization",
      "langs.title": "Languages",
      "langs.en": "English — advanced",
      "langs.es": "Spanish — intermediate",

      "certs.title": "Academic certificates",
      "certs.1": "User-Centered Design",
      "certs.2": "History of Design, Aesthetics and Design Styles",
      "certs.3": "Front-End Development",
      "certs.4": "Programming Fundamentals",
      "certs.5": "Advanced Programming",

      "edu.eyebrow": "Education",
      "edu.title": "Studies",
      "edu.t1": "Information Systems",
      "edu.d1": "FACCAT · 03/2023 — Present",
      "edu.p2": "Courses focused on design history and user-centered design.",
      "code.eyebrow": "Code",
      "code.title": "On GitHub",
      "code.p1": "Educational virtual gallery that raises awareness about dark patterns — design patterns that exploit cognitive biases to manipulate users.",
      "code.p2": "A collection of college assignments and projects.",

      "contact.title": 'Shall we create something <span class="grad-text grad-text--light">together?</span>',
      "footer.place": "Nova Hartz, RS · Brazil",
    },

    es: {
      "theme.toLight": "Activar modo claro",
      "theme.toDark": "Activar modo oscuro",
      "menu.open": "Abrir menú",
      "menu.close": "Cerrar menú",
      "a11y.newTab": " (se abre en una pestaña nueva)",
      "filter.one": "{n} proyecto mostrado: {f}",
      "filter.many": "{n} proyectos mostrados: {f}",
      "carousel.slideRole": "diapositiva",
      "carousel.slide": "{i} de {n}",
      "carousel.dot": "Mostrar {name}",
      "carousel.status": "{name}, proyecto {i} de {n}",
      "more.open": "Ver más",
      "more.close": "Ver menos",
      roles: ["Diseñador UX/UI", "Diseñador Web", "Diseñador Gráfico", "Figma", "Prototipado de Interfaces", "Estudiante de Sistemas de Información"],

      "meta.desc": "Portafolio de Kauã Dapper: estudiante de Sistemas de Información enfocado en Diseño UX/UI, investigación con usuarios, prototipado en Figma e identidad visual.",
      "meta.og": "Interfaces intuitivas, investigación con usuarios e identidad visual. Portafolio de Kauã Dapper.",
      skip: "Saltar al contenido",
      "nav.home": "Kauã Dapper — inicio",
      "nav.label": "Principal",
      "nav.about": "Sobre mí",
      "nav.projects": "Proyectos",
      "nav.experience": "Experiencia",
      "nav.skills": "Habilidades",
      "nav.contact": "Contacto",
      "lang.label": "Idioma",

      "hero.roles": "Diseñador UX/UI, Diseñador Web, Diseñador Gráfico, Figma, Prototipado de Interfaces, Estudiante de Sistemas de Información",
      "hero.lead": "Estudiante de Sistemas de Información con base técnica en tecnología y experiencia práctica en investigación UX, prototipado en Figma y diseño digital.",
      "hero.cta1": "Ver proyectos",
      "hero.cta2": "Hablemos",
      "hero.statsLabel": "Datos destacados",
      "hero.stat1": "proyectos en Behance",
      "hero.stat2": "UX/UI en la Alcaldía de Nova Hartz",
      "hero.stat3": "inglés avanzado, español intermedio",

      "about.photoAlt": "Kauã Dapper con gafas y camiseta blanca",
      "about.eyebrow": "Sobre mí",
      "about.title": 'Tecnología y diseño, <span class="grad-text">lado a lado</span>.',
      "about.p1": "Soy estudiante de Sistemas de Información en FACCAT y busco ingresar al área de Diseño UX/UI, uniendo mi base técnica — Python, HTML, CSS y soporte de hardware — con la práctica de prototipado y diseño digital.",
      "about.p2": "Actualmente trabajo en la Alcaldía de Nova Hartz, donde desarrollo wireframes y prototipos en Figma para sistemas y sitios institucionales, además de brindar soporte técnico. También creo identidades visuales y contenido para redes sociales como freelance.",
      "about.p3": "Quiero seguir evolucionando en la creación de experiencias intuitivas y eficientes, con soluciones centradas en el usuario e impacto real en el producto.",

      "projects.eyebrow": "Proyectos",
      "projects.title": "Trabajos seleccionados",
      "projects.sub": "De la investigación y el prototipado de interfaces a la construcción de marcas. Cada proyecto completo está en Behance.",
      "projects.featured": "Proyectos destacados",
      "carousel.role": "carrusel",
      "carousel.prev": "Proyecto anterior",
      "carousel.next": "Siguiente proyecto",
      "projects.all": "Todos los proyectos",
      "filters.label": "Filtrar proyectos",
      "filters.all": "Todos",
      "filters.brand": "Identidad visual",
      "filters.graphic": "Social y editorial",
      "tag.identity": "Identidad visual",
      "tag.graphic": "Diseño gráfico",
      "card.avaliaai": "App de evaluación de trabajos académicos",
      "card.greendrop": "App de recolección de residuos electrónicos",
      "card.sictur": "Sitio de turismo municipal",
      "card.corretoriaName": "Sitio de Corretaje",
      "card.corretoria": "Diseño de sitio institucional",
      "card.corujita": "Branding para un programa extraescolar",
      "card.vitalys": "Marca de bebidas naturales (Clericot)",
      "card.assessorj": "Identidad visual para una empresa de TI",
      "card.chamas": "Identidad visual para una iglesia",
      "card.rrd": "Identidad visual de un emprendimiento inmobiliario",
      "card.rafatintas": "Diseño para redes sociales",
      "card.dezemberfest": "Festival germánico",
      "card.ebookName": "E-book de Recetas",
      "card.ebook": "Diagramación de e-book",
      "projects.behance": 'Ver todo en Behance <span aria-hidden="true">→</span>',

      "feature.eyebrow": "Proyecto académico",
      "feature.title": "Dark Patterns: Galería e Implicaciones Jurídicas",
      "feature.lead": "Nuestro objetivo es concientizar a las personas sobre la <strong>identificación y clasificación de dark patterns en interfaces de servicios digitales: manipulación del usuario e implicaciones jurídicas</strong>.",
      "feature.credits": "Trabajo de Sistemas de Información en FACCAT, desarrollado con Caio Arruda e Igor Oliveira Fiorio, bajo la orientación del Prof. Dr. Luís Antônio Licks Missel Machado.",
      "feature.pill1": "UX ético",
      "feature.pill3": "Código de Defensa del Consumidor",
      "feature.pill4": "Derecho digital",
      "feature.cta": 'Visitar darkpatterns.com.br <span aria-hidden="true">↗</span>',
      "feature.i1": "Galería",
      "feature.i1d": "Cada patrón con su categoría, sesgo explotado, efecto e implicación jurídica.",
      "feature.i2": "Demostraciones",
      "feature.i2d": "La misma interfaz en versión manipuladora y en versión ética.",
      "feature.i3": "Desafío",
      "feature.i3d": "Una tienda ficticia con 7 patrones escondidos para encontrar.",
      "feature.i4": "Jurídico y quiz",
      "feature.i4d": "Análisis en Brasil, comparación con la UE y EE. UU., y preguntas de situación.",

      "exp.eyebrow": "Experiencia",
      "exp.title": 'Dónde he <span class="grad-text">trabajado</span>',
      "exp.d1": "02/2025 — Actualidad",
      "exp.d3": "Por proyectos",
      "exp.t1": "Soporte Técnico y UX/UI",
      "exp.o1": "Alcaldía de Nova Hartz",
      "exp.p1": "Desarrollo de wireframes y prototipos en Figma para sistemas y sitios institucionales. Soporte técnico a usuarios y a la infraestructura municipal. Participación en la mejora de interfaces y en la organización de flujos digitales.",
      "exp.t2": "Asistente de Atención en Línea",
      "exp.p2": "Atención al cliente enfocada en la resolución de problemas técnicos y operativos. Apoyo a sistemas de punto de venta y equipos. Asistencia con información tributaria básica.",
      "exp.t3": "Diseño Gráfico y Social Media",
      "exp.o3": "Freelance",
      "exp.p3": "Creación de identidad visual y contenido digital. Desarrollo de piezas para redes sociales. Planificación de comunicación visual para marcas.",

      "skills.eyebrow": "Habilidades",
      "skills.title": "Lo que uso en el día a día",
      "skills.h1": "UX e investigación",
      "skills.ux1": "Investigación enfocada en el usuario",
      "skills.ux2": "Diseño centrado en el usuario",
      "skills.ux3": "Flujos y organización de interfaces",
      "skills.h2": "UI y prototipado",
      "skills.ui2": "Wireframes y prototipos",
      "skills.ui3": "Sitios y sistemas institucionales",
      "skills.h3": "Tecnología",
      "skills.tech1": "HTML y CSS",
      "skills.tech3": "Soporte de hardware",
      "skills.tech4": "Fluidez en herramientas de IA generativa",
      "skills.h4": "Creativo",
      "soft.title": "Habilidades blandas",
      "soft.1": "Comunicación eficaz",
      "soft.2": "Escritura",
      "soft.3": "Pensamiento creativo",
      "soft.4": "Proactividad",
      "soft.5": "Ética y organización",
      "langs.title": "Idiomas",
      "langs.en": "Inglés — avanzado",
      "langs.es": "Español — intermedio",

      "certs.title": "Certificados académicos",
      "certs.1": "Diseño Centrado en el Usuario",
      "certs.2": "Historia del Diseño, Estética y Estilos de Diseño",
      "certs.3": "Desarrollo Front-End",
      "certs.4": "Fundamentos de Programación",
      "certs.5": "Programación Avanzada",

      "edu.eyebrow": "Formación",
      "edu.title": "Estudios",
      "edu.t1": "Sistemas de Información",
      "edu.d1": "FACCAT · 03/2023 — Actualidad",
      "edu.p2": "Cursos enfocados en la historia del diseño y el diseño centrado en el usuario.",
      "code.eyebrow": "Código",
      "code.title": "En GitHub",
      "code.p1": "Galería virtual educativa que concientiza sobre los dark patterns — patrones de diseño que explotan sesgos cognitivos para manipular a los usuarios.",
      "code.p2": "Colección de trabajos y proyectos de la facultad.",

      "contact.title": '¿Creamos algo <span class="grad-text grad-text--light">juntos?</span>',
      "footer.place": "Nova Hartz, RS · Brasil",
    },
  };

  // Lê o português que está no HTML (só preenche o que o dicionário pt ainda não tem)
  const attrPairs = (el) => el.getAttribute("data-i18n-attr").split(";").map((p) => p.split(":"));
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!(key in dict.pt)) dict.pt[key] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    attrPairs(el).forEach(([attr, key]) => { if (!(key in dict.pt)) dict.pt[key] = el.getAttribute(attr) || ""; });
  });

  let lang = HTML_LANG[root.getAttribute("data-lang")] ? root.getAttribute("data-lang") : "pt";

  const t = (key, vars) => {
    let s = dict[lang][key] ?? dict.pt[key] ?? key;
    if (vars && typeof s === "string") s = s.replace(/\{(\w+)\}/g, (_, v) => (v in vars ? vars[v] : ""));
    return s;
  };

  const apply = () => {
    root.lang = HTML_LANG[lang];
    root.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const html = t(el.getAttribute("data-i18n"));
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      attrPairs(el).forEach(([attr, key]) => el.setAttribute(attr, t(key)));
    });
    document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  const set = (next) => {
    if (!HTML_LANG[next] || next === lang) return;
    lang = next;
    try { localStorage.setItem("lang", next); } catch (e) {}
    // Mantém o link compartilhável: ?lang=en / ?lang=es (português não precisa)
    const url = new URL(location.href);
    if (next === "pt") url.searchParams.delete("lang"); else url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
    apply();
  };

  document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => set(btn.dataset.lang));
  });

  window.I18N = { t, set, get lang() { return lang; } };
  apply();
  root.classList.remove("i18n-wait");
})();
