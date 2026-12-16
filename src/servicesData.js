import webDevelopmentImage from "./assets/service-web-development.jpg";
import appDevelopmentImage from "./assets/service-app-development.jpg";
import digitalMarketingImage from "./assets/service-digital-marketing.jpg";
import techConsultingImage from "./assets/service-tech-consulting.jpg";
import skillDevelopmentImage from "./assets/service-skill-development.jpg";

export const services = [
  {
    number: "01",
    slug: "web-development",
    title: "Web Development",
    category: "Digital Engineering",
    tagline: "WEB · CUSTOM PLATFORMS",
    image: webDevelopmentImage,
    imageBg: "#c7cad2",
    short: "Responsive websites and web apps tailored to your business goals.",
    detailDescription:
      "Responsive websites and web apps tailored to your business goals, engineered for clarity, speed, and dependable growth. Built with modern front-end architecture, accessible interfaces, and clean API integrations.",
    highlights: ["Custom websites and web apps", "E-commerce and API integrations", "Responsive, accessible design"],
    cta: "Start Your Web Project",
    deliverablesNote:
      "Every web build includes responsive UI engineering, semantic SEO structure, performance optimization, and clean source handover.",
    deliveryWindow:
      "Discovery and wireframes take 3–5 working days. Production builds typically ship in 2–6 weeks depending on scope and integrations.",
    supportPolicy:
      "Includes post-launch testing, deployment walkthroughs, and optional ongoing maintenance sprints as your platform evolves.",
  },
  {
    number: "02",
    slug: "app-development",
    title: "App Development",
    category: "Mobile Systems",
    tagline: "MOBILE · IOS & ANDROID",
    image: appDevelopmentImage,
    imageBg: "#eaebf0",
    short: "Mobile apps that make it easier for customers to connect with your business.",
    detailDescription:
      "Mobile apps that make it easier for customers to connect with your business across iOS and Android. Designed for intuitive everyday workflows, resilient offline-ready performance, and seamless backend connectivity.",
    highlights: ["iOS and Android apps", "Native and cross-platform development", "UX, APIs, testing, and support"],
    cta: "Build Your Application",
    deliverablesNote:
      "Covers mobile UX flows, native or cross-platform app code, push and API integrations, and store-ready release builds.",
    deliveryWindow:
      "Interactive prototypes ship within 1–2 weeks; full cross-platform releases typically complete in 4–8 weeks with iterative milestones.",
    supportPolicy:
      "Includes device QA testing, App Store and Play Store submission guidance, and post-launch version support.",
  },
  {
    number: "03",
    slug: "digital-marketing",
    title: "Digital Marketing",
    category: "Growth Strategy",
    tagline: "GROWTH · SEO & CAMPAIGNS",
    image: digitalMarketingImage,
    imageBg: "#ffffff",
    short: "Reach the right audience and grow your brand with focused digital campaigns.",
    detailDescription:
      "Reach the right audience and grow your brand with focused digital campaigns grounded in clear analytics. We align search visibility, social storytelling, and conversion tracking with measurable business outcomes.",
    highlights: ["SEO and paid search", "Social media and content strategy", "Analytics and lead generation"],
    cta: "Grow Your Business",
    deliverablesNote:
      "Includes technical & on-page SEO audits, campaign creative direction, audience targeting, and monthly performance dashboards.",
    deliveryWindow:
      "Audit and campaign roadmap launch within 5–7 working days, followed by weekly optimization and reporting cycles.",
    supportPolicy:
      "Campaigns stay transparent with full access to your ad accounts, analytics metrics, and flexible monthly retainers.",
  },
  {
    number: "04",
    slug: "tech-consulting",
    title: "Tech Consulting",
    category: "Architecture & Cloud",
    tagline: "ADVISORY · CLOUD & SECURITY",
    image: techConsultingImage,
    imageBg: "#ffffff",
    short: "Clear technical guidance to help you choose, improve, and scale your systems.",
    detailDescription:
      "Clear technical guidance to help you choose, improve, and scale your systems without guesswork. We evaluate architecture, cloud infrastructure, security posture, and engineering workflows in plain, actionable language.",
    highlights: ["Technology strategy and architecture", "Cloud and platform planning", "Security and performance reviews"],
    cta: "Talk to Our Experts",
    deliverablesNote:
      "Delivers written architecture blueprints, stack recommendations, bottleneck audits, and practical risk-mitigation roadmaps.",
    deliveryWindow:
      "Focused technical reviews complete in 3–5 working days; ongoing advisory retainers align directly with your engineering sprints.",
    supportPolicy:
      "Includes team walkthrough sessions, documentation handover, and direct follow-up reviews during implementation.",
  },
  {
    number: "05",
    slug: "skill-development",
    title: "Skill Development",
    category: "Career & Training",
    tagline: "LEARNING · HANDS-ON TRACKS",
    image: skillDevelopmentImage,
    imageBg: "#ffffff",
    short: "Build practical technology skills through guided, hands-on learning.",
    detailDescription:
      "Build practical technology skills through guided, hands-on learning shaped around real software engineering workflows. Designed for students, fresh graduates, and teams transitioning into modern development, AI, and cloud.",
    highlights: ["Programming and software development", "AI, data, and cloud fundamentals", "Project work and career mentorship"],
    cta: "Start Learning With Qyzen",
    deliverablesNote:
      "Structured curriculum covering code reviews, real-world capstone projects, portfolio guidance, and mentor feedback.",
    deliveryWindow:
      "Cohort and individual tracks run in focused 4–12 week modules with flexible scheduling and weekly project checkpoints.",
    supportPolicy:
      "Includes mentor check-ins, practical project assessments, and guidance for internship or technical interview readiness.",
  },
];

export const projectTimelineOptions = [
  "As soon as possible",
  "Within 1 month",
  "Within 1–3 months",
  "More than 3 months",
  "Just exploring",
];

export const projectEngagementOptions = [
  "Fixed Scope",
  "Dedicated Sprint",
  "Advisory & Support",
];

export const serviceTierOptions = [
  { label: "Discovery & UX", frame: "plain", summary: "Research, flows & architecture brief" },
  { label: "Core Build", frame: "warm", summary: "Full design & engineering delivery" },
  { label: "Launch & Care", frame: "dark", summary: "End-to-end build + ongoing support" },
];

export const serviceEnquiryConfig = {
  "Web Development": {
    pageTitle: "Start your web project.",
    pageDescription: "Tell us what you want your website or web application to do, and we’ll help you plan the next step.",
    sidebarTitle: "A clear brief starts a useful website.",
    sidebarDescription: "Share your goals, audience, and any existing site or tools so we can understand what you need.",
    sidebarPoints: [
      "The kind of website or web app you need.",
      "Who will use it and what they should be able to do.",
      "Any existing site, platform, or target launch date.",
    ],
    title: "Let’s shape your web project.",
    description: "Choose the closest project type, then share your requirements and preferred timing.",
    points: ["Tell us about the audience and key features.", "Include an existing website link if you have one.", "Share your ideal launch window."],
    formTitle: "Tell us about your website project.",
    formDescription: "Your answers help us understand the website or web app you have in mind.",
    focusLabel: "What do you need built?",
    focusOptions: ["Business website", "E-commerce website", "Web application", "Website redesign", "Other"],
    detailsLabel: "Website / web app requirements",
    messagePlaceholder: "What should the website or web app help people do?",
    budgetLabel: "Project budget (optional)",
    includeProjectUrl: true,
  },
  "App Development": {
    pageTitle: "Let’s plan your app.",
    pageDescription: "Tell us about the app idea, who it is for, and which devices or platforms you want to support.",
    sidebarTitle: "Start with the problem your app solves.",
    sidebarDescription: "A little context about your users and the app’s essential features helps us guide the conversation.",
    sidebarPoints: [
      "The people who will use the app and their needs.",
      "The platforms or devices you want to support.",
      "The features that matter most for a first release.",
    ],
    title: "Tell us about your app idea.",
    description: "Select the platform you have in mind and describe the main features or user experience.",
    points: ["Share whether you need iOS, Android, or both.", "Describe the core features and users.", "Tell us about any existing app or service to connect."],
    formTitle: "Share your app requirements.",
    formDescription: "We’ll use these details to understand your target platforms and app goals.",
    focusLabel: "Target platform",
    focusOptions: ["iOS", "Android", "iOS and Android", "Cross-platform app", "Not sure yet"],
    detailsLabel: "App idea and key features",
    messagePlaceholder: "What should the app help users do?",
    budgetLabel: "Project budget (optional)",
    includeProjectUrl: true,
  },
  "Digital Marketing": {
    pageTitle: "Grow your digital presence.",
    pageDescription: "Tell us about your audience, marketing goals, and the channels you want to improve.",
    sidebarTitle: "Good marketing starts with clear goals.",
    sidebarDescription: "Share what you want to achieve and what you have already tried so we can focus the discussion.",
    sidebarPoints: [
      "Your business, audience, and current online presence.",
      "The goals you want to prioritize.",
      "Any channels or campaigns you already use.",
    ],
    title: "What would you like to grow?",
    description: "Choose the area you want help with and tell us what success would look like for your business.",
    points: ["Describe your target audience and offer.", "Share your priority channels or campaign goals.", "Include a website or social profile link if available."],
    formTitle: "Tell us about your marketing goals.",
    formDescription: "These details help us understand the channels and outcomes that matter to you.",
    focusLabel: "What would you like help with?",
    focusOptions: ["SEO", "Social media", "Paid advertising", "Content strategy", "Analytics and lead generation", "Multiple areas"],
    detailsLabel: "Marketing goals and audience",
    messagePlaceholder: "What would you like your digital marketing to achieve?",
    budgetLabel: "Marketing budget (optional)",
    includeProjectUrl: true,
  },
  "Tech Consulting": {
    pageTitle: "Get clear technical guidance.",
    pageDescription: "Tell us about the systems, technical decisions, or challenges you would like help with.",
    sidebarTitle: "Bring us the question you need to solve.",
    sidebarDescription: "Share the current setup, constraints, and outcome you are aiming for.",
    sidebarPoints: [
      "The system, platform, or technical decision involved.",
      "What is not working or what you want to improve.",
      "Any deadlines, constraints, or existing documentation.",
    ],
    title: "What technical challenge can we help with?",
    description: "Choose the area that best fits your needs, then add the context our team should know.",
    points: ["Describe your current system or architecture.", "Share reliability, security, or performance concerns.", "Tell us what a successful outcome looks like."],
    formTitle: "Describe your consulting needs.",
    formDescription: "A few details about your current technology and goals will help us prepare.",
    focusLabel: "Area of support",
    focusOptions: ["Technology strategy", "Architecture review", "Cloud planning", "Security", "Performance", "Other"],
    detailsLabel: "Systems and technical requirements",
    messagePlaceholder: "What technical question or challenge would you like to discuss?",
    budgetLabel: "Engagement budget (optional)",
    includeProjectUrl: false,
  },
  "Skill Development": {
    pageTitle: "Find the right learning path.",
    pageDescription: "Tell us what you want to learn, your current experience, and the kind of support you are looking for.",
    sidebarTitle: "Learning works best when it fits your goals.",
    sidebarDescription: "Share your interests and experience so we can discuss suitable learning options.",
    sidebarPoints: [
      "The technology or skill area you want to learn.",
      "Your current experience and learning goals.",
      "Your preferred format or timing, if known.",
    ],
    title: "What would you like to learn?",
    description: "Choose a learning area and tell us what you hope to be able to do next.",
    points: ["Share your current experience level.", "Tell us whether you prefer guided learning or project practice.", "Include your preferred start window."],
    formTitle: "Tell us about your learning goals.",
    formDescription: "We’ll use your interests and experience to guide you toward a suitable learning path.",
    focusLabel: "Learning area",
    focusOptions: ["Web development", "App development", "Python", "AI and machine learning", "Data analytics", "Digital marketing", "UI/UX design", "Other"],
    detailsLabel: "Experience and learning goals",
    messagePlaceholder: "What would you like to learn, and what experience do you already have?",
    budgetLabel: "Training budget (optional)",
    hideBudget: true,
    includeProjectUrl: false,
  },
};

export const projectServiceOptions = services.map((service) => service.title);
