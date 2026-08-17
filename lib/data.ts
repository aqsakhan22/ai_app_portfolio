// ─────────────────────────────────────────────────────────────────────────
// All content here is sourced directly from the CV. If you land a new
// project, role, or skill, add it here — no other file needs to change.
// A couple of fields (social URLs) are placeholders because the source
// resume listed "LinkedIn" / "GitHub" without the actual link — swap in
// the real URLs below.
// ─────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Aqsa Khan",
  role: "Flutter Developer & Junior AI Engineer",
  tagline: "Three years shipping Flutter apps. Now building with Generative AI.",
  description:
    "Portfolio of Aqsa Khan, a Flutter developer transitioning into AI engineering — building production mobile apps and Generative AI / LLM-powered tools.",
  url: "https://example.com",
  email: "aqsakhan19966@gmail.com",
  phone: "0335-2990150",
  availability: "Open to Flutter & AI Engineering roles",
  resumeUrl: "/resume.pdf",
  social: {
    // TODO: replace with your real profile URLs — the source resume
    // only listed "LinkedIn" / "GitHub" as labels, not links.
    github: "https://github.com/aqsakhan22",
    linkedin: "https://www.linkedin.com/in/aqsakhandev/",
    huggingface: "https://huggingface.co/aqsahuggingface"
  }
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const hero = {
  aiLine: [
    "$ python train_cnn.py --task brain_tumor",
    "loading MRI dataset...",
    "fine-tuning pretrained CNN (transfer learning)",
    "✓ model exported — ready to deploy"
  ],
  mobileLine: {
    appName: "Novus Guard",
    screen: "Alerts",
    notification: "SOS alert sent to emergency contact"
  }
};

export const about = {
  heading: "Flutter developer, now building with AI.",
  paragraphs: [
    "I'm a software engineer with three years of experience building cross-platform Flutter apps — from real-time GPS and SOS-alert apps to a fintech research app used in production on the Play Store and App Store.",
    "I'm currently transitioning into AI and Data Science, with hands-on experience in Python, Machine Learning, Deep Learning, and Generative AI — building with LangChain, Hugging Face, Groq, Gradio, and TensorFlow.",
    "Whether it's a production Flutter app or an LLM-powered assistant deployed on Hugging Face Spaces, I care about shipping things that actually work."
  ],
  stats: [
    { label: "Years in Flutter dev", value: "3" },
    { label: "Companies shipped at", value: "3" },
    { label: "AI/GenAI projects", value: "5" },
    { label: "Published mobile apps", value: "6" }
  ]
};

export const skills = {
  ai: {
    label: "AI / Data Science / Generative AI / Machine Learning / Deep Learning",
    items: [
      "Python",
      "NumPy / Pandas",
      "Matplotlib",
      "Scikit-learn",
      "TensorFlow / Keras",
      "CNN & Transfer Learning",
       "Yolo",
       "Roboflow",
      "Computer Vision",
      "LangChain",
      "Groq API",
       "Open Api",
       "Gemini Api",
      "Sentence Transformers",
      "Embeddings / RAG",
      "Prompt Engineering",
      "Open Cv"
    ]
  },
  mobile: {
    label: "Mobile App Developer (Flutter)",
    items: [
      "Flutter",
       "UI/UX",
       "Backend Integration",
      "Dart",
      "Firebase",
      "REST APIs",
      "Provider",
      "GetX / BLoC",
      "Google Maps",
      "Push Notifications",
      "Local Storage",
      "Authentication",
       "App Publish - Android and IOS"
    ]
  },
 
  tools: {
    label: "Tools & Platforms",
    items: [
      "Android studio",
      "Git",
      "GitHub",
      "VS Code",
      "Google Colab",
      "Jupyter Notebook",
      "Gradio",
      "Hugging Face Spaces",
       "Kaggle",
       "Google Cloud Platform (Basics)",
       "AWS (Basics)",
      
    ]
  }
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  tags: ("AI" | "Mobile" | "Generative AI")[];
  stack: string[];
  metric: string;
  href?: string;
  android?:string;
  ios?:string
};

export const projects: Project[] = [
  {
  slug: "qwen-hr-policy-assistant",
  name: "Qwen HR Policy AI Assistant",
  summary:
    "HR Policy AI Assistant using Fine-Tuned Qwen + LoRA/QLoRA to answer employee HR policy questions.",
  tags: ["AI", "Generative AI"],
  stack: [
    "Generative AI",
    "Qwen",
    "LLM",
    "LoRA",
    "QLoRA",
    "Hugging Face",
    "PEFT",
    "Transformers",
    "Gradio",
    "Python",
    "Prompt Engineering"
  ],
  metric: "Fine-Tuned Qwen + LoRA HR Policy Assistant",
  href: "" // TODO: paste your Gradio / Hugging Face Space link
},

  {
    slug: "ai-medeical-chatbot",
    name: "AI Medical ChatBot - private project",
    summary:
      "AI Medical ChatBot using Griq Api + Vison",
    tags: ["AI"],
    stack: ["Generative AI", "LLM", "Groq Api","Langchain-core","prompt engineering","TTS","speech-to-text",'audio-to-text',"open cv"],
    metric: "Deployed with Gradio",
    href: "" // TODO: paste your Gradio / Hugging Face Space link
  },
  {
    slug: "ai-skin-specialist-chatbot",
    name: "AI Dermatologist ChatBot - public",
    summary:
      "AI Medical ChatBot using Griq Api + Vison",
    tags: ["AI"],
    stack: ["Generative AI", "LLM", "Groq Api","Langchain-core","prompt engineering","TTS","speech-to-text",'audio-to-text',"open cv"],
    metric: "Deployed with Gradio",
    href: "https://github.com/aqsakhan22/AI_dermatologist_advice_model" // TODO: paste your Gradio / Hugging Face Space link
  },
  {
    slug: "ai-weapon-detector",
    name: "AI Resume Reviewer",
    summary:
      "AI weapon detection using openCv Yolov8.",
    tags: ["AI"],
    stack: ["Deep Learning", "Yolov8", "Open Cv"],
    metric: "Deployed with Gradio",
    href: "https://huggingface.co/spaces/aqsahuggingface/ai_weapon_detector" // TODO: paste your Gradio / Hugging Face Space link
  },
  {
    slug: "ai-dermatologist-assistant",
    name: "AI Dermatologist Assistant",
    summary:
      "An LLM-powered assistant that offers educational skin-care guidance using prompt engineering.",
    tags: ["AI"],
    stack: ["LangChain", "Prompt Engineering", "LLMs"],
    metric: "Prompt-engineered LLM workflow",
    href: "https://huggingface.co/spaces/aqsahuggingface/AI_Dermatologist_Skin_Solution" // TODO: paste your Gradio / Hugging Face Space link
  },
  {
    slug: "ai-text-summarizer",
    name: "AI Text Summarizer",
    summary:
      "A summarization tool that supports text, PDF, and URL input, built on a Groq-hosted LLM.",
    tags: ["AI"],
    stack: ["Groq LLM", "Hugging Face Spaces"],
    metric: "Deployed on Hugging Face Spaces",
    href: "https://huggingface.co/spaces/aqsahuggingface/AI_TEXT_SUMMARIZER" // TODO: paste your Gradio / Hugging Face Space link
  },
  {
    slug: "brain-tumor-detection",
    name: "Brain Tumor Detection",
    summary:
      "A CNN with transfer learning for classifying brain tumors from MRI scans.",
    tags: ["AI"],
    stack: ["Deep Learning","TensorFlow", "CNN", "Transfer Learning"],
    metric: "Medical imaging / computer vision",
    href: "https://huggingface.co/spaces/aqsahuggingface/brain_tumor_classification" // TODO: paste your Gradio / Hugging Face Space link
  },
  {
    slug: "age-gender-prediction",
    name: "Age & Gender Prediction",
    summary: "A deep learning computer vision model that predicts age and gender from images.",
    tags: ["AI"],
    stack: ["Deep Learning","TensorFlow", "Keras", "CNN"],
    metric: "Computer vision model",
    href: "" // TODO: paste your Gradio / Hugging Face Space link
  },
  {
    slug: "bma-research-app",
    name: "BMA Research App",
    summary:
      "A financial research app built at BMA Capital Management, integrating REST APIs for real-time financial data and push notifications.",
    tags: ["Mobile"],
    stack: ["Flutter", "REST APIs", "UI/UX","Push Notifications - Firebase","Postman"],
    metric: "Published on Google Play & App Store",
    href: "" 
  },
  {
    slug: "novus-guard",
    name: "Novus Guard Pro",
    summary:
      "Two apps focused on real-time GPS tracking and SOS alerts, integrating a Laravel backend, Firebase Cloud Messaging, and geofencing.",
    tags: ["Mobile"],
    stack: ["Flutter", "Firebase Cloud Messaging","Google Map Integration", "Geofencing", "Laravel APIs"],
    metric: "Published on Google Play",
    href: "https://play.google.com/store/apps/details?id=com.novusguard" 
  },
  {
    slug: "novus-guard Solo",
    name: "Novus Guard Solo",
    summary:
      "Two apps focused on real-time GPS tracking and SOS alerts, integrating a Laravel backend, Firebase Cloud Messaging, and geofencing.",
    tags: ["Mobile"],
    stack: ["Flutter", "Firebase Cloud Messaging","Google Map Integration", "Geofencing", "Laravel APIs"],
    metric: "Published on Google Play",
    href: "https://play.google.com/store/apps/details?id=com.novusguardsolo" 
  },
  {
    slug: "Run with Kt",
    name: "Run With Kt",
    summary:
      "Run With is an online running program and community platform. It is designed and inspired by running communities to help people reach their fitness goals, while giving runners and fitness enthusiasts an inclusive hub to meet and chat with new and existing friends. This platform gives users the ability to connect with local run clubs and runners anywhere in the world!",
    tags: ["Mobile"],
    stack: ["Flutter", "Firebase Cloud Messaging","Google Map Integration", "Geofencing", "Laravel APIs"],
    metric: "Published on Google Play & AppStore",
    href:"https://play.google.com/store/apps/details?id=io.runwith.app",
    android: "https://play.google.com/store/apps/details?id=io.runwith.app",
    ios:"https://apps.apple.com/au/app/run-with/id6446652444"
  },
  {
    slug: "Book Pivot",
    name: "Book Pivot",
    summary:
      "For players to find a sports court, connect and share with other players, lift your game, book multiple sports, have recurring bookings, special rates. For venue operators to increase occupancy, have more visibility on revenue, maximize cross sport play, communicate to your audience and special marketing promotions",
    tags: ["Mobile"],
    stack: ["Flutter", "Firebase Cloud Messaging","Google Map Integration", "Laravel APIs","Stripe Payment"],
    metric: "Published on Google Play & AppStore",
    href:    "https://play.google.com/store/apps/details?id=com.bookpivot.app&pli=1",
    android: "https://play.google.com/store/apps/details?id=com.bookpivot.app&pli=1",
    ios:"https://apps.apple.com/au/app/pivot-sports/id6446862936"
  },
 
];

// Apps that shipped without a detailed write-up in the CV — shown as a
// simple list rather than full cards, so nothing here is invented.
// export const otherApps = [
//   { name: "Run with KT", platforms: "Android / iOS" },
//   { name: "Book Pivot", platforms: "Android / iOS" },
 
// ];

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  description: string;
  tags: ("AI" | "Mobile")[];
};

export const experience: ExperienceItem[] = [
  {
    period: "2024 — 2025",
    role: "Flutter Developer",
    org: "BMA Capital Management",
    description:
      "Developed and launched \"BMA Research\" and \"Virtual Trading\" apps on Google Play & App Store. Integrated REST APIs for real-time financial data, implemented push notifications, managed Google Play Console & App Store releases, and gained hands-on AWS experience.",
    tags: ["Mobile"]
  },
  {
    period: "2022 — 2024",
    role: "Flutter Developer",
    org: "Novus Altair Ltd",
    description:
      "Built \"Novus Guard Solo\" and \"Novus Guard Pro\" apps focused on real-time GPS tracking and SOS alerts. Integrated Laravel backend APIs, Firebase Cloud Messaging, and geofencing. Enhanced user security features and optimized app performance.",
    tags: ["Mobile"]
  },
  {
    period: "Remote / Freelance",
    role: "Flutter Developer",
    org: "EXE-IDEAS International",
    description:
      "Developed 3 remote Flutter apps from Figma designs to functional UI/UX. Integrated Google Maps and the Stripe payment gateway for in-app purchases, and handled backend queries and API integration.",
    tags: ["Mobile"],


  }
];

export const education = [
  {
    degree: "BS Software Engineering",
    institution: "Sir Syed University of Engineering & Technology"
  },
  {
    degree: "PGD Programme, Data Science with AI",
    institution: "NED University"
  }
];
