/**
 * ============================================================================
 * PLAYFOLIO — SINGLE SOURCE OF TRUTH (EDITABLE ANYWHERE ON GITHUB)
 * ============================================================================
 * Edit this file from your desktop or phone on GitHub to update your profile,
 * stats, projects, highlights, social links, and music tracks across both
 * desktop and mobile views simultaneously.
 *
 * HOW TO ADD YOUR OWN MP3 FILES:
 * 1. Create a folder named `audio` next to `index.html`.
 * 2. Upload your `.mp3` files into `audio/` (e.g., `audio/late-night-code.mp3`).
 * 3. In `tracks` below, set `url: "./audio/late-night-code.mp3"`.
 * ============================================================================
 */

window.PLAYFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. PROFILE, STATS, HIGHLIGHTS & SOCIAL LINKS
  // --------------------------------------------------------------------------
  profile: {
    brandName: "My Portfolio",
    name: "Lokesh Saklani",
    initials: "LS",
    verified: true,
    shortRole: "BBA (AI & Data Science) · Builder",
    aboutRole: "BBA (AI & Data Science) · AI & Web Builder",
    location: "Dehradun, India",
    statusText: "Open to internships & collaborations",
    greetingTitle: "Hello, there!",
    greetingSubtitle: "Let's build something amazing today.",
    portraitImage: "", // Optional: "./assets/portrait.jpg" or HTTPS URL

    // Concise bio for the Right Sidebar
    sidebarBio:
      "I build practical AI workflows, interactive web apps, and data-driven solutions—combining business strategy with hands-on Python, SQL, and automation.",

    // Full bio for the About Me View
    fullBio:
      "“Data can tell you what is happening, but Psychology tells you why.”\n\nI am a BBA (AI & Data Science) student at Graphic Era Hill University (2025–2028) based in Dehradun, India, exploring the intersection of technology, data-driven insights, and consumer psychology. I build practical AI workflows, interactive web apps, and automation pipelines using Python, SQL, n8n, and local/open LLMs like Gemma AI and Llama 3.1—combining business strategy with hands-on execution.",

    // 2x2 Stats Grid (Right Sidebar)
    sidebarStats: [
      { value: "8+", label: "Projects Built" },
      { value: "3+", label: "Certifications" },
      { value: "7.0", label: "First-Year CGPA" },
      { value: "100%", label: "Commitment" }
    ],

    // 4-Column Stats Row (About Me View)
    aboutStats: [
      { value: "8+", label: "Projects Completed" },
      { value: "3+", label: "Certifications" },
      { value: "4+", label: "Hackathons & Camps" },
      { value: "7.0", label: "CGPA" }
    ],

    // Pill Skill Tags (About Me View)
    skills: [
      "Python",
      "SQL",
      "HTML/CSS",
      "n8n",
      "Gemma AI",
      "Llama 3.1",
      "Excel",
      "GitHub"
    ],

    // Popular Tech Stack Tracklist (About Me View)
    skillProficiencies: [
      { name: "Python & Data Science", category: "Core Language", level: "92%" },
      { name: "SQL & MySQL Databases", category: "Data Engineering", level: "88%" },
      { name: "HTML, CSS & Modern JS", category: "Frontend UI", level: "90%" },
      { name: "Excel & Business Analytics", category: "BI & Modeling", level: "85%" }
    ],

    // Contact Action Rows (Right Sidebar & Mobile About View)
    contacts: [
      {
        id: "email",
        label: "Email",
        subtext: "lokeshsaklani@example.com",
        buttonText: "Email",
        url: "mailto:lokeshsaklani@example.com",
        copyValue: "lokeshsaklani@example.com",
        icon: "mail"
      },
      {
        id: "github",
        label: "GitHub",
        subtext: "@lokeshsaklani07-tech",
        buttonText: "Follow",
        url: "https://github.com/lokeshsaklani07-tech",
        icon: "github"
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        subtext: "Lokesh Saklani",
        buttonText: "Connect",
        url: "https://www.linkedin.com/in/lokesh-saklani-0b8949326/",
        icon: "linkedin"
      }
    ],

    // Left Sidebar: HIGHLIGHTS & MENTORS
    highlights: [
      {
        id: "gehu",
        title: "GEHU Faculty",
        note: "BBA (AI & DS) mentorship & guidance",
        initials: "GF",
        accent: "#1DB954"
      },
      {
        id: "nss",
        title: "NSS Bhimtal Camp",
        note: "Community leadership & field teamwork",
        initials: "NB",
        accent: "#00E5FF"
      },
      {
        id: "iitr",
        title: "IIT Roorkee Workshop",
        note: "Hands-on tech & AI systems training",
        initials: "IR",
        accent: "#3D91F4"
      },
      {
        id: "hackathon",
        title: "Hackathon Teammates",
        note: "Rapid prototyping & pitch sprints",
        initials: "HT",
        accent: "#A855F7"
      }
    ],

    // Currently Working On Progress Widget (Right Sidebar)
    currentlyWorkingOn: {
      heading: "CURRENTLY WORKING ON",
      projectName: "GeoShield Uttarakhand",
      subtitle: "Drone imagery hazard detection",
      progress: 75,
      projectId: "geoshield-uttarakhand"
    },

    // Education
    education: {
      institution: "Graphic Era Hill University",
      degree: "Bachelor of Business Administration (AI & Data Science)",
      period: "August 2025 — August 2028",
      location: "Dehradun, Uttarakhand, India"
    },

    // Bottom CTA Banner (About Me View)
    workTogether: {
      title: "Let's Work Together!",
      subtitle: "Have a project or idea in mind? Let's build something amazing.",
      primaryLabel: "Connect on LinkedIn",
      primaryUrl: "https://www.linkedin.com/in/lokesh-saklani-0b8949326/",
      secondaryLabel: "Email Me",
      secondaryEmail: "lokeshsaklani@example.com"
    }
  },

  // --------------------------------------------------------------------------
  // 2. PROJECTS (FEATURED CAROUSEL, RECENTLY ADDED, TOP PROJECTS & ALL PROJECTS)
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "geoshield-uttarakhand",
      title: "GeoShield Uttarakhand",
      subtitle: "GIS Landslide & Flood Hazard Prototype",
      category: "GIS & AI",
      year: "2026",
      featuredCarousel: true,
      recentlyAdded: true,
      topProject: true,
      accentFrom: "#1DB954",
      accentTo: "#0B3B24",
      coverIcon: "map",
      mockupLabel: "GIS HAZARD RADAR • UTTARAKHAND",
      mockupMetric: "94.2% Terrain Mask",
      overview:
        "Interactive GIS prototype analyzing drone imagery to detect landslide and flood hazards across Uttarakhand, helping visualize terrain risk zones and early-warning layers.",
      techStack: ["Python", "GIS Mapping", "Computer Vision", "HTML/CSS", "Data Visualization"],
      liveDemoUrl: "https://github.com/lokeshsaklani07-tech",
      githubUrl: "https://github.com/lokeshsaklani07-tech",
      tracklist: [
        {
          number: 1,
          title: "Drone Imagery Risk Overlay",
          detail: "Processes aerial terrain tiles to flag slope instability and flood-prone corridors",
          tag: "GIS / CV",
          duration: "03:12"
        },
        {
          number: 2,
          title: "Uttarakhand Zone Dashboard",
          detail: "Interactive regional filter highlighting high-sensitivity mountain districts",
          tag: "Frontend",
          duration: "02:45"
        },
        {
          number: 3,
          title: "Early Alert Scoring",
          detail: "Combines elevation slope gradients with rainfall intensity thresholds",
          tag: "Analytics",
          duration: "02:18"
        }
      ]
    },
    {
      id: "hippo-ai",
      title: "Hippo AI",
      subtitle: "AI Student Assistant & Workflow Agent",
      category: "AI & Automation",
      year: "2026",
      featuredCarousel: true,
      recentlyAdded: true,
      topProject: true,
      accentFrom: "#00E5FF",
      accentTo: "#1E3A8A",
      coverIcon: "sparkles",
      mockupLabel: "HIPPO AI • STUDENT WORKSPACE",
      mockupMetric: "Gemma AI + Llama 3.1",
      overview:
        "An AI-powered student assistant built for Graphic Era Hill University admissions, campus FAQs, study notes, and lecture summaries using n8n workflows, Gemma AI, and Llama 3.1.",
      techStack: ["Python", "n8n", "Gemma AI", "Llama 3.1", "SQL"],
      liveDemoUrl: "https://lokeshsaklani07-tech.github.io/Playfolio/",
      githubUrl: "https://github.com/lokeshsaklani07-tech",
      tracklist: [
        {
          number: 1,
          title: "Multi-Model Routing (Gemma & Llama 3.1)",
          detail: "Matches quick study Q&A and deep document synthesis to the right open model",
          tag: "LLM",
          duration: "02:58"
        },
        {
          number: 2,
          title: "n8n Study Automation Pipeline",
          detail: "Automates reminders, note indexing, and structured revision checklists",
          tag: "n8n",
          duration: "02:34"
        },
        {
          number: 3,
          title: "SQL Knowledge Store",
          detail: "Persists tagged flashcards and topic summaries for instant recall",
          tag: "SQL",
          duration: "02:15"
        }
      ]
    },
    {
      id: "probability-presentation",
      title: "PRobability_PResentation",
      subtitle: "Interactive Probability & Stats Deck",
      category: "Data Science",
      year: "2025",
      featuredCarousel: true,
      recentlyAdded: true,
      topProject: true,
      accentFrom: "#A855F7",
      accentTo: "#3B0764",
      coverIcon: "chart",
      mockupLabel: "PROBABILITY • VISUAL DECK",
      mockupMetric: "Interactive Distributions",
      overview:
        "A visual, web-based presentation and interactive explainer breaking down core probability distributions, Bayes' theorem, and decision-making under uncertainty for learners.",
      techStack: ["HTML/CSS", "JavaScript", "Data Science", "Probability", "GitHub"],
      liveDemoUrl: "https://lokeshsaklani07-tech.github.io/PRobability_PResentation/",
      githubUrl: "https://github.com/lokeshsaklani07-tech/PRobability_PResentation",
      tracklist: [
        {
          number: 1,
          title: "Conditional Probability & Bayes Intuition",
          detail: "Step-by-step visual slides turning formulas into real-world decision intuition",
          tag: "Statistics",
          duration: "02:40"
        },
        {
          number: 2,
          title: "Interactive Slide Navigation",
          detail: "Keyboard-friendly responsive deck runnable directly in any browser",
          tag: "Web",
          duration: "02:10"
        }
      ]
    },
    {
      id: "lm741-op-amp-circuit",
      title: "LM741 Op-Amp Circuit",
      subtitle: "Analog Signal Conditioning & Lab Study",
      category: "Hardware & Lab",
      year: "2025",
      featuredCarousel: false,
      recentlyAdded: true,
      topProject: false,
      accentFrom: "#F59E0B",
      accentTo: "#78350F",
      coverIcon: "cpu",
      mockupLabel: "LM741 • ANALOG SIGNAL LAB",
      mockupMetric: "Inverting & Comparator Modes",
      overview:
        "Practical electronics lab design and documentation exploring the classic LM741 operational amplifier in inverting, non-inverting, and voltage comparator configurations.",
      techStack: ["LM741", "Analog Electronics", "Circuit Analysis", "Documentation"],
      liveDemoUrl: "https://github.com/lokeshsaklani07-tech",
      githubUrl: "https://github.com/lokeshsaklani07-tech",
      tracklist: [
        {
          number: 1,
          title: "Gain & Feedback Calibration",
          detail: "Measured closed-loop voltage gain across resistor divider ratios",
          tag: "Circuit",
          duration: "02:22"
        },
        {
          number: 2,
          title: "Comparator Threshold Testing",
          detail: "Verified clean output switching behavior for sensor-ready signals",
          tag: "Testing",
          duration: "01:55"
        }
      ]
    },
    {
      id: "consumer-psychology-insights",
      title: "Consumer Behavior Insights",
      subtitle: "Data × Psychology Decision Explorer",
      category: "Data Science",
      year: "2026",
      featuredCarousel: false,
      recentlyAdded: false,
      topProject: false,
      accentFrom: "#10B981",
      accentTo: "#064E3B",
      coverIcon: "database",
      mockupLabel: "CONSUMER PSYCHOLOGY • ANALYTICS",
      mockupMetric: "Decision Pattern Matrix",
      overview:
        "Analytical case study combining Excel/SQL behavioral datasets with consumer psychology frameworks to explain why digital users convert, churn, or hesitate.",
      techStack: ["SQL", "Excel", "Python", "Consumer Psychology"],
      liveDemoUrl: "https://www.linkedin.com/in/lokesh-saklani-0b8949326/",
      githubUrl: "https://github.com/lokeshsaklani07-tech",
      tracklist: [
        {
          number: 1,
          title: "Behavioral Funnel Queries",
          detail: "SQL cohort analysis tracking drop-off points across user journeys",
          tag: "SQL",
          duration: "02:50"
        },
        {
          number: 2,
          title: "Cognitive Bias Mapping",
          detail: "Connecting quantitative friction metrics with psychological triggers",
          tag: "Psychology",
          duration: "02:30"
        }
      ]
    },
    {
      id: "n8n-automation-hub",
      title: "n8n Workflow Hub",
      subtitle: "Automated Data & AI Task Pipelines",
      category: "AI & Automation",
      year: "2026",
      featuredCarousel: false,
      recentlyAdded: false,
      topProject: false,
      accentFrom: "#EC4899",
      accentTo: "#831843",
      coverIcon: "workflow",
      mockupLabel: "N8N • AUTOMATION FLOWS",
      mockupMetric: "Webhook -> LLM -> Sheet",
      overview:
        "Collection of practical n8n automation blueprints connecting webhooks, local LLM endpoints, spreadsheets, and notifications to eliminate repetitive manual work.",
      techStack: ["n8n", "Python", "Excel", "GitHub", "Automation"],
      liveDemoUrl: "https://github.com/lokeshsaklani07-tech",
      githubUrl: "https://github.com/lokeshsaklani07-tech",
      tracklist: [
        {
          number: 1,
          title: "Automated Digest & Reporting",
          detail: "Schedules daily summaries and syncs structured metrics into Excel/Sheets",
          tag: "Workflow",
          duration: "02:28"
        },
        {
          number: 2,
          title: "AI Triage Webhook",
          detail: "Classifies incoming requests with Gemma AI before routing notifications",
          tag: "AI Agent",
          duration: "02:14"
        }
      ]
    },
    {
      id: "playfolio-os",
      title: "Playfolio OS",
      subtitle: "Spotify-Inspired Interactive Portfolio",
      category: "Web Apps",
      year: "2026",
      featuredCarousel: false,
      recentlyAdded: true,
      topProject: false,
      accentFrom: "#EC4899",
      accentTo: "#4C0519",
      coverIcon: "globe",
      mockupLabel: "PLAYFOLIO OS • UI ENGINEERING",
      mockupMetric: "Vanilla JS + CSS Grid",
      overview:
        "Spotify-inspired interactive portfolio featuring a persistent 3-column desktop shell, real-time project search, keyboard shortcuts, and an HTML5 audio player engine.",
      techStack: ["HTML/CSS", "JavaScript", "CSS Grid", "UI/UX", "GitHub Pages"],
      liveDemoUrl: "https://lokeshsaklani07-tech.github.io/Playfolio/",
      githubUrl: "https://github.com/lokeshsaklani07-tech/Playfolio",
      tracklist: [
        {
          number: 1,
          title: "3-Column Spotify Desktop Shell",
          detail: "Responsive grid architecture collapsing cleanly into mobile drawer and bottom nav",
          tag: "UI/UX",
          duration: "02:42"
        },
        {
          number: 2,
          title: "Single-Source JSON Data Layer",
          detail: "Zero-build data.js schema editable directly from GitHub on phone or desktop",
          tag: "Architecture",
          duration: "02:05"
        }
      ]
    },
    {
      id: "silage-agri-business-model",
      title: "Silage Agri-Business Model",
      subtitle: "Unit Economics & B2B Fodder Strategy",
      category: "Business & Analytics",
      year: "2026",
      featuredCarousel: false,
      recentlyAdded: true,
      topProject: false,
      accentFrom: "#D97706",
      accentTo: "#451A03",
      coverIcon: "briefcase",
      mockupLabel: "SILAGE • AGRI UNIT ECONOMICS",
      mockupMetric: "Uttarakhand Supply Chain",
      overview:
        "Unit-economics and supply chain financial model for bagged cattle fodder micro-units in Uttarakhand, mapping procurement, packaging margins, and B2B distribution.",
      techStack: ["Excel", "Financial Modeling", "B2B Strategy", "Supply Chain"],
      liveDemoUrl: "https://lokeshsaklani07-tech.github.io/Playfolio/",
      githubUrl: "https://github.com/lokeshsaklani07-tech",
      tracklist: [
        {
          number: 1,
          title: "Micro-Unit Cost & Margin Model",
          detail: "Excel sensitivity tables modeling raw fodder procurement vs bagged retail pricing",
          tag: "Finance",
          duration: "02:55"
        },
        {
          number: 2,
          title: "Regional Distribution Blueprint",
          detail: "Last-mile B2B dairy cooperative delivery routes across hill districts",
          tag: "Strategy",
          duration: "02:20"
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 3. BACKGROUND AUDIO TRACKS (ROYALTY-FREE MP3 STREAMS / LOCAL ./audio/)
  // --------------------------------------------------------------------------
  tracks: [
    {
      id: "track-1",
      title: "Late Night Code",
      artist: "Study Beats",
      durationLabel: "03:15",
      accentFrom: "#1DB954",
      accentTo: "#0B3B24",
      coverImage: "",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
      id: "track-2",
      title: "Dehradun Dusk",
      artist: "Lo-Fi Focus",
      durationLabel: "04:08",
      accentFrom: "#00E5FF",
      accentTo: "#1E3A8A",
      coverImage: "",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
      id: "track-3",
      title: "Neural Drift",
      artist: "Ambient Synth",
      durationLabel: "03:42",
      accentFrom: "#A855F7",
      accentTo: "#3B0764",
      coverImage: "",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    }
  ]
};
