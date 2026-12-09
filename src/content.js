// Contenu par défaut. Une fois connecté à /admin, le contenu enregistré dans Supabase le remplace.
export const defaultContent = {
  "name": "Edoh Gerard Lawson-Noudo",
  "location": "Marrakech-Safi · Maroc",
  "availFr": "Disponible pour un stage en analyse quantitative ou en finance",
  "availEn": "Available for an internship in quantitative analysis or finance",
  "leadFr": "Étudiant en 2e année de Licence en Économie et Techniques Quantitatives, issu d'un Baccalauréat en Comptabilité et Gestion. Orienté vers les salles des marchés et la finance quantitative, je développe de façon autonome mes compétences en programmation et en analyse de données (Python, SQL, Excel). Je prépare l'accès aux grandes écoles d'ingénieurs et de statistique-finance.",
  "leadEn": "2nd-year student in Economics and Quantitative Techniques, with a background in Accounting and Management. Focused on trading rooms and quantitative finance, I am building my programming and data-analysis skills on my own (Python, SQL, Excel). I am preparing for admission to top engineering and statistics-finance schools.",
  "langFr": "Français (natif) · Anglais B2-C1 · Espagnol A2",
  "langEn": "French (native) · English B2-C1 · Spanish A2",
  "aboutFr": "Je viens de la comptabilité : un baccalauréat en comptabilité et gestion au Togo, puis une licence en économie et techniques quantitatives à Safi. Ce qui m'intéresse, c'est de comprendre les chiffres d'une organisation et de les rendre lisibles.\n\nQuand un outil manque, je le construis : un suivi de stock sous Excel, une application qui range les dépenses par catégorie. Je m'appuie aussi sur l'IA pour résoudre des problèmes et apprendre plus vite. À long terme, je vise la banque, la finance et les institutions économiques internationales.",
  "aboutEn": "I come from accounting: a baccalaureate in accounting and management in Togo, then a bachelor's in economics and quantitative techniques in Safi. What interests me is understanding an organisation's numbers and making them easy to read.\n\nWhen a tool is missing, I build it: a stock tracker in Excel, an app that sorts expenses by category. I also use AI to solve problems and learn faster. In the long run, I am aiming at banking, finance and international economic institutions.",
  "interestsTitleFr": "Domaines visés à long terme",
  "interestsTitleEn": "Long-term fields",
  "interests": [
    {
      "fr": "Finance de marché",
      "en": "Market finance"
    },
    {
      "fr": "Finance d'entreprise et investissement",
      "en": "Corporate finance and investment"
    },
    {
      "fr": "Finance quantitative",
      "en": "Quantitative finance"
    },
    {
      "fr": "Actuariat et statistique appliquée",
      "en": "Actuarial science and applied statistics"
    },
    {
      "fr": "Économie appliquée",
      "en": "Applied economics"
    },
    {
      "fr": "Analyse quantitative",
      "en": "Quantitative analysis"
    }
  ],
  "photoMain": "/gerard-costume.jpg",
  "photoAbout": "/gerard-train.jpg",
  "cvUrl": "/CV-Gerard-Lawson-Noudo.pdf",
  "email": "gerardlawsonnoudo@gmail.com",
  "phone": "+212 642 184 204",
  "contactFr": "Un stage, un fichier Excel ou un site à construire ? Écrivez-moi.",
  "contactEn": "An internship, an Excel file or a website to build? Write to me.",
  "links": [
    {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/in/edoh-gerard-lawson-noudo"
    },
    {
      "label": "GitHub",
      "url": "https://github.com/GERARDOFLOREZ"
    }
  ],
  "projects": [
    {
      "titleFr": "Outil de gestion des stocks et ventes (Excel)",
      "titleEn": "Stock and sales management tool (Excel)",
      "status": "concept",
      "year": "2026",
      "stack": "Excel avancé · XLOOKUP · INDEX/MATCH · SUMIFS · COUNTIF",
      "image": "",
      "descFr": "Prototype de classeur Excel conçu pour une boutique de meubles ; pas encore utilisé en conditions réelles. Il suit le stock, les ventes et les mouvements entre le magasin et la boutique.",
      "descEn": "Prototype Excel workbook designed for a furniture shop; not yet used in real conditions. It tracks stock, sales and movements between the warehouse and the shop.",
      "bulletsFr": "4 feuilles (Produits, Ventes, Mouvements, Tableau de bord) reliées par des formules (XLOOKUP, INDEX/MATCH, SUMIFS, COUNTIF)\nStock actuel calculé par emplacement (Magasin / Boutique) à partir des entrées, sorties et ventes\nStatuts automatiques « Stock faible » et « Rupture »\nChiffre d'affaires, marge et bénéfice calculés pour chaque vente\nTableau de bord d'indicateurs : valeur du stock, ventes par catégorie, répartition Magasin / Boutique",
      "bulletsEn": "4 sheets (Products, Sales, Movements, Dashboard) linked by formulas (XLOOKUP, INDEX/MATCH, SUMIFS, COUNTIF)\nCurrent stock calculated by location (Warehouse / Shop) from stock in, stock out and sales\nAutomatic \"Low stock\" and \"Out of stock\" statuses\nRevenue, margin and profit calculated for each sale\nDashboard of indicators: stock value, sales by category, Warehouse / Shop split",
      "resultFr": "Fichier de démonstration avec quelques données d'exemple, consultable en ligne.",
      "resultEn": "Demo file with a few sample entries, viewable online.",
      "links": [
        {
          "label": "Consulter le classeur",
          "url": "https://1drv.ms/x/c/7eca3165f06d3206/IQDIJn_TZETRR4p1A37hL_7wAXdOB1Mj8TYRc-7_rOJos5Q?e=uX1jvP"
        }
      ]
    },
    {
      "titleFr": "Portfolio web personnel",
      "titleEn": "Personal web portfolio",
      "status": "live",
      "year": "2026",
      "stack": "React · Vite · Supabase · Vercel · Claude",
      "image": "",
      "descFr": "Portfolio bilingue (français / anglais) présentant mon parcours, mes compétences, mes projets et mon CV, consultable directement sur le site.",
      "descEn": "Bilingual (French / English) portfolio presenting my background, skills, projects and CV, which can be read directly on the site.",
      "bulletsFr": "Conception et mise en ligne du site\nCV consultable directement sur la page\nEspace d'administration sécurisé pour modifier les textes, les photos et le CV sans toucher au code\nConçu avec l'assistance de Claude",
      "bulletsEn": "Design and launch of the site\nCV that can be read directly on the page\nSecure admin area to edit texts, photos and the CV without touching the code\nBuilt with Claude's assistance",
      "resultFr": "",
      "resultEn": "",
      "links": [
        {
          "label": "Voir le site",
          "url": "https://edoh-gerard-lawson-noudo.vercel.app"
        },
        {
          "label": "Code GitHub",
          "url": "https://github.com/GERARDOFLOREZ/Portofolio"
        }
      ]
    },
    {
      "titleFr": "Application de gestion des dépenses",
      "titleEn": "Expense tracking app",
      "status": "live",
      "year": "2026",
      "stack": "VS Code · Supabase · Vercel · Claude",
      "image": "",
      "descFr": "Application de suivi et de visualisation des dépenses par catégorie, conçue avec l'assistance de Claude, mise en production et accessible en ligne.",
      "descEn": "App to track and visualise expenses by category, built with Claude's assistance, deployed and available online.",
      "bulletsFr": "Connexion sécurisée par compte\nRevenus, budgets et dépenses par catégorie, avec graphique\nPlusieurs devises (EUR, USD, FCFA, MAD, JPY, CNY) et export CSV\nDonnées dans Supabase (PostgreSQL) avec sécurité par ligne",
      "bulletsEn": "Secure sign-in by account\nIncome, budgets and expenses by category, with a chart\nSeveral currencies (EUR, USD, XOF, MAD, JPY, CNY) and CSV export\nData in Supabase (PostgreSQL) with row-level security",
      "resultFr": "Une application fonctionnelle pour gérer et suivre ses dépenses mensuelles.",
      "resultEn": "A working application to manage and follow monthly expenses.",
      "links": [
        {
          "label": "Essayer l'application",
          "url": "https://gestion-depenses-eight.vercel.app/"
        },
        {
          "label": "Code GitHub",
          "url": "https://github.com/GERARDOFLOREZ/gestion-depenses"
        }
      ]
    },
    {
      "titleFr": "La Prospérité Barachiel",
      "titleEn": "La Prospérité Barachiel",
      "status": "wip",
      "year": "2026",
      "stack": "Supabase · Vercel · GitHub",
      "image": "",
      "descFr": "Site vitrine et catalogue de mobilier de bureau pour la boutique de mon frère à Lomé, avec devis par WhatsApp et espace administrateur pour ajouter produits et photos.",
      "descEn": "Showcase site and catalogue of office furniture for my brother's shop in Lomé, with quotes by WhatsApp and an admin area to add products and photos.",
      "bulletsFr": "",
      "bulletsEn": "",
      "resultFr": "",
      "resultEn": "",
      "links": [
        {
          "label": "Code GitHub",
          "url": "https://github.com/GERARDOFLOREZ/La-Prosperite-Barachiel"
        }
      ]
    },
    {
      "titleFr": "AVENIX Digital Solutions",
      "titleEn": "AVENIX Digital Solutions",
      "status": "live",
      "year": "2026",
      "stack": "React · Supabase · Vercel",
      "image": "",
      "descFr": "Site de services numériques avec réalisations, contact et espace client. Inscription par email et accès administrateur en place, base de données Supabase configurée par mes soins et déploiement sur Vercel via GitHub. La connexion Google est en cours.",
      "descEn": "Digital services website with a portfolio, contact and a client area. Email sign-up and admin access work, I set up the Supabase database myself, and the site is deployed on Vercel through GitHub. Google sign-in is in progress.",
      "bulletsFr": "",
      "bulletsEn": "",
      "resultFr": "",
      "resultEn": "",
      "links": [
        {
          "label": "Voir le site",
          "url": "https://gerard-digital-solution.vercel.app"
        },
        {
          "label": "Code GitHub",
          "url": "https://github.com/GERARDOFLOREZ/gerard-digital-solution"
        }
      ]
    }
  ],
  "skills": [
    {
      "group": "quant",
      "name": "Statistiques descriptives et inférentielles",
      "nameEn": "Descriptive and inferential statistics",
      "fr": "en consolidation",
      "en": "being consolidated"
    },
    {
      "group": "quant",
      "name": "Notions d'économétrie",
      "nameEn": "Basics of econometrics",
      "fr": "en révision",
      "en": "under review"
    },
    {
      "group": "quant",
      "name": "Analyse micro et macroéconomique",
      "nameEn": "Micro and macroeconomic analysis",
      "fr": "",
      "en": ""
    },
    {
      "group": "quant",
      "name": "Mathématiques financières",
      "nameEn": "Financial mathematics",
      "fr": "",
      "en": ""
    },
    {
      "group": "quant",
      "name": "Comptabilité générale et analytique",
      "nameEn": "General and cost accounting",
      "fr": "",
      "en": ""
    },
    {
      "group": "quant",
      "name": "Analyse des états financiers",
      "nameEn": "Financial statement analysis",
      "fr": "",
      "en": ""
    },
    {
      "group": "quant",
      "name": "Bases d'évaluation d'entreprises",
      "nameEn": "Business valuation basics",
      "fr": "",
      "en": ""
    },
    {
      "group": "quant",
      "name": "Outils de calcul et tableaux prévisionnels sous Excel",
      "nameEn": "Calculation tools and forecast tables in Excel",
      "fr": "",
      "en": ""
    },
    {
      "group": "prog",
      "name": "Python",
      "nameEn": "Python",
      "fr": "NetAcad, en cours",
      "en": "NetAcad, in progress"
    },
    {
      "group": "prog",
      "name": "SQL : requêtes, filtrage et tri",
      "nameEn": "SQL: queries, filtering and sorting",
      "fr": "SQLBolt, en cours",
      "en": "SQLBolt, in progress"
    },
    {
      "group": "prog",
      "name": "Excel avancé",
      "nameEn": "Advanced Excel",
      "fr": "XLOOKUP, SUMIFS, tableaux croisés dynamiques",
      "en": "XLOOKUP, SUMIFS, pivot tables"
    },
    {
      "group": "tools",
      "name": "Word, PowerPoint",
      "nameEn": "Word, PowerPoint",
      "fr": "",
      "en": ""
    },
    {
      "group": "tools",
      "name": "VS Code, Supabase, Vercel",
      "nameEn": "VS Code, Supabase, Vercel",
      "fr": "",
      "en": ""
    },
    {
      "group": "tools",
      "name": "Sage 100",
      "nameEn": "Sage 100",
      "fr": "découverte, essai 15 jours",
      "en": "discovery, 15-day trial"
    },
    {
      "group": "soft",
      "name": "Rigueur et honnêteté intellectuelle",
      "nameEn": "Rigour and intellectual honesty",
      "fr": "",
      "en": ""
    },
    {
      "group": "soft",
      "name": "Esprit analytique et quantitatif",
      "nameEn": "Analytical and quantitative mindset",
      "fr": "",
      "en": ""
    },
    {
      "group": "soft",
      "name": "Apprentissage autonome",
      "nameEn": "Self-directed learning",
      "fr": "",
      "en": ""
    },
    {
      "group": "soft",
      "name": "Organisation et résolution de problèmes",
      "nameEn": "Organisation and problem solving",
      "fr": "",
      "en": ""
    }
  ],
  "skillNoteFr": "Python et SQL sont en cours d'apprentissage (NetAcad, SQLBolt).",
  "skillNoteEn": "I am still learning Python and SQL (NetAcad, SQLBolt).",
  "edu": [
    {
      "fr": "Licence en économie et techniques quantitatives",
      "en": "Bachelor's in Economics and Quantitative Techniques",
      "detail": "Faculté Polydisciplinaire de Safi · 2026 – 2028 · en cours / ongoing"
    },
    {
      "fr": "Baccalauréat en comptabilité et gestion",
      "en": "Baccalaureate in Accounting and Management",
      "detail": "Institut Technique et Moderne La Vision, Togo · 2023 – 2025"
    }
  ]
}
