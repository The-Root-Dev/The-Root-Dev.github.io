const root=document.documentElement,theme=document.getElementById('theme');const saved=localStorage.getItem('obed-theme-v3');if(saved)root.dataset.theme=saved;
theme.addEventListener('click',()=>{const v=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=v;localStorage.setItem('obed-theme-v3',v)});
document.getElementById('menu').addEventListener('click',()=>document.getElementById('topbar').classList.toggle('open'));
document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('topbar').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

const translations={
  fr:{
    navAbout:"À propos",navProjects:"Projets",navServices:"Services",navResources:"Ressources",navSkills:"Compétences",navContact:"Contact",
    eyebrow:"Développeur mobile, web & backend · Lomé, Togo",
    lead:"Je transforme vos idées en applications mobiles, sites web et API fiables, rapides et faciles à utiliser.",
    viewProjects:"Voir mes projets ↗",whatsapp:"Me contacter sur WhatsApp",
    aboutTitle:"Curieux de nature.<br>Créateur par passion.",
    aboutDesc:"Un profil polyvalent entre développement logiciel, mobile et technologies créatives.",
    splashName:"Obed ATCHON",splashRole:"Développement mobile, web & backend",
    projectsTitle:"Du code aux usages.",
    projectsDesc:"Une sélection de projets personnels.",
    projectsNextLabel:"Voir le projet suivant",
    whatsappLink:"WhatsApp · +228 71 60 14 76 ",
    flutterDesc:"Développement mobile",pythonDesc:"Backend & automatisation",
    fastapiDesc:"Développement d’API",githubDesc:"Projets & publications",
    aboutP1:"Je suis <strong>Atchon Obed</strong>, étudiant en développement logiciel et passionné par la conception de solutions numériques. J’aime apprendre en construisant : expérimenter une idée, développer une application et améliorer le résultat au fil des essais.",
    aboutP2:"Mon univers ne se limite pas au code. Je m’intéresse également à l’électronique, aux systèmes embarqués, à la cybersécurité et à la création visuelle — du design graphique au motion design.",
    educationLabel:"Formation",orientationLabel:"Orientation",languagesLabel:"Langues",interestsLabel:"Centres d’intérêt",
    educationValue:"Développement logiciel",
    orientationValue:"Mobile, logiciel & backend",languagesValue:"Éwé · Français · Anglais",
    interestsValue:"Cybersécurité · Innovation · Tech",
    mobileApp:"Application mobile",learningApp:"Application d’apprentissage",deliveryApp:"Application de livraison",
    wolfpfadDesc:"Application mobile Flutter qui organise les tournées de livraison : optimisation des trajets, suivi des étapes, navigation Google Maps et notifications de proximité.",
    apiIntegrationChip:"API & Google Maps",
    contributionTitle:"Contributions techniques",
    wolfpfadRole1:"Conception de l’interface et des écrans Flutter",
    wolfpfadRole2:"Développement des fonctionnalités de préparation et d’optimisation des tournées",
    wolfpfadRole3:"Intégration de l’API et de Google Maps",
    wolfpfadRole4:"Mise en place du suivi en arrière-plan et des notifications de proximité",
    wolfpfadRole5:"Tests, corrections et publication",
    rootSecretDesc:"Application Flutter proposant des parcours d’apprentissage, des cours, des quiz, un suivi de progression local.",
    rootSecretRole1:"Conception de l’interface et des écrans Flutter",
    rootSecretRole2:"Développement des cours, parcours et quiz",
    rootSecretRole3:"Gestion de la progression et des données locales",
    rootSecretRole4:"Tests, corrections et publication",
    sharedPreferencesChip:"SharedPreferences",developmentChip:"Développement",viewProject:"VOIR LE PROJET ",
    servicesTitle:"Services",
    resourcesTitle:"Ressources & Cheat Sheets",
    badgeSystem:"Système",badgeNetwork:"Réseau",badgeBackend:"Backend",badgeSecurity:"Sécurité",
    domainSystemTitle:"Linux & Administration système",
    domainSystemDesc:"Commandes Linux, scripts Bash et notions essentielles d’administration système.",
    domainNetworkTitle:"Réseaux & Protocoles",
    domainNetworkDesc:"Fiches sur les réseaux, le modèle OSI, TCP/IP, DNS et les protocoles web.",
    domainDatabaseTitle:"Bases de données",
    domainDatabaseDesc:"Fiches SQL, requêtes, jointures et bonnes pratiques de modélisation.",
    domainSecurityTitle:"Cybersécurité Web",
    domainSecurityDesc:"Guides pour comprendre et prévenir les vulnérabilités courantes du Web.",
    domainExplore:"Explorer les ressources",
    domainSystemActionLabel:"Explorer les ressources du domaine système",
    domainNetworkActionLabel:"Explorer les ressources du domaine réseau",
    domainDatabaseActionLabel:"Explorer les ressources du domaine bases de données",
    domainSecurityActionLabel:"Explorer les ressources du domaine sécurité",
    mobileServiceTitle:"Applications mobiles",mobileServiceDesc:"Conception et développement d’applications mobiles pour iOS et Android, adaptées aux besoins de votre activité et pensées pour offrir une expérience fluide et intuitive.",
    apiServiceTitle:"API & backend",apiServiceDesc:"Conception et développement d’API avec FastAPI, intégrées à des bases de données PostgreSQL.",
    webServiceTitle:"Sites vitrines & landing pages",webServiceDesc:"Création de sites vitrines et de landing pages pour présenter une activité ou un projet.",
    skillsTitle:"Technologies & savoir-faire.",skillsDesc:"Les outils que je pratique et les domaines que j’explore.",
    mobileDevTitle:"Développement mobile",backendDevTitle:"Développement backend",webDevTitle:"Développement web",dataTitle:"Données & outils",electronicsTitle:"Électronique & embarqué",
    embedded:"Systèmes embarqués",designTitle:"Design & création",
    designList:"Design graphique<br>Motion design<br>Montage vidéo",
    contactTitle:"Parlons de<br>vos idées.",contactDesc:"Un projet, une opportunité ou une envie de collaborer ? Contactez-moi et faisons connaissance.",
    footer:"PORTFOLIO PERSONNEL",backToTop:"RETOUR EN HAUT ↑"
  },
  en:{
    navAbout:"About",navProjects:"Projects",navServices:"Services",navResources:"Resources",navSkills:"Skills",navContact:"Contact",
    eyebrow:"Mobile, web & backend developer · Lomé, Togo",
    lead:"I turn your ideas into reliable, fast and easy-to-use mobile apps, websites and APIs.",
    viewProjects:"View my projects ↗",whatsapp:"Contact me on WhatsApp",
    aboutTitle:"Naturally curious.<br>Passionate creator.",
    aboutDesc:"A versatile profile spanning software, mobile and creative technologies.",
    resourcesTitle:"Resources & Cheat Sheets",
    badgeSystem:"System",badgeNetwork:"Network",badgeBackend:"Backend",badgeSecurity:"Security",
    domainSystemTitle:"Linux & System Administration",
    domainSystemDesc:"Linux commands, Bash scripts and the essentials of system administration.",
    domainNetworkTitle:"Networks & Protocols",
    domainNetworkDesc:"Resources on networking, the OSI model, TCP/IP, DNS and web protocols.",
    domainDatabaseTitle:"Databases",
    domainDatabaseDesc:"SQL guides, queries, joins and database modeling best practices.",
    domainSecurityTitle:"Web Cybersecurity",
    domainSecurityDesc:"Guides to understanding and preventing common web vulnerabilities.",
    domainExplore:"Explore resources",
    domainSystemActionLabel:"Explore system administration resources",
    domainNetworkActionLabel:"Explore networking resources",
    domainDatabaseActionLabel:"Explore database resources",
    domainSecurityActionLabel:"Explore cybersecurity resources",
    splashName:"Obed ATCHON",splashRole:"Mobile, web & backend development",
    projectsTitle:"From code to real-world use.",
    projectsDesc:"A selection of personal projects.",
    projectsNextLabel:"View the next project",
    whatsappLink:"WhatsApp · +228 71 60 14 76 ",
    flutterDesc:"Mobile development",pythonDesc:"Backend & scripting",
    fastapiDesc:"API development",githubDesc:"Projects & releases",
    aboutP1:"I am <strong>Atchon Obed</strong>, a software development student passionate about creating digital solutions. I learn by building: testing ideas, developing applications and improving the result through iteration.",
    aboutP2:"My interests go beyond code. I am also interested in electronics, embedded systems, cybersecurity and visual creation — from graphic design to motion design.",
    educationLabel:"Education",orientationLabel:"Focus",languagesLabel:"Languages",interestsLabel:"Interests",
    educationValue:"Software Development",
    orientationValue:"Mobile, software & backend",languagesValue:"Ewe · French · English",
    interestsValue:"Cybersecurity · Innovation · Tech",
    mobileApp:"Mobile application",learningApp:"Learning application",deliveryApp:"Delivery application",
    wolfpfadDesc:"Flutter mobile app that organizes delivery routes: route optimization, stop tracking, Google Maps navigation and proximity notifications.",
    apiIntegrationChip:"API & Google Maps",
    contributionTitle:"Technical contributions",
    wolfpfadRole1:"Designed the interface and Flutter screens",
    wolfpfadRole2:"Developed route planning and optimization features",
    wolfpfadRole3:"Integrated the API and Google Maps",
    wolfpfadRole4:"Implemented background tracking and proximity notifications",
    wolfpfadRole5:"Tested, fixed issues and published the app",
    rootSecretDesc:"Flutter application offering learning paths, courses, quizzes and local progress tracking.",
    rootSecretRole1:"Designed the interface and Flutter screens",
    rootSecretRole2:"Developed courses, learning paths and quizzes",
    rootSecretRole3:"Managed progress tracking and local data",
    rootSecretRole4:"Tested, fixed issues and published the app",
    sharedPreferencesChip:"SharedPreferences",developmentChip:"Development",viewProject:"VIEW PROJECT ",
    servicesTitle:"Services",
    mobileServiceTitle:"Mobile applications",mobileServiceDesc:"Design and development of iOS and Android mobile apps, tailored to your needs and built for a smooth, intuitive user experience.",
    apiServiceTitle:"APIs & backend",apiServiceDesc:"Design and development of FastAPI APIs integrated with PostgreSQL databases.",
    webServiceTitle:"Showcase websites & landing pages",webServiceDesc:"Building websites and landing pages to present a business or project.",
    skillsTitle:"Technologies & expertise.",skillsDesc:"The tools I use and the fields I explore.",
    mobileDevTitle:"Mobile Development",backendDevTitle:"Backend Development",webDevTitle:"Web Development",dataTitle:"Data & tools",electronicsTitle:"Electronics & embedded systems",
    embedded:"Embedded systems",designTitle:"Design & creation",
    designList:"Graphic design<br>Motion design<br>Video editing",
    contactTitle:"Let’s talk about<br>your ideas.",contactDesc:"A project, an opportunity or a desire to collaborate? Get in touch and let’s meet.",
    footer:"PERSONAL PORTFOLIO",backToTop:"BACK TO TOP ↑"
  }
};

const langButton=document.getElementById('lang');
const savedLang=localStorage.getItem('obed-language') || 'fr';

function applyLanguage(lang){
  document.documentElement.lang=lang;
  document.title=lang==='fr'
    ? 'Obed Atchon — Développeur & Ressources Tech | The Root Dev'
    : 'Obed Atchon — Developer & Tech Resources | The Root Dev';
  const description=document.querySelector('meta[name="description"]');
  if(description){
    description.content=lang==='fr'
      ? 'Portfolio d’Obed Atchon : projets, services et ressources tech, fiches pratiques et cheat sheets pour développeurs.'
      : 'Obed Atchon’s portfolio: projects, services, tech resources, practical guides and developer cheat sheets.';
  }
  document.querySelectorAll('[data-i18n]').forEach(element=>{
    const key=element.dataset.i18n;
    if(translations[lang][key]){
      if(element.tagName==='A'){
        const arrow=element.querySelector('span');
        if(arrow){
          element.childNodes.forEach(node=>{
            if(node.nodeType===Node.TEXT_NODE) node.remove();
          });
          element.insertBefore(document.createTextNode(translations[lang][key]),arrow);
        }else{
          element.textContent=translations[lang][key];
        }
      }else{
        element.innerHTML=translations[lang][key];
      }
    }
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element=>{
    const key=element.dataset.i18nAriaLabel;
    if(translations[lang][key]){
      element.setAttribute('aria-label',translations[lang][key]);
    }
  });
  langButton.textContent=lang==='fr'?'EN':'FR';
  langButton.setAttribute('aria-label',lang==='fr'?'Switch to English':'Passer en français');
  localStorage.setItem('obed-language',lang);
}

langButton.addEventListener('click',()=>{
  applyLanguage(document.documentElement.lang==='fr'?'en':'fr');
});

applyLanguage(savedLang);

const projectsTrack=document.querySelector('.projects');
const nextProjectButton=document.querySelector('.projects-next');
if(projectsTrack && nextProjectButton){
  const updateNextProjectButton=()=>{
    nextProjectButton.hidden=projectsTrack.scrollLeft+projectsTrack.clientWidth>=projectsTrack.scrollWidth-2;
  };
  nextProjectButton.addEventListener('click',()=>{
    const firstProject=projectsTrack.querySelector('.project');
    if(firstProject){
      const gap=parseFloat(window.getComputedStyle(projectsTrack).gap)||0;
      projectsTrack.scrollBy({left:firstProject.getBoundingClientRect().width+gap,behavior:'smooth'});
    }
  });
  projectsTrack.addEventListener('scroll',updateNextProjectButton,{passive:true});
  window.addEventListener('resize',updateNextProjectButton);
  updateNextProjectButton();
}

const splash=document.getElementById('splash-screen');
if(splash && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && sessionStorage.getItem('portfolio-splash-seen')!=='true'){
  sessionStorage.setItem('portfolio-splash-seen','true');
  document.body.classList.add('splash-open');
  requestAnimationFrame(()=>splash.classList.add('is-active'));
  window.setTimeout(()=>{
    splash.classList.remove('is-active');
    document.body.classList.remove('splash-open');
  },3000);
}

const revealTargets=document.querySelectorAll('.section-head, .about-copy, .facts, .project, .service, .skill, .contact-panel');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  revealTargets.forEach(target=>{
    target.classList.add('scroll-reveal');
    revealObserver.observe(target);
  });
}