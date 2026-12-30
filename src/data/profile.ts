export interface ProjectItem {
  id: string;
  title: string;
  roleOrContext: string;
  status: string;
  stack: string[];
  problem: string;
  approach: string;
  contribution: string;
  result: string;
  summary: string;
  highlights: string[];
  metric?: {
    label: string;
    value: string;
  };
  github?: string;
  category: "research" | "engineering";
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  points: string[];
}

export interface CapabilityGroup {
  domain: string;
  level: string;
  skills: string[];
  evidence: string;
  href: string;
}

export const profile = {
  name: "Hrithik Narayan",
  handle: "firewing11244",
  roleTitle: "Software Engineering | Applied AI & Robotics",
  heroHeadline: "Building intelligent systems from research to implementation.",
  subheadline:
    "Software Engineering (Honours) student at Deakin University, exploring machine learning, robotics, and modern software development through hands-on engineering projects. Keen to join an international team.",
  location: "Melbourne, VIC",
  graduation: "Expected August 2027",
  availability: "Open to opportunities across Australia · SEL703 placement from 22 February 2027",
  cvPdfPath: "/Hrithik_Narayan_CV.pdf",
  contact: {
    phone: "+61 433 063 360",
    email: "hrithik.narayanv@gmail.com",
    github: "https://github.com/firewing11244",
    portfolio: "https://hrithik-portfolio-gold-gamma.vercel.app",
  },
  education: {
    degree: "Bachelor of Software Engineering (Honours)",
    institution: "Deakin University, Melbourne",
    expected: "Expected August 2027",
    prior: "Prior study at PSG Institute of Advanced Studies, Coimbatore, India, before transferring to Deakin.",
    certification: "French — Intermediate (DELF B1, 2021: speak, read, write)",
  },
  languages: [
    "English — IELTS 7.5",
    "French — Intermediate (DELF B1, 2021: speak, read, write)",
    "Japanese — Beginner",
    "Tamil — Conversational / Native",
    "Hindi & Telugu — Conversational",
  ],
  interestsSummary:
    "Curious about international teams and cultures; enjoys cooking Asian, Italian, Mediterranean, and Jamaican dishes.",
  capabilities: [
    {
      domain: "AI & Machine Learning",
      level: "Hands-on research",
      skills: ["Python", "Random Forest", "Temporal Features", "Cross-Validation", "Confusion Matrices", "GenAI Experimentation"],
      evidence: "Robot Execution Failure Diagnosis (SIT723/SIT792)",
      href: "/research/robot-failure-diagnosis",
    },
    {
      domain: "Robotics & Simulation",
      level: "Coursework & hardware",
      skills: ["ROS", "Docker", "Camera Sensing", "C/C++ (Foundational)"],
      evidence: "Duckietown Robotics Coursework",
      href: "/projects/duckietown-robotics",
    },
    {
      domain: "Frontend & Full-Stack",
      level: "Team & personal builds",
      skills: ["React", "TypeScript", "JavaScript", "Next.js", "Express", "HTML/CSS"],
      evidence: "NoCodeJam PR · Nestly · HRITHIK.DEV",
      href: "/projects/nocodejam-dashboard",
    },
    {
      domain: "Software Quality",
      level: "Tested workflows",
      skills: ["pytest", "Git/GitHub", "JSON Storage", "SQL (Foundational)"],
      evidence: "Expense Tracker CLI (31 unit tests)",
      href: "/projects/expense-tracker-cli",
    },
    {
      domain: "Research Direction",
      level: "Ongoing investigation",
      skills: ["Vision-Language Models", "3D Geometric Reasoning"],
      evidence: "GenAI Industrial Robotics (In Progress)",
      href: "/research/industrial-vlm-robotics",
    },
  ],
  skills: {
    programming: ["Python", "JavaScript", "TypeScript", "C/C++ (Foundational)", "Java", "SQL", "HTML/CSS"],
    frameworks: ["React", "Express", "ROS", "Docker", "pytest", "Git/GitHub", "JSON Storage"],
    aiResearch: ["GenAI Experimentation", "Random Forest", "Temporal Features", "Cross-Validation", "Confusion Matrices", "VLMs & 3D Reasoning"],
  },
  projects: [
    {
      id: "robot-failure-diagnosis",
      title: "Robot Execution Failure Diagnosis",
      roleOrContext: "SIT723 / SIT792 Research",
      status: "Completed Research",
      category: "research",
      stack: ["Python", "Random Forest", "GenAI", "UCI Force/Torque"],
      problem: "Classify and explain physical robot execution failures from multi-axis force/torque telemetry.",
      approach: "Engineered temporal force/torque features for Random Forest and benchmarked against a GenAI classifier.",
      contribution: "Designed feature pipeline, ran comparative experiments (n=18), and executed 5-fold CV (n=88).",
      result: "Comparative eval (n=18): RF 94.4% vs GenAI 55.6%. Separate 5-fold CV (n=88): RF 96.6% mean accuracy, 0.965 mean macro F1.",
      summary:
        "Investigated GenAI classification and explanation of robot execution failures vs. temporal-feature Random Forest on UCI force/torque telemetry.",
      highlights: [
        "Comparative evaluation (n=18): GenAI scored 55.6% versus 94.4% for a temporal-feature Random Forest.",
        "Separate 5-fold cross-validation (n=88): Random Forest achieved 96.6% mean accuracy and 0.965 mean macro F1.",
      ],
      metric: {
        label: "5-Fold CV (n=88)",
        value: "96.6% · 0.965 F1",
      },
    },
    {
      id: "duckietown-robotics",
      title: "Duckietown Robotics Coursework",
      roleOrContext: "Team of Two · Physical Hardware",
      status: "Completed Coursework",
      category: "engineering",
      stack: ["ROS", "Docker", "Camera Perception", "Python"],
      problem: "Enable reliable lane-following and target-tracking on resource-constrained physical robot hardware.",
      approach: "Containerized ROS perception and control nodes in Docker processing onboard camera feeds.",
      contribution: "Co-built lane-following/target-tracking loops and debugged camera and container integration issues.",
      result: "Functional lane-following and target-tracking demonstrated on physical Duckietown robot.",
      summary:
        "Implemented lane-following and target-tracking pipelines on a physical Duckietown autonomous robot.",
      highlights: [
        "Containerized perception and control nodes in Docker running over ROS.",
        "Troubleshot real-world hardware, camera calibration, and system integration issues.",
      ],
    },
    {
      id: "nocodejam-dashboard",
      title: "NoCodeJam: Learner Dashboard",
      roleOrContext: "Team Project · Merged PR",
      status: "Merged Contribution",
      category: "engineering",
      stack: ["React", "TypeScript", "Recharts", "Git"],
      problem: "Team learning dashboard relied on mock data and suffered from duplicated sections and layout bugs.",
      approach: "Implemented a Weekly XP Recharts bar chart in React/TypeScript wired to live analytics endpoints.",
      contribution: "Built Weekly XP chart, replaced mock analytics, removed duplicated UI, fixed layout bugs, resolved merge conflicts, merged via PR.",
      result: "Merged cleanly into the collaborative codebase via pull request review.",
      summary:
        "Built the Weekly XP analytics bar chart and shipped live data integration on a collaborative learning platform.",
      highlights: [
        "Replaced mock analytics with live backend data, removed duplicated UI sections, and resolved merge conflicts.",
        "Fixed responsive layout bugs and merged cleanly via team pull request review.",
      ],
    },
    {
      id: "expense-tracker-cli",
      title: "Expense Tracker CLI",
      roleOrContext: "Personal Project",
      status: "Completed",
      category: "engineering",
      stack: ["Python", "JSON", "pytest", "Layered Architecture"],
      problem: "Build a testable, maintainable CLI expense utility without coupling storage and business logic.",
      approach: "Separated responsibilities across four Python layers (models, storage, logic, CLI) with JSON persistence.",
      contribution: "Sole developer: scoped requirements, implemented layered modules with AI-assisted workflows, and built tests.",
      result: "Supports add/view/delete, category & date filters, spending summaries, and 31 passing pytest tests.",
      summary:
        "Architected a clean, modular CLI finance tool with strict separation of models, storage, business logic, and interface.",
      highlights: [
        "Supports add/view/delete operations, category & date filtering, spending summaries, and JSON persistence.",
        "Validated end-to-end with 31 passing pytest tests.",
      ],
    },
    {
      id: "nestly-mortgage",
      title: "Nestly Mortgage Planner",
      roleOrContext: "Personal Full-Stack App",
      status: "In Progress",
      category: "engineering",
      stack: ["React", "TypeScript", "Express", "REST API"],
      problem: "Help users model mortgage repayment scenarios and interest impacts interactively.",
      approach: "React + TypeScript frontend backed by an Express REST API; AI advisory layer planned next.",
      contribution: "Sole developer designing frontend UI, Express endpoints, and repayment calculation logic.",
      result: "Repayment modelling and Express API in progress; AI backend integration is not yet complete.",
      summary:
        "Full-stack mortgage-planning platform featuring an Express REST API and interactive repayment modelling.",
      highlights: [
        "Developing interactive React/TypeScript repayment modelling backed by an Express REST API.",
        "AI-assisted advisory layer planned as the next development milestone.",
      ],
    },
    {
      id: "industrial-vlm-robotics",
      title: "GenAI Industrial Robotics Research",
      roleOrContext: "Honours Research (2 Trimesters)",
      status: "Ongoing Research",
      category: "research",
      stack: ["Vision-Language Models", "3D Reasoning", "Robotics"],
      problem: "Industrial manipulators fail on unseen objects without brittle hardcoding or massive task-specific datasets.",
      approach: "Investigating hybrid Vision-Language Models (VLMs) combined with 3D geometric reasoning.",
      contribution: "Sole Honours researcher scoping literature, architecture, and benchmark datasets.",
      result: "Zero-shot manipulation is the research goal; currently entering systematic dataset investigation.",
      summary:
        "Researching hybrid vision-language and 3D geometric reasoning for zero-shot manipulation of unseen industrial objects.",
      highlights: [
        "Combining semantic visual grounding with 3D spatial constraints as a two-trimester Honours track.",
        "Next milestone: deeper dataset investigation for unseen industrial object benchmarks.",
      ],
      metric: {
        label: "Phase",
        value: "Dataset Study",
      },
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      role: "Private French Tutor",
      organization: "Self-Employed",
      location: "Online & In-Person",
      period: "2022 – Present",
      points: [
        "Tutor students across Years 6–12, online and in person, adapting explanations to each student's needs (DELF B1 certified, 2021).",
      ],
    },
    {
      role: "General Labourer",
      organization: "Bread Solutions",
      location: "Braeside, VIC",
      period: "Feb 2026 – Jun 2026",
      points: [
        "Supported bread production across mixing, pick-packing, and dispatch preparation in a fast-paced environment, gaining hands-on exposure to production planning processes.",
      ],
    },
    {
      role: "Design Lead",
      organization: "Deakin Student Club (Deakin Tamil Club)",
      location: "Deakin University",
      period: "Jul 2025 – Nov 2025",
      points: [
        "Designed the promotional banner for the club's meet-and-greet event.",
      ],
    },
    {
      role: "Tournament Team Lead",
      organization: "Community eSports",
      location: "Regional / Online",
      period: "Leadership",
      points: [
        "Led registration and organisation for two small inter-community tournaments.",
      ],
    },
  ] satisfies ExperienceItem[],
  atelier: {
    superbikes: [
      {
        name: "BMW S1000RR",
        image: "/images/s1000rr-telemetry.svg",
        tag: "999cc Inline-4 · ShiftCam",
        caption: "Precision 6-axis IMU electronics, dynamic traction control, and symmetrical twin-spar chassis telemetry.",
      },
      {
        name: "Aprilia Tuono V4",
        image: "/images/tuono-v4-telemetry.svg",
        tag: "1077cc 65° V4 · APRC",
        caption: "Raw V4 torque curve paired with Aprilia Performance Ride Control (APRC) wheelie, launch, and engine-brake maps.",
      },
    ],
    novelScenes: [
      {
        title: "The Temple's Threshold",
        scene: "Part One · Opening Scene",
        image: "/images/novel-temple-threshold.jpg",
        caption: "Malrik, Kaelen, and Aedric arrive before the rune-carved mountain archway where the Voidborn corruption began.",
      },
      {
        title: "The Cursed Blade",
        scene: "Part One · Central Chamber",
        image: "/images/novel-cursed-blade.jpg",
        caption: "The sentient obsidian blade pulsing on the stone altar while the Voidborn hesitate in the outer shadows.",
      },
      {
        title: "The Shattered Sky — Auriniel",
        scene: "Malrik's Dream · Forgotten Life",
        image: "/images/novel-shattered-sky.jpg",
        caption: "Auriniel—tattered gold-and-black wings above the dark reflective pool under a torn celestial sky.",
      },
    ],
    disciplines: [
      { label: "Superbikes & Telemetry", value: "BMW S1000RR · Tuono V4", detail: "Obsessed with inline-4 / V4 engineering, 6-axis IMU electronics, and precision control." },
      { label: "3x3 Rubik's Cube", value: "Sub-40s Solve", detail: "Algorithmic pattern recognition and rapid manual dexterity." },
      { label: "Athletics & Discipline", value: "Kickboxing & Gym", detail: "Deakin Kickboxing Club member and consistent strength training." },
      { label: "Culinary & Languages", value: "6 Languages · Cooking", detail: "IELTS 7.5, DELF B1, Japanese (beginner), Tamil, Hindi, Telugu; Asian, Italian, Mediterranean & Jamaican cooking." },
    ],
    ethos:
      "Driven by quiet discipline, international curiosity, and bridging rigid engineering systems with human creativity.",
  },
};
