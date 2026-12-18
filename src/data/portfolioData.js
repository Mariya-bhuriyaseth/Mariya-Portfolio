/**
 * Centralized portfolio data grounded in Mariya Bhuriyaseth's verified resume
 * and portfolio requirements. Placeholders for external URLs are clearly marked
 * so missing links can be added without modifying UI components.
 */

import resumePdfUrl from '../assets/Mariya_Bhuriyaseth_Resume.pdf';
import certNaviotechPdf from '../assets/certificates/naviotech-cyber-security.pdf';
import certNaviotechImg from '../assets/certificates/naviotech-cyber-security.png';
import certIbmBharatCaresPdf from '../assets/certificates/ibm-bharatcares-cyber-security.pdf';
import certIbmBharatCaresImg from '../assets/certificates/ibm-bharatcares-cyber-security.png';
import certEasySkillImg from '../assets/certificates/easyskill-cyber-security.jpg';
import certGdgImg from '../assets/certificates/gdg-techsprint-ssasit.jpg';

export const PORTFOLIO_DATA = {
  profile: {
    name: "Mariya Bhuriyaseth",
    initials: "MB",
    roleBadge: "Open to Internship Opportunities",
    location: "Surat, Gujarat, India",
    email: "bhuriyasethmariya@gmail.com",
    heroHeadingLine1: "Securing Digital Frontiers.",
    heroHeadingLine2: "One Vulnerability at a Time.",
    subtitle: "Cybersecurity Enthusiast | VAPT | Security Research | Digital Forensics",
    intro:
      "I am a Computer Engineering student passionate about cybersecurity, vulnerability assessment, penetration testing, and building a safer digital environment through practical security exploration.",
    // Place your profile photo in /public/profile.jpg and set profileImageUrl: "/profile.jpg"
    profileImageUrl: "/profile.jpg",
    // Bundled resume PDF asset (also mirrored at /public/Mariya_Bhuriyaseth_Resume.pdf)
    resumePdfUrl,
    // Optional endpoint (e.g. Formspree URL) via VITE_CONTACT_ENDPOINT. Leave empty if unconfigured.
    contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || "",
    links: {
      github: "https://github.com/Mariya-bhuriyaseth",
      linkedin: "https://www.linkedin.com/in/gjcomp2024-mar022/",
    },
    targetRoles: [
      "Cybersecurity Intern",
      "VAPT Intern",
      "SOC Analyst Intern",
      "Junior Cybersecurity Analyst",
      "Digital Forensics & Security Research",
    ],
    languages: ["English", "Hindi", "Gujarati"],
    leadership: "Leader of the IST Student Chapter",
  },

  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ],

  about: {
    summary:
      "I am a Diploma in Computer Engineering student at Government Polytechnic for Girls, Surat (CGPA 9.38, Institute Rank 9), specializing in cybersecurity fundamentals, threat analysis, and hands-on security tooling.",
    narrative:
      "Through structured cybersecurity training, practical labs on TryHackMe and OWASP Juice Shop, and real-world engineering projects like DeepShield and HostAura, I focus on understanding how modern web applications fail—and how to harden them defensively.",
    highlights: [
      {
        title: "Computer Engineering Student",
        detail:
          "Pursuing a Diploma in Computer Engineering (Jun 2024 – May 2027) with a 9.38 CGPA and Institute Rank 9.",
        tag: "Academic Foundation",
      },
      {
        title: "VAPT & Web Security Focus",
        detail:
          "Hands-on practice with reconnaissance, request interception, vulnerability assessment, and OWASP Top 10 fundamentals.",
        tag: "Security Testing",
      },
      {
        title: "Security Analysis & Forensics",
        detail:
          "Interested in threat analysis, phishing/scam detection workflows, network traffic inspection, and digital forensics.",
        tag: "Threat Research",
      },
      {
        title: "Continuous Learning & Leadership",
        detail:
          "Leader of the IST Student Chapter and Top 10 finalist (out of 243 teams) at GDG TechSprint '25 Online Hackathon.",
        tag: "Community & Growth",
      },
    ],
  },

  skillCategories: [
    {
      id: "cybersecurity",
      label: "Cybersecurity",
      description: "Foundational security concepts, threat analysis, and web testing methodologies.",
      skills: [
        { name: "Vulnerability Assessment", level: "Hands-on Practice", focus: "Core Focus" },
        { name: "Penetration Testing Fundamentals", level: "Foundational", focus: "Lab Practice" },
        { name: "OWASP Top 10", level: "Foundational", focus: "Web Security" },
        { name: "Web Application Security", level: "Hands-on Practice", focus: "Core Focus" },
        { name: "Network Security", level: "Foundational", focus: "Protocol Analysis" },
        { name: "Security Analysis", level: "Project & Lab Use", focus: "Threat Triage" },
        { name: "Threat Analysis", level: "Project & Lab Use", focus: "Phishing & Scams" },
        { name: "Linux Security", level: "Foundational", focus: "CLI & Hardening" },
      ],
    },
    {
      id: "tools",
      label: "Tools",
      description: "Security distributions, proxy interceptors, scanners, and practice environments.",
      skills: [
        { name: "Kali Linux", level: "Hands-on Practice", focus: "Security OS" },
        { name: "Burp Suite", level: "Hands-on Practice", focus: "Web Proxy" },
        { name: "Nmap", level: "Foundational", focus: "Port & Service Discovery" },
        { name: "Wireshark", level: "Foundational", focus: "Packet Inspection" },
        { name: "Metasploit", level: "Foundational", focus: "Lab Exploration" },
        { name: "OWASP Juice Shop", level: "Hands-on Practice", focus: "Vulnerable Web Lab" },
        { name: "TryHackMe", level: "Active Learner", focus: "Guided Labs" },
      ],
    },
    {
      id: "programming",
      label: "Programming",
      description: "Languages and frameworks used for security tooling, scripting, and full-stack builds.",
      skills: [
        { name: "Python", level: "Project Use", focus: "Flask & Automation" },
        { name: "C", level: "Academic & Core", focus: "Systems Basics" },
        { name: "HTML", level: "Project Use", focus: "Web Markup" },
        { name: "CSS", level: "Project Use", focus: "UI Styling" },
        { name: "JavaScript", level: "Project Use", focus: "MERN & Web UI" },
        { name: "SQL", level: "Project Use", focus: "PostgreSQL & Queries" },
        { name: "Java & Dart", level: "Project Use", focus: "OOP & Flutter" },
        { name: "PHP", level: "Academic Use", focus: "Server Basics" },
      ],
    },
    {
      id: "platforms",
      label: "Platforms",
      description: "Operating systems, backend-as-a-service, and developer collaboration workflows.",
      skills: [
        { name: "Linux", level: "Daily Lab Use", focus: "Shell & Tooling" },
        { name: "Windows", level: "Daily Environment", focus: "System Use" },
        { name: "Git", level: "Project Workflow", focus: "Version Control" },
        { name: "GitHub", level: "Project Workflow", focus: "Collaboration" },
        { name: "Supabase & PostgreSQL", level: "Project Use", focus: "Auth & Database" },
        { name: "VS Code", level: "Primary IDE", focus: "Development" },
      ],
    },
  ],

  projects: [
    {
      id: "deepshield",
      title: "DeepShield",
      subtitle: "Browser-Based Scam & Phishing Detection Tool",
      category: "Cybersecurity / Security Analysis",
      status: "Completed (GTU SBTP 2026 Capstone)",
      featured: true,
      overview:
        "Individually developed GTU SBTP 2026 capstone project designed to identify potential scams and phishing threats directly in the browser through multi-vector inspection.",
      technologies: [
        "Python",
        "Flask",
        "MERN Stack",
        "VirusTotal API",
        "AbuseIPDB API",
        "JWT",
        "Chart.js",
      ],
      features: [
        "URL threat analysis and suspicious pattern inspection",
        "Phishing text scanning and QR code fraud detection",
        "Scan history dashboard with Chart.js analytics visualization",
        "Built in two architectures: rule-based Flask/Python and full MERN stack",
      ],
      contribution:
        "Designed and built individually from concept to completion, integrating VirusTotal and AbuseIPDB threat-intelligence APIs alongside JWT authentication.",
      liveDemoUrl: "https://green-sound-101b.bhuriyasethmariya.workers.dev/",
    },
    {
      id: "hostaura",
      title: "HostAura",
      subtitle: "Three-Portal Hostel Management System",
      category: "Flutter / Hostel Management System",
      status: "In Progress (~70% Complete)",
      featured: true,
      overview:
        "Collaborating in a 5-member team to build a three-portal hostel management platform comprising a Student App, Warden App, and Admin Web Dashboard for real-world hostel operations.",
      technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Git", "GitHub"],
      features: [
        "Three role-separated portals: Student App, Warden App, and Admin Web Dashboard",
        "Role-based access workflows backed by Supabase and PostgreSQL",
        "Notice Management and Maintenance-Request tracking workflows",
        "Student Leave-Request submission and Warden/Rector approval workflow",
      ],
      contribution:
        "Responsible for Notice Management, Student Leave-Request Functionality, Leave Approval Workflow, Maintenance-Request Functionality, and role-based Warden/Rector authentication & portal workflows.",
      videoUrl: "./hostaura-demo.mp4",
    },
    {
      id: "owasp-juice-shop",
      title: "OWASP Juice Shop Security Testing",
      subtitle: "Practical Web Application Vulnerability Exploration",
      category: "Web Application Security",
      status: "Hands-On Lab Practice",
      featured: false,
      overview:
        "Structured practical exploration of modern web application security weaknesses in a controlled, intentionally vulnerable training environment.",
      technologies: ["OWASP Juice Shop", "Burp Suite", "Kali Linux", "Browser DevTools"],
      features: [
        "Methodology: endpoint enumeration, HTTP request interception, and input/session inspection",
        "Vulnerability categories explored: OWASP Top 10 fundamentals including Injection, Broken Access Control, XSS, and Security Misconfiguration",
        "Analyzed how client-side checks differ from server-side enforcement",
        "Documented remediation concepts for safer input validation and authorization",
      ],
      contribution:
        "Executed hands-on testing workflows using Burp Suite proxy interception and Kali Linux utilities to understand root causes of web vulnerabilities.",
    },
    {
      id: "tryhackme-expressway",
      title: "TryHackMe – Expressway",
      subtitle: "Guided Hands-On Cybersecurity Lab Learning",
      category: "Hands-on Cybersecurity Learning",
      status: "Active Learning Path",
      featured: false,
      overview:
        "Practical lab-based cybersecurity learning covering foundational Linux operations, network reconnaissance, and defensive/offensive security concepts.",
      technologies: ["TryHackMe", "Kali Linux", "Nmap", "Linux CLI", "Networking"],
      features: [
        "Lab objectives: build familiarity with security workflows in realistic browser-accessible labs",
        "Concepts explored: network fundamentals, service enumeration, Linux security basics, and threat analysis",
        "Strengthened command-line fluency and structured problem-solving habits",
      ],
      contribution:
        "Completed guided practical exercises independently to reinforce classroom computer engineering theory with real terminal practice.",
    },
  ],

  experience: [
    {
      id: "bharatcares-intern",
      title: "Cybersecurity Intern (Remote)",
      organization: "BharatCares",
      period: "June 2026",
      status: "Completed",
      type: "15-Day Diploma Curriculum Internship",
      summary:
        "Completed a 15-day remote cybersecurity internship training program integrated into the Computer Engineering diploma curriculum.",
      details: [
        "Gained practical exposure to Linux environments, Kali Linux, and Burp Suite.",
        "Explored vulnerability assessment concepts and web application security workflows.",
        "Practiced using commonly adopted security inspection tools in structured exercises.",
      ],
    },
    {
      id: "ibm-skillsbuild",
      title: "IBM SkillsBuild – Skill Based Training",
      organization: "IBM SkillsBuild / BharatCares & CSRBOX Initiative",
      period: "Completed",
      status: "Completed",
      type: "Cybersecurity Domain Training",
      summary:
        "Completed skill-based cybersecurity training under the IBM SkillsBuild and BharatCares / CSRBOX initiative.",
      details: [
        "Covered foundational cybersecurity principles, threat awareness, and defensive security concepts.",
        "Applied structured learning modules aligned with entry-level security analyst competencies.",
      ],
    },
    {
      id: "ezskill-training",
      title: "EZSkill – Cybersecurity Training",
      organization: "EASY Skills Learning Career Academy",
      period: "Dec 5, 2024 – Jun 7, 2026",
      status: "Completed",
      type: "Two-Year Cybersecurity Training Program",
      summary:
        "Completed a two-year structured cybersecurity training program focused on practical security tools and testing environments.",
      details: [
        "Hands-on practice with Kali Linux, Burp Suite, and core security utilities.",
        "Built foundational fluency in vulnerability assessment and web security concepts.",
      ],
    },
    {
      id: "naviotech-training",
      title: "Cyber Security Training",
      organization: "NavioTech Solutions",
      period: "June – July 2026",
      status: "Completed",
      type: "Domain Training",
      summary:
        "Completed cybersecurity domain training focusing on practical security concepts and threat awareness.",
      details: [
        "Reinforced core cybersecurity fundamentals and analytical workflows.",
      ],
    },
    {
      id: "thm-expressway",
      title: "TryHackMe – Expressway",
      organization: "TryHackMe",
      period: "Ongoing Practice",
      status: "Active",
      type: "Hands-on Cybersecurity Learning",
      summary:
        "Continuous hands-on cybersecurity lab practice building practical familiarity with Linux, networking, and security testing.",
      details: [
        "Guided practical rooms covering Linux environments, enumeration, and web security concepts.",
      ],
    },
  ],

  certifications: [
    {
      id: "cert-ibm",
      title: "From Vulnerability to Defense: Cyber Security Systems",
      issuer: "BharatCares (by SMEC Trust) in collaboration with IBM",
      date: "15 Jun – 30 Jun 2026",
      category: "Certification",
      summary:
        "Completed 2-week Skill Based Training in From Vulnerability to Defense: Cyber Security Systems under the BharatCares and IBM collaboration.",
      certificateImage: certIbmBharatCaresImg,
      credentialUrl: certIbmBharatCaresPdf,
      credentialType: "pdf",
    },
    {
      id: "cert-ezskill",
      title: "Cyber Security – Certificate of Computer Training",
      issuer: "EasySkill Career Academy (Adajan, Surat)",
      date: "05 Dec 2024 – 02 Jul 2026",
      category: "Training Certificate",
      summary:
        "Completed the Cyber Security training course with Grade A (Serial No. 1754) covering Kali Linux, Burp Suite, and security tools.",
      certificateImage: certEasySkillImg,
      credentialUrl: certEasySkillImg,
      credentialType: "image",
    },
    {
      id: "cert-naviotech",
      title: "Cyber Security – Certificate of Training Completion",
      issuer: "NavioTech Solution Pvt. Ltd.",
      date: "13 Jun – 13 Jul 2026",
      category: "Certification",
      summary:
        "Completed Cyber Security training at NavioTech Solution Pvt. Ltd. (Certificate No. NTSCS2016).",
      certificateImage: certNaviotechImg,
      credentialUrl: certNaviotechPdf,
      credentialType: "pdf",
    },
    {
      id: "ach-gdg",
      title: "GDG TechSprint Hackathon '25 – Certificate & Top 10 Finalist",
      issuer: "GDG on Campus SSASIT & GDG on Campus GSSSIETW",
      date: "2025 – Jan 2026",
      category: "Achievement",
      summary:
        "Awarded Certificate of Participation for TechSprint Hackathon 2025 at GDG on Campus SSASIT, and achieved Top 10 out of 243 teams at TechSprint '25 Online Hackathon (GDG on Campus GSSSIETW).",
      certificateImage: certGdgImg,
      credentialUrl: certGdgImg,
      credentialType: "image",
    },
    {
      id: "ach-ist",
      title: "Leader of the IST Student Chapter",
      issuer: "IST Student Chapter",
      date: "Leadership Role",
      category: "Community & Leadership",
      summary:
        "Serving as Leader of the IST Student Chapter, fostering technical peer collaboration and student engagement.",
      certificateImage: "",
      credentialUrl: "",
      credentialType: "",
    },
  ],

  education: [
    {
      id: "diploma-ce",
      degree: "Diploma in Computer Engineering",
      institution: "Government Polytechnic for Girls, Surat",
      period: "Jun 2024 – Expected May 2027",
      status: "In Progress",
      metrics: [
        { label: "CGPA", value: "9.38" },
        { label: "Institute Rank", value: "9" },
        { label: "Expected Completion", value: "2027" },
      ],
      highlights: [
        "Core coursework in Computer Engineering, Programming (C, Python, Java, SQL), and Systems.",
        "Completed 15-day remote Cybersecurity Internship Training (BharatCares) as part of curriculum.",
      ],
    },
    {
      id: "ssc",
      degree: "Secondary School Certificate (Class 10)",
      institution: "SYMGA English High School, Surat",
      period: "Completed",
      status: "Completed",
      metrics: [{ label: "Percentage", value: "77.87%" }],
      highlights: ["Strong academic foundation prior to entering Computer Engineering."],
    },
  ],
};
