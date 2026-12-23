// Inicializa os ícones Lucide
try {
    if (window.lucide) {
        lucide.createIcons();
    }
} catch (error) {
    console.error("Erro ao inicializar ícones Lucide:", error);
}

// Interação da barra de ferramentas inferior
const toolButtons = document.querySelectorAll(".tool-btn");

toolButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        toolButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
    });
});

// Dicionário de traduções EN / PT-BR
const translations = {
    en: {
        navHome: "Home",
        navAbout: "About Me",
        navProjects: "Projects",
        navSkills: "Skills",
        navExperience: "Experience",
        navCertifications: "Certifications",
        navContact: "Contact",
        navCv: "Download CV",
        cardSocial: "Social Media",
        cardWeb: "Web Development",
        cardUi: "UI Design",
        edition: "2026 Edition",
        aboutKicker: "profile & goal",
        aboutTitle: "About Me",
        summaryTitle: "Professional Summary",
        summaryP1: "IT professional with experience in a corporate environment, digital solutions development, and data analytics, working on projects using Palantir Foundry and web development technologies.",
        summaryP2: "Knowledge of Python, SQL, React, JavaScript, HTML, and CSS, focused on building technological solutions, interface development, data manipulation, process automation, and system integration.",
        summaryP3: "Experience developing and structuring enterprise solutions, including interactive applications, dashboards, data organization, and tools aimed at process optimization.",
        summaryP4: "Analytical profile, quick learner, logical reasoning, and interest in software development, application architecture, and Full Stack solutions.",
        goalTitle: "Career Goal",
        goalText: "Work in Web Development, Full Stack Development, and Palantir Foundry Solutions, contributing to the development of applications, systems, and data-driven technological solutions.",
        projectsKicker: "selected work",
        projectsTitle: "Projects",
        proj1Desc: "Documentation and machine management solution built on Palantir Foundry, structuring technical sheets, documents, interactive parts catalogs, cards, and forms.",
        proj2Desc: "Centralized hub for indicator visualization, regional and executive dashboards, and exploration of AI capabilities applied to data analytics.",
        proj3Desc: "Corporate web application for visitor management and access control, featuring interactive forms, Node.js backend logic, and structured record storage.",
        galleryKicker: "CREATIVE FOCUS",
        galleryTitle: "Design Gallery",
        gallerySubtitle: "A selection of Instagram posts created for PASCOM, designed in Figma and Canva.",
        skillsKicker: "tech stack",
        skillsTitle: "Skills",
        expKicker: "work history",
        expTitle: "Experience",
        exp1Tag: "INSI · Current",
        exp1Title: "Data Analyst",
        exp1Desc: "Building enterprise solutions and business logic on Palantir Foundry, developing custom React.js/HTML5/CSS3/JS widgets, integrating frontend and backend resources, writing SQL queries, and automating routines with Python.",
        exp2Title: "Internship",
        exp2Desc: "Built internal process-optimization tools and applications on Palantir Foundry, created interactive UI components, and contributed to data analytics and dashboard projects.",
        certKicker: "continuous learning",
        certTitle: "Certifications",
        badgeDegree: "ASSOCIATE DEGREE",
        badgeLang: "LANGUAGE",
        badgeTech: "TECHNICAL",
        cert1Title: "Analysis and Systems Development",
        cert2Title: "English B2",
        cert3Title: "Robotics & Arduino",
        cert4Title: "Graphic Design",
        statusProgress: "● IN PROGRESS",
        statusCertified: "● CERTIFIED",
        contactKicker: "get in touch",
        contactTitle: "Contact",
        contactLocation: "Caçapava, São Paulo · Brazil",
        contactPhoneLabel: "Phone:"
    },
    pt: {
        navHome: "Início",
        navAbout: "Sobre Mim",
        navProjects: "Projetos",
        navSkills: "Habilidades",
        navExperience: "Experiência",
        navCertifications: "Certificações",
        navContact: "Contato",
        navCv: "Baixar CV",
        cardSocial: "Social Media",
        cardWeb: "Desenvolvimento Web",
        cardUi: "UI Design",
        edition: "Edição 2026",
        aboutKicker: "perfil & objetivo",
        aboutTitle: "Sobre Mim",
        summaryTitle: "Resumo Profissional",
        summaryP1: "Profissional de Tecnologia da Informação com experiência em ambiente corporativo, desenvolvimento de soluções digitais e análise de dados, com atuação em projetos utilizando Palantir Foundry e tecnologias de desenvolvimento web.",
        summaryP2: "Conhecimentos em Python, SQL, React, JavaScript, HTML e CSS, com foco na construção de soluções tecnológicas, desenvolvimento de interfaces, manipulação de dados, automação de processos e integração entre sistemas.",
        summaryP3: "Experiência no desenvolvimento e estruturação de soluções empresariais, incluindo aplicações interativas, dashboards, organização de dados e ferramentas voltadas à otimização de processos.",
        summaryP4: "Perfil analítico, com facilidade de aprendizado, raciocínio lógico e interesse em desenvolvimento de software, arquitetura de aplicações e soluções Full Stack.",
        goalTitle: "Objetivo Profissional",
        goalText: "Atuar em Desenvolvimento web, Desenvolvimento Full Stack, Soluções com Palantir Foundry, contribuindo para o desenvolvimento de aplicações, sistemas e soluções tecnológicas orientadas a dados.",
        projectsKicker: "trabalhos selecionados",
        projectsTitle: "Projetos",
        proj1Desc: "Solução de documentação e gestão de máquinas construída no Palantir Foundry, estruturando fichas técnicas, documentos, catálogos interativos de peças, cards e formulários.",
        proj2Desc: "Hub centralizado para visualização de indicadores, dashboards regionais e executivos, além da exploração de recursos de IA aplicados à análise de dados.",
        proj3Desc: "Aplicação web corporativa para gestão de visitantes e controle de acesso, com formulários interativos, lógica de backend em Node.js e armazenamento estruturado de registros.",
        galleryKicker: "FOCO CRIATIVO",
        galleryTitle: "Galeria de Design",
        gallerySubtitle: "Uma seleção de posts para Instagram criados para a PASCOM, desenvolvidos no Figma e no Canva.",
        skillsKicker: "tecnologias",
        skillsTitle: "Habilidades",
        expKicker: "histórico profissional",
        expTitle: "Experiência",
        exp1Tag: "INSI · Atual",
        exp1Title: "Analista de Dados",
        exp1Desc: "Construção de soluções corporativas e regras de negócio no Palantir Foundry, desenvolvimento de widgets personalizados em React.js/HTML5/CSS3/JS, integração de recursos frontend e backend, consultas SQL e automação de rotinas com Python.",
        exp2Title: "Estágio",
        exp2Desc: "Desenvolvimento de ferramentas internas de otimização de processos e aplicações no Palantir Foundry, criação de componentes de interface interativos e contribuição em projetos de análise de dados e dashboards.",
        certKicker: "aprendizado contínuo",
        certTitle: "Certificações",
        badgeDegree: "TECNÓLOGO",
        badgeLang: "IDIOMA",
        badgeTech: "TÉCNICO",
        cert1Title: "Análise e Desenvolvimento de Sistemas",
        cert2Title: "Inglês B2",
        cert3Title: "Robótica & Arduino",
        cert4Title: "Design Gráfico",
        statusProgress: "● EM ANDAMENTO",
        statusCertified: "● CERTIFICADO",
        contactKicker: "entre em contato",
        contactTitle: "Contato",
        contactLocation: "Caçapava, São Paulo · Brasil",
        contactPhoneLabel: "Telefone:"
    }
};

// Atualiza o ficheiro do currículo conforme o idioma selecionado
const cvDownloadLink = document.getElementById("cvDownloadLink");

function updateCvLink(lang) {
    if (!cvDownloadLink) return;
    if (lang === "pt") {
        cvDownloadLink.href = "documents/curriculo-poliana-ramos.pdf";
        cvDownloadLink.setAttribute("download", "curriculo-poliana-ramos.pdf");
    } else {
        cvDownloadLink.href = "documents/resume-poliana-ramos-EN.pdf";
        cvDownloadLink.setAttribute("download", "resume-poliana-ramos-EN.pdf");
    }
}

// Controle do botão PT-BR / EN
let currentLang = "en";
const langToggleBtn = document.getElementById("langToggle");

if (langToggleBtn) {
    updateCvLink(currentLang);

    langToggleBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "pt" : "en";

        // Atualiza todos os elementos com data-i18n
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (translations[currentLang][key]) {
                el.textContent = translations[currentLang][key];
            }
        });

        // Atualiza o atributo lang do HTML
        document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";

        // Atualiza o link do currículo para o idioma ativo
        updateCvLink(currentLang);

        // Troca o texto do botão: quando em inglês mostra PT-BR, quando em português mostra EN
        langToggleBtn.textContent = currentLang === "en" ? "PT-BR" : "EN";
    });
}