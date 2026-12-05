import nvidiaImg from "./assets/certificates/nvidia.jpg";
import googleCloudImg from "./assets/certificates/google-cloud.png";
import ibmImg from "./assets/certificates/ibm.png";
import bcgxImg from "./assets/certificates/bcg-x.jpg";
import nptelImg from "./assets/certificates/nptel.jpg";
import corizoInternImg from "./assets/certificates/corizo-internship.jpg";
import corizoTrainImg from "./assets/certificates/corizo-training.jpg";


export const projects = [
    {
        id: "indiax",
        title: "IndiaX — Farm Chemical Intelligence",
        category: "AI & Machine Learning",
        status: "SIH 2026 Prototype",
        metric: "7 ML Models • 100% PHI Precision",
        featured: true,

        gradient: "from-emerald-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
        description: "SIH 2026 unified farm-level chemical intelligence and cross-domain traceability platform connecting crop pesticides, livestock antimicrobials, and regulatory compliance with 7 trained Scikit-Learn/XGBoost models.",
        architecture: "React & TypeScript Frontend → FastAPI Gateway → Scikit-Learn/XGBoost Inference Engine → Prisma ORM & PostgreSQL DB",
        highlights: [
            "7 Trained ML Classification Models for PHI Compliance",
            "Cross-domain chemical traceability (Crops & Livestock)",
            "Automated regulatory threshold violation alerts"
        ],
        tags: ["React", "TypeScript", "FastAPI", "Python ML", "Prisma", "PostgreSQL"],
        github: "https://github.com/Samxxr007/IndiaX-Unified-Farm-Chemical-Intelligence-Traceability-Platform",
        deploy: "https://frontend-ten-mauve-81.vercel.app/"
    },
    {
        id: "roadguard",
        title: "RoadGuard AI",
        category: "AI & Machine Learning",
        status: "Real-Time AI",
        metric: "YOLOv11 • <45ms CCTV GIS Tracking",
        featured: true,

        gradient: "from-cyan-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
        description: "Intelligent Smart City road surface damage detection and predictive maintenance planning system utilizing municipal CCTV video streams, YOLOv11 Computer Vision, and interactive Leaflet GIS mapping.",
        architecture: "Municipal CCTV Feed → OpenCV Frame Extraction → YOLOv11 Damage Detector (<45ms) → FastAPI GIS Spatial Service → Leaflet UI",
        highlights: [
            "Sub-45ms real-time inference on 1080p CCTV feeds",
            "Automatic pothole severity classification & GIS geotagging",
            "Predictive repair route scheduling for municipal squads"
        ],
        tags: ["React 19", "FastAPI", "YOLOv11", "OpenCV", "PostgreSQL", "Leaflet"],
        github: "https://github.com/Samxxr007/RoadGuard-AI"
    },
    {
        id: "fishconnect",
        title: "FishConnect AI",
        category: "AI & Machine Learning",
        status: "Live Production",
        metric: "AI Demand Forecast • Direct Marketplace",
        featured: true,

        gradient: "from-blue-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-blue-400 border-blue-500/30 bg-blue-500/10",
        description: "Mobile-first Next.js 14 application for coastal Indian fishermen in Tamil Nadu & Kerala featuring AI-powered marine demand forecasting, real-time ocean data, and direct bulk buyer matchmaking.",
        architecture: "Next.js 14 App Router → AI Time-Series Forecaster → Real-Time Oceanography API → Direct Bulk Buyer Match Engine",
        highlights: [
            "AI Marine catch demand forecasting charts via Recharts",
            "Direct B2B fisherman-to-buyer bulk auction engine",
            "Zero middleman fair-price realization for coastal communities"
        ],
        tags: ["Next.js 14", "AI", "TypeScript", "Recharts", "Tailwind CSS"],
        github: "https://github.com/Samxxr007/Fish-Connect",
        deploy: "https://fish-connect.vercel.app/"
    },
    {
        id: "autoship",
        title: "AutoShip Pipeline",
        category: "Systems & DevOps",
        status: "CI/CD Ecosystem",
        metric: "100% Automated Build & Deploy",
        featured: true,

        gradient: "from-purple-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-purple-400 border-purple-500/30 bg-purple-500/10",
        description: "Production-grade CI/CD ecosystem designed for automated containerization, unit testing, and continuous deployment of Next.js microservices using Docker and GitHub Actions workflows.",
        architecture: "Git Push → GitHub Actions Matrix Test → Docker Multi-Stage Image Build → Container Registry → Automated Production Deploy",
        highlights: [
            "Multi-stage Docker builds reducing image footprint by 65%",
            "Automated test runner with zero-downtime container rollout",
            "GitHub Actions workflow pipeline with instant rollback triggers"
        ],
        tags: ["DevOps", "Docker", "CI/CD", "Next.js", "GitHub Actions"],
        github: "https://github.com/Samxxr007/Autoship-Pipeline-Automation"
    },
    {
        id: "shopsphere",
        title: "ShopSphere Forensic Mirror",
        category: "AI & Machine Learning",
        status: "HackHustle AI",
        metric: "Visual DNA • Zero Return Fraud",

        gradient: "from-rose-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-rose-400 border-rose-500/30 bg-rose-500/10",
        description: "Edge AI and Cloud Forensic DNA verification pipeline engineered to eliminate return fraud through automated image tampering checks and serialized visual authentication.",
        architecture: "Product Packing Camera → Edge Feature Hash Extractor → Cloud Visual DNA Matcher → Serialized Return Verification",
        highlights: [
            "Visual fingerprinting matching items at packing vs. return",
            "Image manipulation & tampering detection at pixel level",
            "Engineered for high-volume retail supply chains"
        ],
        tags: ["Edge AI", "TypeScript", "React", "Python", "Computer Vision"],
        github: "https://github.com/Samxxr007/Fraud-Mirror-App-HackHustle"
    },
    {
        id: "crowdrisk",
        title: "Smart Crowd Risk Analysis",
        category: "AI & Machine Learning",
        status: "Surveillance AI",
        metric: "OpenCV • Real-Time Stampede Prediction",

        gradient: "from-amber-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-amber-400 border-amber-500/30 bg-amber-500/10",
        description: "AI surveillance platform for high-density public venues providing real-time crowd density analysis, motion intelligence, and stampede risk prediction using OpenCV and FastAPI.",
        architecture: "RTSP Video Stream → Optical Flow & Density Estimator → Risk Threshold Matrix → FastAPI Alert Dispatcher",
        highlights: [
            "Optical flow tracking identifying sudden panic surges",
            "Real-time density heatmaps of high-risk bottleneck zones",
            "Sub-second alert dispatch to venue operations"
        ],
        tags: ["Computer Vision", "FastAPI", "OpenCV", "Next.js 14", "Python"],
        github: "https://github.com/Samxxr007/Stampede-Alert-System-Using-CV"
    },
    {
        id: "luminary",
        title: "Luminary Studio",
        category: "Full Stack & Web",
        status: "Luxury Showcase",
        metric: "60 FPS Framer Motion • Editorial UI",

        gradient: "from-amber-800/60 via-slate-900 to-slate-950",
        badgeColor: "text-amber-300 border-amber-500/30 bg-amber-500/10",
        description: "Premium luxury-minimalist digital agency homepage demonstrating editorial UI design, smooth micro-interactions, responsive ergonomics, and high-performance React features.",
        architecture: "Next.js 14 → Tailwind CSS Layout Engine → Framer Motion Spring Animations → Vercel Edge CDN",
        highlights: [
            "Silky smooth 60 FPS viewport transitions",
            "Editorial typographic hierarchy & dynamic cursors",
            "Full mobile and tablet gesture optimization"
        ],
        tags: ["Next.js 14", "Framer Motion", "UI/UX", "Tailwind CSS"],
        github: "https://github.com/Samxxr007/Design-Agency-Home-Page",
        deploy: "https://design-agency-home-page.vercel.app"
    },
    {
        id: "droneswarm",
        title: "DroneSwarm Pathfinder",
        category: "Systems & DevOps",
        status: "DAA Capstone",
        metric: "Convex Hull & Closest Pair O(n log n)",

        gradient: "from-indigo-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
        description: "Algorithmic capstone web application applying Convex Hull and Closest-Pair algorithms for collision-free drone swarm geometric formation and dynamic delivery route planning.",
        architecture: "Geometric Coordinate Plane → Graham Scan Convex Hull Engine → Divide & Conquer Closest Pair → Interactive Canvas UI",
        highlights: [
            "O(n log n) Graham Scan bounding hull computation",
            "Dynamic obstacle evasion with proximity threshold alerts",
            "Real-time interactive canvas vector rendering"
        ],
        tags: ["Algorithms", "TypeScript", "React", "Tailwind CSS", "DAA"],
        github: "https://github.com/Samxxr007/Drone-Swarm-Path-Finder-Project"
    },
    {
        id: "skybrisk",
        title: "Skybrisk ERP App",
        category: "Full Stack & Web",
        status: "MERN Stack",
        metric: "Multi-Role RBAC • Inventory Workflow",

        gradient: "from-orange-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-orange-400 border-orange-500/30 bg-orange-500/10",
        description: "Comprehensive enterprise business ERP management system built with role-based access control, secure authentication, and inventory order workflow tracking.",
        architecture: "React Frontend → Express REST API → MongoDB Cluster → JWT Auth & RBAC Middleware",
        highlights: [
            "Granular permission matrix (Admin, Manager, Staff)",
            "Automated stock level calculations and low-inventory alerts",
            "Secure session handling with refresh tokens"
        ],
        tags: ["React", "Node.js", "Express", "MongoDB", "Material-UI"],
        github: "https://github.com/Samxxr007/Skybrisk-ERP-App",
        deploy: "https://skybrisk-erp-app.vercel.app"
    },
    {
        id: "prashikshan",
        title: "Prashikshan Learning Hub",
        category: "Full Stack & Web",
        status: "LMS Platform",
        metric: "Modular Learning • Real-Time Progress",

        gradient: "from-emerald-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
        description: "Modern training and learning management platform engineered to streamline course delivery, interactive curriculum paths, and student progress tracking.",
        architecture: "Vite + React UI → Modular Chapter State Machine → Local & Cloud Progress Storage",
        highlights: [
            "Interactive chapter progress persistence",
            "Modular curriculum architecture supporting quizzes and rich media",
            "Fluid lightweight loading built on Vite"
        ],
        tags: ["React", "LMS", "Education", "Vite", "Tailwind CSS"],
        github: "https://github.com/Samxxr007/Prashikshan",
        deploy: "https://prashikshan-ten.vercel.app"
    },
    {
        id: "rmkart",
        title: "RM-Kart Shopping App",
        category: "Full Stack & Web",
        status: "E-Commerce BFF",
        metric: "BFF Architecture • Custom JWT RBAC",

        gradient: "from-blue-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-blue-400 border-blue-500/30 bg-blue-500/10",
        description: "Interactive e-commerce marketplace platform built with Backend-for-Frontend (BFF) architecture, custom JWT validation, and multi-tier user authorization.",
        architecture: "React SPA → Dedicated BFF Layer → Product Catalog Microservice → Cart & Checkout Orchestration",
        highlights: [
            "BFF design pattern reducing redundant client API calls by 40%",
            "Stateful shopping cart with local-sync resilience",
            "Secure multi-role buyer/seller dashboards"
        ],
        tags: ["React", "Node.js", "BFF Pattern", "JWT", "E-Commerce"],
        github: "https://github.com/Samxxr007/RM-Kart-Shopping-App",
        deploy: "https://rm-kart-shopping-app.vercel.app"
    },
    {
        id: "cityclean",
        title: "CityClean360",
        category: "Systems & DevOps",
        status: "IoT Hardware",
        metric: "ESP32 Sensors • Real-Time Dispatch",

        gradient: "from-teal-900/70 via-slate-900 to-slate-950",
        badgeColor: "text-teal-400 border-teal-500/30 bg-teal-500/10",
        description: "Smart city IoT waste management dashboard integrated with ESP32 microcontrollers for real-time bin level telemetry, fire sensor alerts, and automated truck route dispatch.",
        architecture: "ESP32 Ultrasonic & Gas Sensors → Firebase Realtime DB → React Telemetry Dashboard → Automated Driver Route Trigger",
        highlights: [
            "Live ultrasonic fill-level monitoring with alert thresholds",
            "Integrated flame & smoke sensor triggers for hazard safety",
            "Real-time visual map telemetry for city sanitation fleets"
        ],
        tags: ["React", "IoT", "ESP32", "Firebase", "Dashboard"],
        github: "https://github.com/Samxxr007/Cityclean360"
    }
];

export const experiences = [
    {
        id: "truck-hai",
        role: "React Native Developer",
        type: "Active Internship",
        company: "Truck Hai",
        subline: "Logistics & Freight Mobility",
        location: "India · Remote",
        period: "Jul 2026 - Present",
        isCurrent: true,

        points: [
            { label: "Cross-Platform Mobile Engineering", desc: "Architected and built core screens for the Truck Hai driver & fleet app using React Native, Expo, TypeScript, and Go." },
            { label: "Backend & Microservices", desc: "Contributed to high-throughput backend services in Go, integrating REST APIs with optimized payload latency." },
            { label: "Relational Database Testing", desc: "Engineered PostgreSQL schemas, queries, and migrations for local development workflows and integration test suites." },
            { label: "Team Velocity & Quality", desc: "Managed pull requests, peer code reviews, and followed weekly Agile sprints to rapidly ship driver dispatch and tracking features." }
        ],
        skills: ["React Native", "Expo", "TypeScript", "Go (Golang)", "PostgreSQL", "REST APIs", "Agile Sprint"]
    },
    {
        id: "skybrisk",
        role: "Web Developer Intern",
        type: "Enterprise ERP",
        company: "The Skybrisk",
        subline: "Enterprise Business Systems",
        location: "Remote",
        period: "Feb 2026 - Apr 2026",
        isCurrent: false,

        points: [
            { label: "Enterprise ERP Architecture", desc: "Developed and deployed a production-grade ERP web platform using MERN Stack and Material-UI." },
            { label: "RBAC Security", desc: "Built a multi-tier Role-Based Access Control authorization engine, securing sensitive administrative and client records." },
            { label: "Workflow Optimization", desc: "Streamlined data entry workflows, reducing operational friction across inventory, invoicing, and order pipelines." }
        ],
        skills: ["React", "Node.js", "Express", "MongoDB", "Material-UI", "RBAC Engine", "JWT"]
    },
    {
        id: "rmkart",
        role: "Full Stack Intern",
        type: "E-Commerce Platform",
        company: "RMkart",
        subline: "ShopSphere Platform",
        location: "Remote",
        period: "Feb 2026 - Mar 2026",
        isCurrent: false,

        points: [
            { label: "BFF Pattern Transition", desc: "Transitioned monolithic e-commerce endpoints to a decoupled Backend-for-Frontend (BFF) architecture, improving mobile responsiveness." },
            { label: "Authentication & Security", desc: "Implemented JWT token rotation and secure session management across buyer and seller portals." },
            { label: "Scalable React/Vite UI", desc: "Designed interactive product catalogs and lightning-fast checkout experiences." }
        ],
        skills: ["React", "Node.js", "BFF Pattern", "JWT Rotation", "Vite", "Tailwind CSS"]
    },
    {
        id: "corizo",
        role: "Full Stack Web Development Intern",
        type: "Engineering Training",
        company: "Corizo Edutech Pvt. Ltd.",
        subline: "Edutech Solutions",
        location: "Remote",
        period: "Jun 2025 - Aug 2025",
        isCurrent: false,

        points: [
            { label: "Hands-On Full Stack Training", desc: "Completed intensive 2-month engineering projects mastering modern web fundamentals, REST API conventions, and frontend state." },
            { label: "Code Quality", desc: "Adhered to industry coding standards, participating in mentor-guided code reviews and agile sprints." }
        ],
        skills: ["Full Stack Web", "JavaScript ES6+", "HTML5/CSS3", "REST APIs", "Git/GitHub"]
    },
    {
        id: "education",
        role: "B.Tech in Information Technology",
        type: "3rd Year Undergraduate",
        company: "SIMATS University",
        subline: "School of Engineering",
        location: "Chennai, Tamil Nadu",
        period: "2024 - Present",
        isEducation: true,

        cgpa: "9.35",
        points: [
            { label: "Academic Standing", desc: "Currently in 3rd Year (Pre-Final Year) with a 9.35 CGPA, focusing on Distributed Systems, Cloud Architecture, and Machine Learning." },
            { label: "Core Coursework", desc: "Data Structures & Algorithms, Database Management Systems (PostgreSQL), Computer Networks, and Software Engineering Principles." }
        ],
        skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Software Engineering"]
    }
];

export const certificates = [
    {
        title: "AI for All: From Basics to GenAI Practice",
        issuer: "NVIDIA Academy",
        date: "November 2025",
        image: nvidiaImg,
        verified: true,
    },
    {
        title: "Introduction to Generative AI",
        issuer: "Google Cloud / Simplilearn",
        date: "November 2025",
        image: googleCloudImg,
        verified: true,
    },
    {
        title: "AI Literacy",
        issuer: "IBM SkillsBuild",
        date: "November 2025",
        image: ibmImg,
        verified: true,
    },
    {
        title: "GenAI Job Simulation",
        issuer: "BCG X (Forage)",
        date: "November 2025",
        image: bcgxImg,
        verified: true,
    },
    {
        title: "Introduction to Internet of Things",
        issuer: "NPTEL (IIT Kharagpur)",
        date: "October 2025",
        image: nptelImg,
        verified: true,
        score: "77% / Elite",
    },
    {
        title: "Web Development Internship",
        issuer: "Mood Indigo (IIT-B) / Corizo",
        date: "July 2025",
        image: corizoInternImg,
        verified: true,
    },
    {
        title: "Web Development Training",
        issuer: "Corizo",
        date: "July 2025",
        image: corizoTrainImg,
        verified: true,
        credentialUrl: "https://credentials.corizo.in/credential/a13bc29d-3986-448b-a461-6b773f18b772"
    }
];

export const skillGroups = [
    {
        title: "Mobile & Frontend",

        skills: ["React Native", "Expo", "React 19", "Next.js 14", "TypeScript", "Tailwind CSS"]
    },
    {
        title: "Backend & Cloud",

        skills: ["Go (Golang)", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Prisma"]
    },
    {
        title: "AI & Computer Vision",

        skills: ["YOLOv11", "OpenCV", "Scikit-Learn", "REST APIs", "BFF Patterns"]
    },
    {
        title: "DevOps & Tooling",

        skills: ["Docker", "CI/CD", "GitHub Actions", "Git", "Vercel", "Render"]
    },
    {
        title: "Core Languages",

        skills: ["TypeScript", "JavaScript", "Go", "Python", "Java", "C/C++"]
    },
    {
        title: "UI/UX & Interactive",

        skills: ["Framer Motion", "Material-UI", "Recharts", "Leaflet GIS", "Responsive UI"]
    }
];