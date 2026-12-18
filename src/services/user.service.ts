import { Injectable } from "@angular/core";
import { User } from "../models/user";
import { Experience } from "../models/experience";
import { Formation } from "../models/formation";
import { Project } from "../models/project";
import { Skill } from "../models/skill";

@Injectable({
    "providedIn":"root"
})
export class UserService{

    private skills = [
        new Skill(
            "Frontend",
            "ionLogoHtml5",
            [
            "React",
            "Next.js",
            "Angular",
            "Vue.js",
            "TypeScript",
            "HTML5 / CSS3",
            "Bootstrap / CoreUI",
            "Blade (Laravel)"
            ]
        ),

        new Skill(
            "Backend",
            "ionServer",
            [
            "Python / Django / DRF",
            "Node.js",
            "Express",
            "Laravel",
            "Spring Boot",
            "REST API",
            "SQL / PostgreSQL / MySQL",
            "NoSQL / MongoDB",
            "Swagger / OpenAPI"
            ]
        ),

        new Skill(
            "Mobile",
            "ionPhonePortrait",
            [
            "Flutter / Dart",
            "Kotlin",
            "Java (Android)",
            "Android Studio",
            "Firebase",
            "SQLite",
            "Console Google Play"
            ]
        ),

        new Skill(
            "IA",
            "ionSparkles",
            [
            "Claude (Anthropic)",
            "Claude Code",
            "Mistral AI",
            "Intégration d'IA (API LLM)"
            ]
        ),

        new Skill(
            "DevOps & Déploiement",
            "ionCloudUpload",
            [
            "Docker",
            "Linux (Ubuntu / Debian)",
            "Nginx",
            "CI/CD (GitHub Actions)",
            "CI/CD (GitLab)",
            "Jest",
            "Unit tests"
            ]
        ),

        new Skill(
            "Outils",
            "ionConstruct",
            [
            "Git / GitHub",
            "Agile (Scrum)",
            "Postman",
            "Figma",
            "Jira"
            ]
        ),

        new Skill(
            "Soft Skills",
            "ionPersonCircle",
            [
            "Travail d'équipe",
            "Communication",
            "Gestion du stress",
            "Autonomie",
            "Adaptabilité",
            "Organisation",
            "Qualité rédactionnelle"
            ]
        ),

        new Skill(
            "Notions & Bases techniques",
            "ionLayersOutline",
            [
            "C",
            "Haskell",
            "Scala",
            "Programmation fonctionnelle"
            ]
        )
    ];

    private experiences = [
        new Experience("Zenith RH",
            "Développeur Full Stack",
            [
                "Maintenance et ajout de fonctionnalités sur ZenithApp, l'ATS / CRM interne, en méthodologie Agile (dailies, releases mensuelles)",
                "Intégration de l'IA pour l'amélioration des processus internes",
                "Réécriture et mise à jour du dashboard et des KPIs suite à une migration",
                "Front-end React / TypeScript avec Vite et MUI, back-end Django / DRF avec PostgreSQL"
            ],
            ["React", "TypeScript", "Vite", "MUI", "Python", "Django", "Django REST Framework", "PostgreSQL", "Mistral AI", "Prometheus", "Grafana", "GitHub Actions", "Agile/Scrum"],
            new Date(2026, 2),
            undefined,
            "https://zenith-rh.com/",
            "Paris 08",
        ),

        new Experience("Complétude",
            "Intervenant pédagogique",
            [
                "Accompagnement des collégiens et lycéens en Mathématiques et Python"
            ],
            ["Sens de l'écoute", "Aisance communicationnelle"],
            new Date(2024, 11),
            undefined,
            "https://www.completude.com",
            "Paris",
        ),

        new Experience("Meltech",
            "Freelance Développement Mobile",
            [
                "Développement mobile en méthodologie Agile avec Jira",
                "Conception, design et développement avec Flutter",
                "Intégration d'API Rest"
            ],
            ["Dart", "Flutter", "Jira", "Travail d'équipe", "State Management", "Développement mobile", "Console Google Play"],
            new Date(2025, 8),
            new Date(2025, 11),
            "https://meltech.tech",
            "Distanciel"
        ),

        new Experience("InnovQube",
            "Stage Développement PHP / Laravel",
            [
                "Développement web en méthodologie Agile",
                "Correction de bugs, documentation et création de panel admin avec Laravel Filament"
            ],
            ["PHP", "Laravel", "Filament", "Agile/Scrum", "Documentation technique", "Déploiement Linux"],
            new Date(2025, 6),
            new Date(2025, 7),
            "https://innovqube.com",
            "Distanciel"
        ),

        new Experience("GO AI Corporation",
            "Stage Développement Mobile",
            [
                "Développement d’application mobile avec Flutter et Firebase",
                "Back-oﬃce avec Django / Python, web scraping avec Selenium"
            ],
            ["Dart", "Flutter", "Python","Django", "Selenium", "Web Scraping", "Figma", "HTML", "CSS", "JavaScript", "Dashboard admin"],
            new Date(2025, 0),
            new Date(2025, 2),
            "https://goaicorporation.org/",
            "Distanciel"
        ),
        new Experience("DawnSoft",
            "Freelance Développeur Backend",
            [
                "Conception, Développement d'API REST en PHP / Laravel avec MySQL",
                "Conception, Développement d'API REST en Node.js / Express avec MongoDB",
            ],
            ["API Rest", "PHP", "Laravel", "MySQL", "Node.js","Express", "Mongoose", "MongoDB", "Mailing", "Authentification"],
            new Date(2024, 8),
            new Date(2025, 11),
            "https://www.dawnsoftbf.com/",
            "Distanciel"
        ),
    ]

    private formations = [

        new Formation(
            false,
            "Institut Galilée - USPN (Paris XIII)",
            "Master Informatique parcours Programmation Sûreté et Sécurité (P2S)",
            ["Top 5 des Masters en Informatique et Ingénierie des Systèmes 2025 (Eduniversal)"],
            new Date(2024, 8),
            new Date(2026, 8),
            "https://galilee.univ-paris13.fr/",
            "Villetaneuse, France",
            "https://galilee.univ-paris13.fr/wp-content/uploads/fiche_master_p2s.pdf"
        ),

        new Formation(
            false,
            "Faculté des Sciences de Tétouan - UAE (Maroc)",
            "Licence en Sciences Mathématiques et Informatique (SMI)",
            [
                "Mention Très Bien",
                "Distinction: Bourse Eiffel"
            ],
            new Date(2021, 8),
            new Date(2024, 7),
            "https://fs.uae.ac.ma/",
            "Tétouan, Maroc",
            ""
        ),

        new Formation(
            false,
            "Ecole Polytechnique de Ouagadougou -  Burkina Faso",
            "Classes Prepa - Mathématiques Physique et Sciences de l'Ingénieur (MPSI)",
            [
                "Mention Assez-Bien",
            ],
            new Date(2020, 8),
            new Date(2021, 7),
            "https://epo.bf",
            "Ouagadougou, Burkina Faso",
            "https://epo.bf/fr/programmes-formations/classes-preparatoires"
        ),

        new Formation(
            true,
            "ALX Africa",
            "Certficat en génie logiciel",
            ["Programmation en C, Python, HTML / CSS, JavaScript, SQL, Scripts Shell, déploiement web, etc."],
            new Date(2023, 5),
            new Date(2024, 9),
            "https://www.alxafrica.com/",
            "Distanciel",
            "https://savanna.alxafrica.com/certificates/E2BFNHc5Mx"
        ),
    ]

    private projects = [
        new Project(
            "Le Déclic",
            `
            Le Déclic est un site d'information sur l'actualité de la RDC et de sa diaspora en France. Le site public est développé avec Next.js,
            l'interface d'administration avec React, TypeScript et Vite, et l'API avec Django et PostgreSQL.
            Développé en toute autonomie et déployé sur un serveur au travers de Docker et Nginx, il succède à Etsionenparlait.info,
            une première version développée avec Laravel et hébergée sur Hostinger.
            `,
            ["Next.js", "React", "TypeScript", "Vite", "Python", "Django", "PostgreSQL", "Docker", "Nginx"],
            "ledeclic.png",
            "https://ledeclic-info.fr"
        ),

        new Project(
            "WhatSecure",
            `
            WhatSecure est mon projet de fin d'études pour l'obtention du diplôme de Licence. Il a été développé en binôme sous la supervision d'un enseignant du parcours.
            En plus d'offrir les fonctionnalités principales d'une application de messagerie (échange de texte, images, vidéos), WhatSecure a l'avantage de se verouiller
            automatiquement si un autre utilisateur tente de visualiser vos messages en même temps que vous.
            `,
            ["Dart", "Flutter", "Java", "Spring Boot", "MongoDB", "API REST", "WebSocket", "Cryptographie", "RSA", "AES"],
            "whatsecure.png",
            "https://github.com/Cheikyadam/WhatSecure"
        ),

        new Project(
            "USPN Maps",
            `
            USPN Maps est une application Android développée en Master 2. Son objectif principal est d'aider les utilisateurs à trouver les différentes salles du Campus de Villetaneuse.
            Elle propose la recherche de salles, la consultation des informations sur les salles et un itinéraire pour rejoindre les salles au sein du Campus. Les itinéraires sont obtenues
            grâce à un serveur de tuiles hébergé via Docker et Nginx. USPN Maps a été déployé sur Google Play en tests internes.
            `,
            ["Extraction de données", "Python", "Kotlin", "Android Studio", "SQL", "SQLite", "OSM", "Nginx", "Docker", "Google Play"],
            "uspn_maps.jpg",
            "https://github.com/Erreur40A/USPNMaps"
        ),

        new Project(
            "ActiLife",
            `
            ActiLife est une application Android développée en Master 1. Son but est d'aider les utilisateurs à veiller sur leur santé. Elle leur offre des 
            fonctionnalités comme les rappels de sport, de sommeil, le suivi du poids et des calories. Elle a été conçue et développée en groupe de quatre.
            `,
            ["Java", "Android Studio", "SQL", "SQLite",],
            "actilife.png",
            "https://github.com/Erreur40A/ActiLife"
        ),

        new Project(
            "Projet Client Serveur",
            `
            Ce projet d'apprentissage du langage Java a été fait en groupe de 3 en Master 1. Son but est de simuler les problèmes dans les environnements client-serveur.
            Il y'avait d'un coté les clients qui tentaient de télécharger des fichiers et de l'autre coté le serveur qui tentait de repondre aux différentes demandes.
            Il faut noter qu'une connexion sur le serveur etait coupée avec une probabilité P donnée rendant le téléchargement de blocs de fichiers fastidieux. Nous avons réussi ce 
            projet avec la note de 17/20.
            `,
            ["Java", "Thread", "Socket", "Concurrence", "ServerSocket", "File", "Système distribué"],
            "client_server.jpg",
            "https://github.com/anisbl13/Projet_java"
        ),

        new Project(
            "Architecture Distribuée Java",
            `
            C'est un projet d'apprentissage des systèmes distribués en Java réalisé en groupe de 4 en fin de licence.
            Pour mon groupe, il s'agissait de développer une application de gestion de ressources humaines. Nous avions d'un côté notre serveur de base de données MySQL que nous avons connecté à nos différentes 
            applications Java grâce à JDBC. Par besoin d'apprentissage, les interfaces ont été faites avec Java FX (utilisation de Scène Builder pour accélérer le développement) et Swing pour les versions desktop, JSP / Servlet pour le web.
            `,
            ["Java / JEE", "MySQL", "Swing", "Java FX", "Scène Builder", "JSP / Servlet", "Tomcat"],
            "archi_dist.png",
            "https://github.com/Cheikyadam/ARCHI-DISTRIBUEE"
        ),
    ]

    private user = new User(
        "Cheikyadam",
        "Cheick Adam",
        "GANDEMA",
        "Développeur logiciel",
        "cheick-adam-gandema",
        undefined,
        "pp.png",
        `<p>
            Je suis développeur Full Stack, diplômé en septembre 2026 d'un Master Informatique parcours Programmation, Sûreté et Sécurité (P2S)
            à l'Institut Galilée - Université Sorbonne Paris Nord (Paris XIII).
            Passionné par la Programmation suite à mes premiers cours de Python en première année de Classes Preparatoires, je suis également titulaire
            d'un diplôme de licence en Sciences Mathématiques et Informatique avec la Mention Très Bien obtenu à
            la faculté des Sciences de Tétouan (Université Abdelmalek Essaadi) au Maroc.
          </p>
          <p>
            Chez Zenith RH, je développe ZenithApp, l'ATS / CRM interne, avec React / TypeScript et Django / Django REST Framework, en méthodologie Agile.
            Les technologies que j'ai les plus utilisées sont Python / Django, React / TypeScript, Laravel / PHP, Java et Flutter.
            Conscient de l'évolution constante de la tech, je me forme quotidiennement
            au moyen de certifications et de plateforme d'apprentissage comme OpenClassrooms.
          </p>
          <p>
            En plus de ces excellents résultats scolaires et de ma passion pour le développement logiciel, je me distingue par une envie de trouver des solutions,
            de rechercher les meilleures et les plus simples face aux problèmes qui se présentent. Doté, d'une aisance à m'adapter aux nouvelles situations, je suis partisan
            du travail en équipe et du travail bien fait. Cela s'explique par ma capacité à aller vers les autres pour en savoir davantage et aussi leur communiquer mes idées.
            Je suis actuellement à la recherche d'un poste de développeur logiciel en CDI et je serai ravi de collaborer avec vous.
          </p>
        `,
        this.skills,
        this.experiences,
        this.formations,
        this.projects,
        "cheick_adam",
    )

    getUser():User{
        return this.user;
    }
}