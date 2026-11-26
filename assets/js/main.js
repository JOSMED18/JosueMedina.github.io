(function () {
  "use strict";

  var ES = {
    "skip": "Ir al contenido",
    "nav.about": "Sobre mí",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.skills": "Habilidades",
    "nav.certs": "Certificaciones",
    "nav.contact": "Contacto",
    "hero.location": "Managua, Nicaragua",
    "hero.role": "Desarrollador Power BI y Analista de Datos | IA Aplicada",
    "hero.lead": "Construyo dashboards en Power BI con modelos de datos sólidos y DAX, diseño el ETL que los alimenta y presento los hallazgos para que los equipos puedan actuar. Trabajo con las partes interesadas para definir los KPIs que importan, y uso IA aplicada para automatizar la parte repetitiva de los reportes.",
    "hero.cta1": "Ver proyectos",
    "hero.cta2": "Contáctame",
    "badge.dp600": "Fabric Analytics Engineer",
    "stat1": "Certificado Microsoft · Power BI y Fabric",
    "stat2": "años en analítica y Power BI",
    "stat3": "liberadas por día con automatización",
    "stat4": "idiomas de trabajo",
    "about.kicker": "Sobre mí",
    "about.title": "Power BI, pipelines de datos y análisis — con IA donde aporta",
    "about.p1": "Soy Ingeniero Industrial y analista de datos. Construyo reportes de Power BI de extremo a extremo — del modelo de datos y el DAX hasta los visuales — y diseño el ETL que los alimenta, con Power Query, BigQuery y Microsoft Fabric. Trabajo con las partes interesadas en los requerimientos y la definición de KPIs, y presento los resultados para facilitar las decisiones.",
    "about.p2": "Cuando el trabajo es repetitivo, lo automatizo con agentes de IA bajo un marco de supervisión humana: acceso de solo lectura a los datos, aprobación antes de enviar o cambiar algo, respaldos obligatorios y trazabilidad completa mediante Power Query.",
    "exp.kicker": "Experiencia",
    "exp.title": "Dónde he trabajado",
    "contractor": "Contratista",
    "exp1.date": "Ago 2024 — Hoy",
    "exp1.role": "Analista de Datos Senior",
    "exp1.b1": "Diseñé y dirijo un equipo de aproximadamente 12 agentes de IA con roles especializados (reportes en Excel, arquitectura y visuales en Power BI, ingesta de datos en BigQuery, investigación, programación y diseño), bajo mi responsabilidad de priorización, gobierno y control de calidad.",
    "exp1.b2": "Automaticé flujos recurrentes de ingesta de datos, exportaciones, cálculo de KPIs, formato de reportes y redacción de correos, liberando entre 2 y 4 horas diarias (25-50% de la jornada) que ahora dedico a revisión, diseño de procesos y mejora de la presentación de datos.",
    "exp1.b3": "Definí e implementé un marco de gobierno de IA con supervisión humana (human-in-the-loop): acceso de solo lectura a los datos, aprobación humana antes de enviar o modificar información, respaldos obligatorios antes de cada cambio y trazabilidad mediante Power Query.",
    "exp1.b4": "Ejecuto el ciclo analítico de extremo a extremo con BigQuery SQL, Microsoft Fabric, Power BI y Power Query/Power Pivot: modelado, investigación de discrepancias y recomendaciones para el lanzamiento y seguimiento de proyectos.",
    "exp2.date": "May 2023 — Ago 2024",
    "exp2.role": "Analista de Datos",
    "exp2.b1": "Creé, modifiqué y mantuve reportes en Power BI con DAX y Power Query para cada campaña.",
    "exp2.b2": "Establecí procesos y estructuras de bases de datos para la recolección, el resguardo y la actualización de los conjuntos de datos del departamento de Analítica.",
    "exp3.date": "Nov 2022 — May 2023",
    "exp3.role": "Analista de Ventas",
    "exp3.b1": "Diseñé y programé un formulario para el registro de KPI de ventas con Excel y Python, y gestioné la base de datos y los reportes del departamento para presentar indicadores con mayor agilidad.",
    "proj.kicker": "Proyectos",
    "proj.title": "Dashboards destacados",
    "proj.intro": "Proyectos de Power BI publicados como código fuente PBIP (modelo semántico TMDL + reporte PBIR), con visuales HTML escritos en DAX.",
    "chip.concept": "Proyecto conceptual",
    "chip.forecast": "Pronóstico",
    "chip.html": "Visuales HTML",
    "chip.ml": "Machine learning",
    "apex.desc": "Desempeño de ventas y entregas de un distribuidor B2B ficticio. Tres páginas responden dos preguntas operativas: ¿estamos por encima o por debajo de la tendencia reciente? y ¿estamos despachando a tiempo? Incluye KPIs de la semana actual vs las últimas 4 semanas, pronóstico estacional de 12 semanas con rango probable, parámetro what-if de entrega a tiempo y análisis del tiempo de entrega por modo de envío, segmento, región y producto.",
    "cta.repo": "Ver repositorio",
    "games.title": "Ventas de Videojuegos",
    "games.desc": "Cuatro décadas de ventas de videojuegos (1980–2015) en una vista interactiva: un muro de editoras con clic, un globo que rota a la región elegida, un panel de detalle por editora, el juego más vendido de cada época y un tutorial guiado dentro del reporte. Respaldado por un análisis exploratorio en Python.",
    "proj.more": "Más proyectos",
    "p1.title": "Web Scraping de Datos Sísmicos",
    "p1.desc": "Datos recolectados con web scraping en Python de cuatro países y guardados semanalmente en SQL durante más de dos meses, visualizados en Tableau.",
    "p2.title": "Análisis de la Canasta Básica de Nicaragua",
    "p2.desc": "Dos décadas de la canasta básica de Nicaragua, obtenidas con web scraping en Python desde el INIDE (que la publica cada mes) y analizadas en Power BI.",
    "p3.title": "Análisis de Negocio con SQL y Power BI",
    "p3.desc": "Datos obtenidos de Kaggle. Vistas en SQL y un dashboard en Power BI con hallazgos sobre órdenes, tiempo de entrega, categorías, empleados y socios comerciales.",
    "p4.title": "Predicción de Precios de Autos",
    "p4.desc": "Predicción del precio de distintos autos con análisis de correlación y regresión lineal múltiple, verificando los supuestos de la regresión.",
    "do.kicker": "Qué hago",
    "do.title": "En qué trabajo",
    "do1.title": "Power BI y modelado de datos",
    "do1.desc": "Esquemas en estrella, medidas DAX, modelos semánticos y reportes interactivos: desde el primer requerimiento hasta un dashboard que la gente realmente usa.",
    "do2.title": "ETL e ingeniería de datos",
    "do2.desc": "Pipelines confiables con Power Query, BigQuery SQL, Microsoft Fabric y Data Factory, para que los reportes se actualicen desde fuentes limpias y documentadas.",
    "do3.title": "Presentación de datos y storytelling",
    "do3.desc": "Diseño, jerarquía y visuales que comunican el punto con rapidez, incluidos visuales HTML personalizados en DAX cuando un gráfico estándar no alcanza.",
    "do4.title": "Análisis de negocio",
    "do4.desc": "Me siento con las partes interesadas para recoger requerimientos, definir los KPIs que importan para la decisión y convertir los hallazgos en recomendaciones claras.",
    "do5.title": "Automatización con IA aplicada",
    "do5.desc": "Diseño y gobierno equipos de agentes de IA que asumen el trabajo recurrente de reportes e investigación, con supervisión humana antes de enviar o modificar algo.",
    "skills.kicker": "Habilidades",
    "skills.title": "Herramientas",
    "skills.ai": "IA aplicada",
    "s.agents": "Diseño y orquestación de equipos de agentes",
    "s.prompts": "Ingeniería de system prompts",
    "s.hitl": "Gobierno human-in-the-loop",
    "s.qc": "Control de calidad de salidas",
    "s.html": "Visuales HTML en DAX",
    "s.model": "Modelado de datos",
    "s.req": "Levantamiento de requerimientos",
    "skills.data": "ETL e ingeniería de datos",
    "s.scraping": "Web scraping",
    "skills.biz": "Análisis de negocio",
    "s.scm": "Analítica de cadena de suministro",
    "s.forecast": "Pronósticos",
    "s.kpi": "Definición de KPIs",
    "s.pm": "Gestión de proyectos",
    "certs.kicker": "Certificaciones y educación",
    "certs.title": "Credenciales",
    "certs.sub": "Certificaciones",
    "cert.idb": "Banco Interamericano de Desarrollo",
    "cert.pmd": "Gestión de Proyectos para el Desarrollo",
    "cert.udemy": "Power BI — Análisis de Datos y Business Intelligence",
    "edu.sub": "Educación",
    "edu1.title": "Lic. Ingeniería Industrial",
    "edu1.sub": "Universidad Casimiro Sotelo, 2019–2025",
    "lang.sub": "Idiomas",
    "lang.es": "Español",
    "lang.native": "Nativo",
    "lang.en": "Inglés",
    "lang.fr": "Francés",
    "contact.title": "Trabajemos juntos",
    "contact.lead": "Abierto a roles y proyectos de Power BI, analítica e IA aplicada. La forma más rápida de contactarme es por correo.",
    "footer.top": "Volver arriba ↑"
  };

  var META = {
    en: { title: "Josué Medina | Power BI Developer & Data Analyst | Applied AI" },
    es: { title: "Josué Medina | Desarrollador Power BI y Analista de Datos | IA Aplicada" }
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var EN = {};
  nodes.forEach(function (el) { EN[el.getAttribute("data-i18n")] = el.innerHTML; });

  function setLang(lang) {
    if (lang !== "es") lang = "en";
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = lang === "es" ? ES[key] : EN[key];
      if (typeof val === "string") el.innerHTML = val;
    });
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.title = META[lang].title;
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      var on = b.getAttribute("data-set-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
  });

  var params = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var initial = params.get("lang") || saved ||
    ((navigator.language || "").toLowerCase().indexOf("es") === 0 ? "es" : "en");
  setLang(initial);

  // Mobile nav
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
  });

  // Nav border on scroll
  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".section h2, .timeline__item, .feature, .card, .skill, .do-card, .creds > div, .stat");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealEls.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
