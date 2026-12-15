import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useParams, useSearchParams } from "react-router-dom";
import ProfileCard from "./ProfileCard.jsx";
import healthcareGrowth from "./assets/community-healthcare-growth.jpeg";
import healthcareCare from "./assets/community-healthcare-care.jpeg";
import empowermentWorkshop from "./assets/community-empowerment-workshop.jpeg";
import empowermentPathways from "./assets/community-empowerment-pathways.jpeg";
import educationClassroom from "./assets/community-education-classroom.jpeg";
import educationDigitalLearning from "./assets/community-education-digital-learning.jpeg";
import blogInsightImage from "./assets/insights-ai-blog.svg";
import blogGuideImage from "./assets/insights-blog-guide.jpeg";
import caseStudyInsightImage from "./assets/insights-ai-case-study.svg";
import caseStudyFeatureImage from "./assets/insights-case-study-workflow.jpeg";
import webDevelopmentImage from "./assets/service-web-development.png";
import appDevelopmentImage from "./assets/service-app-development.png";
import digitalMarketingImage from "./assets/service-digital-marketing.png";
import techConsultingImage from "./assets/service-tech-consulting.png";
import skillDevelopmentImage from "./assets/service-skill-development.png";
import qyzenLogo from "./assets/qyzen-logo-transparent.png";
import ceiaoInfraLogo from "./assets/ceiao-infra-logo.png";
import homeCareerDevelopment from "./assets/home-career-development.jpeg";
import homeSoftwareEngineering from "./assets/home-software-engineering.jpeg";
import homeCollaborativePlanning from "./assets/home-collaborative-planning.jpeg";
import homeAiCloudInnovation from "./assets/home-ai-cloud-innovation.jpeg";
import ceoPortrait from "../CEO.jpeg";
import ctoPortrait from "../CTO.jpeg";
import cooPortrait from "../COO.jpeg";
import cmoPortrait from "../CMO.jpeg";

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL
  || (import.meta.env.DEV ? "" : "https://qyzen.onrender.com"))
  .trim()
  .replace(/\/+$/, "");

const services = [
  {
    number: "01",
    title: "Web Development",
    image: webDevelopmentImage,
    short: "Responsive websites and web apps tailored to your business goals.",
    highlights: ["Custom websites and web apps", "E-commerce and API integrations", "Responsive, accessible design"],
    cta: "Start Your Web Project",
  },
  {
    number: "02",
    title: "App Development",
    image: appDevelopmentImage,
    short: "Mobile apps that make it easier for customers to connect with your business.",
    highlights: ["iOS and Android apps", "Native and cross-platform development", "UX, APIs, testing, and support"],
    cta: "Build Your Application",
  },
  {
    number: "03",
    title: "Digital Marketing",
    image: digitalMarketingImage,
    short: "Reach the right audience and grow your brand with focused digital campaigns.",
    highlights: ["SEO and paid search", "Social media and content strategy", "Analytics and lead generation"],
    cta: "Grow Your Business",
  },
  {
    number: "04",
    title: "Tech Consulting",
    image: techConsultingImage,
    short: "Clear technical guidance to help you choose, improve, and scale your systems.",
    highlights: ["Technology strategy and architecture", "Cloud and platform planning", "Security and performance reviews"],
    cta: "Talk to Our Experts",
  },
  {
    number: "05",
    title: "Skill Development",
    image: skillDevelopmentImage,
    short: "Build practical technology skills through guided, hands-on learning.",
    highlights: ["Programming and software development", "AI, data, and cloud fundamentals", "Project work and career mentorship"],
    cta: "Start Learning With Qyzen",
  },
];

const collaborations = [
  {
    slug: "ceiao-infra",
    name: "Ceiao Infra",
    category: "Collaborator",
    image: ceiaoInfraLogo,
    summary: "A Qyzen collaboration partner based in Kundrathur, Chennai.",
    description: "The Google Maps listing places Ceiao Infra in Vazhuthalambedu, Kundrathur, within the Chennai Metropolitan Area, Tamil Nadu. Qyzen is pleased to collaborate with the company.",
    location: "Vazhuthalambedu, Kundrathur, Chennai Metropolitan Area, Tamil Nadu, India",
    url: "https://www.google.com/maps/place/Ceiao+Infra/@12.9861284,80.0940607,17.36z/data=!4m6!3m5!1s0x3a528b495fae9c7f:0x8af74b7da95c0f6b!8m2!3d12.9844932!4d80.0939881!16s%2Fg%2F11p7bg9829?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  },
];

const leaders = [
  {
    name: "Jeevan Kumar S",
    title: "Founder & CEO",
    handle: "jeevankumar",
    image: ceoPortrait,
    summary: "Jeevan guides Qyzen's direction, partnerships, and long-term business priorities.",
    responsibilities: ["Define company vision, mission, and long-term goals.", "Lead business strategy and major decisions.", "Identify new business opportunities and partnerships.", "Coordinate teams and monitor company performance.", "Build relationships with clients and stakeholders.", "Ensure the company achieves its objectives."],
  },
  {
    name: "Asil Jamesha T",
    title: "Chief Technology Officer",
    handle: "asiljamesha",
    image: ctoPortrait,
    summary: "Asil leads technical strategy, engineering standards, and the quality of our software.",
    responsibilities: ["Lead the company's technical development.", "Design and maintain software architecture.", "Manage development standards and code quality.", "Research and implement new technologies.", "Oversee application security and performance.", "Guide developers through technical challenges."],
  },
  {
    name: "Mohamed Ashraf M A",
    title: "Chief Operating Officer",
    handle: "mohamedashraf",
    image: cooPortrait,
    summary: "Ashraf coordinates delivery, day-to-day operations, and effective team workflows.",
    responsibilities: ["Manage daily company operations.", "Coordinate projects, teams, and workflows.", "Monitor project progress and deadlines.", "Improve operational efficiency and productivity.", "Coordinate between departments.", "Ensure projects are delivered effectively."],
  },
  {
    name: "Abdul Malik B J",
    title: "Chief Marketing Officer",
    handle: "abdulmalik",
    image: cmoPortrait,
    summary: "Malik shapes Qyzen's brand, marketing direction, and customer outreach.",
    responsibilities: ["Develop marketing and branding strategies.", "Manage social media and digital marketing.", "Build brand awareness and company visibility.", "Identify potential clients and target markets.", "Develop customer relationships.", "Support business development and lead generation."],
  },
];

const reasons = [
  ["01", "Innovative thinking", "We bring curiosity and fresh perspectives to every challenge, then turn promising ideas into practical next steps."],
  ["02", "Client-focused", "We listen closely, clarify priorities, and shape solutions around real business needs rather than assumptions."],
  ["03", "Quality development", "We value clear communication, thoughtful engineering, careful testing, and dependable delivery."],
  ["04", "Modern technologies", "We choose tools that fit the problem and your team's capabilities, supporting sustainable growth over novelty."],
  ["05", "Collaborative approach", "We work as a partner, sharing progress and decisions so your team stays involved at every step."],
  ["06", "Continuous growth", "We keep learning, refining, and improving our approach as your needs and technology evolve."],
];

const process = [
  ["01", "Understand", "We learn about your goals, users, constraints, and what success should look like."],
  ["02", "Plan", "We agree on scope, milestones, and suitable technologies before work begins."],
  ["03", "Build", "We design, develop, review progress, and test the solution with your feedback."],
  ["04", "Deliver & grow", "We prepare for launch, share handover details, and discuss ongoing improvements."],
];

const internshipDomains = [
  "Full-Stack Web Development", "Frontend Development", "Backend Development",
  "Mobile App Development", "Python Development", "AI & Machine Learning",
  "Data Analytics", "Digital Marketing", "UI/UX Design",
];

const contactInquiryTopics = [
  { label: "Join the Team", value: "Join the Team" },
  { label: "Our Community", value: "Our Community" },
  { label: "General Inquiry", value: "General Inquiry" },
];

const contactServiceOptions = [
  ...services.map((service) => service.title),
  ...contactInquiryTopics.map((topic) => topic.value),
  "Other",
];
const projectServiceOptions = services.map((service) => service.title);

const howDidYouHearOptions = [
  "Google or another search engine",
  "Social media",
  "Friend or colleague",
  "Existing Qyzen client",
  "Other",
];

const projectTimelineOptions = [
  "As soon as possible",
  "Within 1 month",
  "Within 1–3 months",
  "More than 3 months",
  "Just exploring",
];

const serviceEnquiryConfig = {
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

const contactGuidance = {
  "Join the Team": {
    pageTitle: "Take the next step with Qyzen.",
    pageDescription: "Interested in a job or internship? Introduce yourself, tell us where you want to grow, and share any relevant work.",
    sidebarTitle: "Let’s talk about your future.",
    sidebarDescription: "Whether you’re starting your career or bringing experience, tell us the kind of opportunity you’re looking for.",
    sidebarListTitle: "A useful introduction can include",
    sidebarPoints: [
      "The role, internship, or technical area you’re interested in.",
      "Your studies, experience, skills, or recent projects.",
      "A portfolio or professional profile, if available.",
    ],
    eyebrow: "CAREERS ENQUIRY",
    title: "Interested in joining Qyzen?",
    description: "Tell us what kind of opportunity you’re looking for and where your interests lie. A few details will help us understand how you’d like to contribute.",
    points: [
      "Mention whether you’re interested in a job or internship and your preferred role or domain.",
      "Share your relevant skills, studies, experience, or projects.",
      "Add a portfolio, GitHub, or LinkedIn link if you have one.",
    ],
    formTitle: "Tell us about your career interests.",
    formDescription: "Share a little about your background and the opportunity you’re looking for.",
    messagePlaceholder: "I’m interested in a job or internship in...\n\nMy relevant skills, experience, or projects include...",
    link: "Explore careers",
    href: "/careers",
  },
  "Our Community": {
    pageTitle: "Let’s explore your community idea.",
    pageDescription: "Tell us about the people you hope to support, the need you’ve identified, and the kind of digital or collaborative support you have in mind.",
    sidebarTitle: "Start with the people you want to support.",
    sidebarDescription: "We’re open to conversations about practical, community-centered ideas in healthcare, education, empowerment, and other areas.",
    sidebarListTitle: "Help us understand the idea",
    sidebarPoints: [
      "Who the community or group is and what matters to them.",
      "The challenge or opportunity you’ve noticed.",
      "What a helpful outcome or collaboration could look like.",
    ],
    eyebrow: "COMMUNITY ENQUIRY",
    title: "Let’s explore how we can support your community.",
    description: "We’re interested in ideas that use technology to create positive impact. Tell us who the idea is for and what change you hope to make.",
    points: [
      "Describe the community, group, or organization involved.",
      "Tell us about the need or challenge you’re addressing.",
      "Share the kind of collaboration or support you have in mind.",
    ],
    formTitle: "Share your community idea with us.",
    formDescription: "A little context about the people and need behind your idea will help us understand it.",
    messagePlaceholder: "The community or group I’m reaching out about is...\n\nThe need or idea I’d like to discuss is...",
    link: "Explore community focus areas",
    href: "/community",
  },
  "General Inquiry": {
    pageTitle: "Questions, ideas, and partnerships welcome.",
    pageDescription: "Have a general question, need information about Qyzen, or want to explore a collaboration? Tell us what you have in mind and we’ll help direct your enquiry.",
    sidebarTitle: "Here for questions and new ideas.",
    sidebarDescription: "Reach out about Qyzen, our services, a potential partnership, or a request that doesn’t fit another category.",
    sidebarListTitle: "Common reasons to get in touch",
    sidebarPoints: [
      "Ask about our company, capabilities, or services.",
      "Discuss a potential collaboration or partnership.",
      "Share another question, request, or idea.",
    ],
    eyebrow: "GENERAL ENQUIRY",
    title: "What would you like to discuss?",
    description: "Whether you have a question, partnership idea, or something else in mind, share a little context so we can direct your enquiry appropriately.",
    points: [
      "Tell us what your enquiry is about, such as a service, partnership, or question.",
      "Describe the outcome or information you’re looking for.",
      "Include any useful requirements or timing details.",
    ],
    formTitle: "How can we help?",
    formDescription: "Choose the closest enquiry type and tell us what you’d like to discuss.",
    messagePlaceholder: "I’m reaching out about...\n\nThe information or support I’m looking for is...",
    link: "Browse our services",
    href: "/services",
  },
};

const communityAreas = [
  {
    slug: "healthcare",
    title: "Healthcare",
    eyebrow: "HEALTH & WELLBEING",
    heading: "Technology that supports healthier communities.",
    description: "We explore how accessible digital tools can make health information easier to understand and community services easier to find. Our focus is on useful, responsible technology that supports—not replaces—qualified care.",
    cardDescription: "Accessible information, service discovery, and digital tools designed around community health needs.",
    image: healthcareGrowth,
    imageAlt: "Healthcare professional presenting a digital heart and care icons",
    images: [
      { src: healthcareGrowth, alt: "Healthcare professional presenting a digital heart and connected care icons", caption: "Digital health tools can help people navigate care services." },
      { src: healthcareCare, alt: "Clinician with a stethoscope and digital healthcare icons", caption: "Connected systems can make health resources easier to access." },
    ],
    focusAreas: [
      ["Clear health information", "Design accessible websites and resources that help people find and understand general health information."],
      ["Service discovery", "Make local services, care options, and support resources easier to discover and navigate."],
      ["Connected experiences", "Explore practical digital workflows for enquiries, referrals, and follow-up with appropriate providers."],
    ],
    steps: [
      ["01", "Listen", "Understand the community, service providers, and barriers people face."],
      ["02", "Design responsibly", "Prioritize accessible language, privacy, and clear boundaries around medical information."],
      ["03", "Build and review", "Create a focused digital experience and review it with relevant stakeholders."],
      ["04", "Improve with feedback", "Use feedback to refine navigation, usefulness, and access over time."],
    ],
  },
  {
    slug: "empowerment",
    title: "Empowerment",
    eyebrow: "ACCESS & OPPORTUNITY",
    heading: "Creating pathways to confidence and opportunity.",
    description: "Digital access and practical skills can help people participate more fully in work, learning, and community life. We’re interested in tools and experiences that make those opportunities easier to reach.",
    cardDescription: "Digital confidence, practical skills, and inclusive tools that help people take their next step.",
    image: empowermentWorkshop,
    imageAlt: "Professionals celebrating growth and new opportunities",
    images: [
      { src: empowermentWorkshop, alt: "Professionals celebrating growth with connected opportunity icons", caption: "Supportive communities can open doors to skills and opportunity." },
      { src: empowermentPathways, alt: "People and growth symbols rising from an open hand", caption: "Practical skills and connected resources can help people move toward their goals." },
    ],
    focusAreas: [
      ["Digital confidence", "Create friendly learning experiences that help people build confidence using digital tools."],
      ["Practical skill building", "Support guided, hands-on learning linked to real projects and everyday needs."],
      ["Inclusive access", "Consider accessibility, language, device constraints, and different starting points in digital services."],
    ],
    steps: [
      ["01", "Understand the starting point", "Listen to participants and partners to identify needs, access gaps, and goals."],
      ["02", "Choose practical skills", "Prioritize useful skills and activities that suit the audience and their context."],
      ["03", "Learn by doing", "Create supportive opportunities to practise, ask questions, and build confidence."],
      ["04", "Connect the next step", "Help participants identify relevant learning, support, or opportunity pathways."],
    ],
  },
  {
    slug: "education",
    title: "Education",
    eyebrow: "LEARNING & SKILLS",
    heading: "Making learning more engaging and accessible.",
    description: "We see technology as a way to support educators and learners with clear, approachable digital experiences—from learning resources to practical technology education.",
    cardDescription: "Digital learning resources, practical technology education, and experiences designed for learners.",
    image: educationClassroom,
    imageAlt: "Student exploring digital learning tools in a classroom",
    images: [
      { src: educationClassroom, alt: "Student exploring digital learning tools and educational icons", caption: "Accessible digital learning can connect classroom study with new ideas." },
      { src: educationDigitalLearning, alt: "Digital education concept with a graduation cap, books, and connected learning tools", caption: "Well-designed learning spaces can help learners find resources and stay engaged." },
    ],
    focusAreas: [
      ["Learning resources", "Organize clear, accessible digital materials that are easier for learners to explore."],
      ["Technology education", "Support hands-on introductions to software, programming, and other digital skills."],
      ["Learning experiences", "Build engaging websites or applications that help educators share content and guide progress."],
    ],
    steps: [
      ["01", "Know the learners", "Understand the age group, learning goals, available devices, and classroom context."],
      ["02", "Plan the experience", "Organize content into clear steps with accessible language and useful interaction."],
      ["03", "Build and test", "Develop the resource and review it with educators and learners where possible."],
      ["04", "Keep learning", "Gather feedback and improve the experience as needs and learning goals evolve."],
    ],
  },
];

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | Qyzen Software Solutions`;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "description";
      document.head.appendChild(tag);
    }
    tag.content = description;
  }, [title, description]);
  return null;
}

function Navigation() {
  const location = useLocation();
  const islandRef = useRef(null);
  const lastScrollY = useRef(0);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [careersOpen, setCareersOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    function updateHeaderVisibility() {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 0) {
        setHeaderHidden(false);
        lastScrollY.current = currentScrollY;
      } else if (Math.abs(scrollDifference) >= 4) {
        setHeaderHidden(scrollDifference > 0);
        lastScrollY.current = currentScrollY;
      }
    }

    window.addEventListener("scroll", updateHeaderVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateHeaderVisibility);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setAboutOpen(false);
    setCareersOpen(false);
    setCommunityOpen(false);
    setInsightsOpen(false);
    setContactOpen(false);
    setHeaderHidden(false);
    lastScrollY.current = window.scrollY;
  }, [location.key]);

  useEffect(() => {
    function closeOutside(event) {
      if (islandRef.current && !islandRef.current.contains(event.target)) {
        setMenuOpen(false);
        setAboutOpen(false);
        setCareersOpen(false);
        setCommunityOpen(false);
        setInsightsOpen(false);
        setContactOpen(false);
      }
    }
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setAboutOpen(false);
        setCareersOpen(false);
        setCommunityOpen(false);
        setInsightsOpen(false);
        setContactOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const linkClass = ({ isActive }) => `nav-link${isActive ? " nav-link--active" : ""}`;

  return (
    <header className={`site-header${headerHidden ? " site-header--hidden" : ""}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Qyzen home">
          <img className="brand-logo" src={qyzenLogo} alt="" /><span className="brand-name">QYZEN</span>
        </Link>
        <nav className={`island${menuOpen ? " island--open" : ""}`} aria-label="Main navigation" ref={islandRef}>
          <button className="island-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
          <div className={`nav-content${menuOpen ? " nav-content--open" : ""}`}>
            <NavLink className={linkClass} to="/" end>Home</NavLink>
            <NavLink className={linkClass} to="/services">Services</NavLink>
            <div className={`nav-dropdown${aboutOpen ? " nav-dropdown--open" : ""}${location.pathname === "/about" || location.pathname === "/team" || location.pathname === "/collaborations" || location.pathname.startsWith("/careers") ? " nav-dropdown--active" : ""}`} onMouseEnter={() => { if (window.matchMedia("(min-width: 760px)").matches) { setAboutOpen(true); setCareersOpen(false); setCommunityOpen(false); setInsightsOpen(false); setContactOpen(false); } }} onMouseLeave={() => window.matchMedia("(min-width: 760px)").matches && setAboutOpen(false)}>
              <div className="nav-dropdown__top">
                <NavLink className={({ isActive }) => `nav-link${isActive || location.pathname === "/team" || location.pathname === "/collaborations" || location.pathname.startsWith("/careers") ? " nav-link--active" : ""}`} to="/about">About</NavLink>
                <button type="button" className="nav-caret" aria-label="Show About menu" aria-haspopup="true" aria-expanded={aboutOpen} onClick={() => { setCommunityOpen(false); setCareersOpen(false); setInsightsOpen(false); setContactOpen(false); if (window.matchMedia("(min-width: 760px)").matches) setAboutOpen(true); else setAboutOpen((open) => !open); }} />
              </div>
              <div className="dropdown-panel">
                <Link to="/about">About Qyzen</Link>
                <Link className={location.pathname === "/team" ? "dropdown-active" : ""} to="/team">Our Team</Link>
                <Link className={location.pathname === "/collaborations" ? "dropdown-active" : ""} to="/collaborations">Collaborations</Link>
                <div className={`nested-dropdown${careersOpen ? " nested-dropdown--open" : ""}`} onMouseEnter={() => window.matchMedia("(min-width: 760px)").matches && setCareersOpen(true)} onMouseLeave={() => window.matchMedia("(min-width: 760px)").matches && setCareersOpen(false)}>
                  <button type="button" className="dropdown-row" aria-expanded={careersOpen} aria-haspopup="true" onClick={() => { if (window.matchMedia("(min-width: 760px)").matches) setCareersOpen(true); else setCareersOpen((open) => !open); }}>Careers <span>›</span></button>
                  <div className="nested-panel">
                    <Link className={location.pathname === "/careers/jobs" ? "dropdown-active" : ""} to="/careers/jobs">Job Opportunities</Link>
                    <Link className={location.pathname === "/careers/internships" ? "dropdown-active" : ""} to="/careers/internships">Internship Opportunities</Link>
                  </div>
                </div>
              </div>
            </div>
            <div className={`nav-dropdown${communityOpen ? " nav-dropdown--open" : ""}${location.pathname.startsWith("/community") ? " nav-dropdown--active" : ""}`} onMouseEnter={() => { if (window.matchMedia("(min-width: 760px)").matches) { setCommunityOpen(true); setAboutOpen(false); setCareersOpen(false); setInsightsOpen(false); setContactOpen(false); } }} onMouseLeave={() => window.matchMedia("(min-width: 760px)").matches && setCommunityOpen(false)}>
              <div className="nav-dropdown__top">
                <NavLink className={({ isActive }) => `nav-link${isActive || location.pathname.startsWith("/community") ? " nav-link--active" : ""}`} to="/community">Community</NavLink>
                <button type="button" className="nav-caret" aria-label="Show Community menu" aria-haspopup="true" aria-expanded={communityOpen} onClick={() => { setAboutOpen(false); setCareersOpen(false); setInsightsOpen(false); setContactOpen(false); if (window.matchMedia("(min-width: 760px)").matches) setCommunityOpen(true); else setCommunityOpen((open) => !open); }} />
              </div>
              <div className="dropdown-panel">
                <Link className={location.pathname === "/community" ? "dropdown-active" : ""} to="/community">Community focus</Link>
                {communityAreas.map((area) => <Link className={location.pathname === `/community/${area.slug}` ? "dropdown-active" : ""} key={area.slug} to={`/community/${area.slug}`}>{area.title}</Link>)}
              </div>
            </div>
            <div className={`nav-dropdown${insightsOpen ? " nav-dropdown--open" : ""}${location.pathname.startsWith("/insights") ? " nav-dropdown--active" : ""}`} onMouseEnter={() => { if (window.matchMedia("(min-width: 760px)").matches) { setInsightsOpen(true); setAboutOpen(false); setCareersOpen(false); setCommunityOpen(false); setContactOpen(false); } }} onMouseLeave={() => window.matchMedia("(min-width: 760px)").matches && setInsightsOpen(false)}>
              <div className="nav-dropdown__top">
                <NavLink className={({ isActive }) => `nav-link${isActive || location.pathname.startsWith("/insights") ? " nav-link--active" : ""}`} to="/insights">Insights</NavLink>
                <button type="button" className="nav-caret" aria-label="Show Insights menu" aria-haspopup="true" aria-expanded={insightsOpen} onClick={() => { setAboutOpen(false); setCareersOpen(false); setCommunityOpen(false); setContactOpen(false); if (window.matchMedia("(min-width: 760px)").matches) setInsightsOpen(true); else setInsightsOpen((open) => !open); }} />
              </div>
              <div className="dropdown-panel">
                <Link className={location.pathname === "/insights/blogs" ? "dropdown-active" : ""} to="/insights/blogs">Blogs</Link>
                <Link className={location.pathname === "/insights/case-studies" ? "dropdown-active" : ""} to="/insights/case-studies">Case Studies</Link>
              </div>
            </div>
            <div className={`nav-dropdown nav-dropdown--contact${contactOpen ? " nav-dropdown--open" : ""}${location.pathname === "/contact" ? " nav-dropdown--active" : ""}`} onMouseEnter={() => { if (window.matchMedia("(min-width: 760px)").matches) { setContactOpen(true); setAboutOpen(false); setCareersOpen(false); setCommunityOpen(false); setInsightsOpen(false); } }} onMouseLeave={() => window.matchMedia("(min-width: 760px)").matches && setContactOpen(false)}>
              <div className="nav-dropdown__top">
                <NavLink className={({ isActive }) => `nav-link${isActive ? " nav-link--active" : ""}`} to="/contact">Contact Us</NavLink>
                <button type="button" className="nav-caret" aria-label="Show Contact options" aria-haspopup="true" aria-expanded={contactOpen} onClick={() => { setAboutOpen(false); setCareersOpen(false); setCommunityOpen(false); setInsightsOpen(false); if (window.matchMedia("(min-width: 760px)").matches) setContactOpen(true); else setContactOpen((open) => !open); }} />
              </div>
              <div className="dropdown-panel">
                {contactInquiryTopics.map((topic) => <Link key={topic.value} to={`/contact?service=${encodeURIComponent(topic.value)}`}>{topic.label}</Link>)}
              </div>
            </div>
          </div>
        </nav>
        <Link className="button button--nav header-cta" to="/contact">Get In Touch <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand"><img className="brand-logo" src={qyzenLogo} alt="" /><span className="brand-name">QYZEN</span></Link>
            <p className="footer-tagline">Innovate. Build. Elevate.</p>
            <p>Qyzen is a technology-driven software solutions company committed to building innovative digital experiences and helping businesses grow through technology.</p>
          </div>
          <div><h2>Company</h2><Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/team">Our Team</Link><Link to="/collaborations">Collaborations</Link><Link to="/community">Community</Link><Link to="/insights">Insights</Link><Link to="/careers">Careers</Link><Link to="/contact">Contact Us</Link></div>
          <div><h2>Services</h2>{services.map((service) => <Link key={service.number} to="/services">{service.title}</Link>)}</div>
          <div><h2>Contact</h2><a href="mailto:info.qyzen@gmail.com">info.qyzen@gmail.com</a><a href="https://www.instagram.com/qyzenofficiall" target="_blank" rel="noreferrer">@qyzenofficiall</a><span>Chennai, Tamil Nadu, India</span></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Qyzen Software Solutions. All Rights Reserved.</span><span>Innovate. Build. Elevate.</span></div>
      </div>
    </footer>
  );
}

function SiteLayout() {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.key]);
  return <><Navigation /><main><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/team" element={<TeamPage />} />
    <Route path="/collaborations/:slug" element={<CollaborationDetailPage />} />
    <Route path="/collaborations" element={<CollaborationsPage />} />
    <Route path="/project-enquiry" element={<ContactPage standalone />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/careers" element={<CareersPage />} />
    <Route path="/careers/jobs" element={<JobsPage />} />
    <Route path="/careers/jobs/apply" element={<JobApplicationPage />} />
    <Route path="/careers/internships" element={<InternshipsPage />} />
    <Route path="/community" element={<CommunityPage />} />
    {communityAreas.map((area) => <Route key={area.slug} path={`/community/${area.slug}`} element={<CommunityAreaPage area={area} />} />)}
    <Route path="/insights" element={<InsightsPage />} />
    <Route path="/insights/blogs" element={<BlogsPage />} />
    <Route path="/insights/case-studies" element={<CaseStudiesPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></main><Footer /></>;
}

function PageIntro({ eyebrow, title, description, centered = true }) {
  return <section className={`page-intro${centered ? " page-intro--centered" : ""}`}><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-intro__description">{description}</p></div></section>;
}

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return <div className={`section-heading section-heading--${align}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function CollaborationsPage() {
  return <>
    <PageMeta title="Collaborations" description="Meet the organizations collaborating with Qyzen across digital services." />
    <PageIntro eyebrow="WORKING TOGETHER" title="Our Collaborations" description="We work alongside organizations to bring focused digital services and shared ideas to life." />
    <section className="section section--white">
      <div className="container">
        <SectionHeading eyebrow="OUR COLLABORATORS" title="Our partner" description="A dedicated space to recognize the organizations collaborating with Qyzen." />
        <CollaborationCards />
      </div>
    </section>
    <CTASection title="Interested in collaborating with Qyzen?" description="Tell us about your organization and the work you’d like to explore together." button="Discuss a Collaboration" />
  </>;
}

function CollaborationCards() {
  return <div className="collaboration-grid">
    {collaborations.map((collaboration) => <article className="collaboration-card" key={collaboration.name}>
      <Link className="collaboration-card__link" to={`/collaborations/${collaboration.slug}`}>
        <img className="collaboration-card__logo" src={collaboration.image} alt={`${collaboration.name} logo`} loading="lazy" />
        <span className="collaboration-card__category">{collaboration.category}</span>
        <h2>{collaboration.name}</h2>
        <p>{collaboration.summary}</p>
        <span className="text-link">View company details <span aria-hidden="true">↗</span></span>
      </Link>
    </article>)}
  </div>;
}

function CollaborationDetailPage() {
  const { slug } = useParams();
  const collaboration = collaborations.find((item) => item.slug === slug);

  if (!collaboration) return <NotFoundPage />;

  return <>
    <PageMeta title={collaboration.name} description={`Learn about ${collaboration.name}, a Qyzen collaboration partner.`} />
    <PageIntro eyebrow="COLLABORATION PARTNER" title={collaboration.name} description={collaboration.summary} />
    <section className="section section--white">
      <div className="container collaboration-detail">
        <div className="collaboration-detail__visual">
          <img src={collaboration.image} alt={`${collaboration.name} logo`} />
        </div>
        <div className="collaboration-detail__content">
          <p className="eyebrow">ABOUT THE COMPANY</p>
          <h2>{collaboration.name}</h2>
          <p>{collaboration.description}</p>
          <dl className="collaboration-detail__facts">
            <div><dt>Location</dt><dd>{collaboration.location}</dd></div>
            <div><dt>Relationship</dt><dd>Qyzen collaboration partner</dd></div>
          </dl>
          <div className="collaboration-detail__actions">
            <a className="button button--primary" href={collaboration.url} target="_blank" rel="noreferrer">View on Google Maps <span aria-hidden="true">↗</span></a>
            <Link className="text-link" to="/collaborations">Back to Collaborations <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </section>
  </>;
}

function CTASection({ title = "Have an idea? Let's build something great together.", description = "Tell us what you’re working on. We’d love to explore how we can help.", button = "Get In Touch", to = "/contact" }) {
  return <section className="cta-section"><div className="container cta-section__inner"><div><p className="eyebrow eyebrow--light">LET'S MAKE IT HAPPEN</p><h2>{title}</h2><p>{description}</p></div><Link className="button button--light" to={to}>{button}<span aria-hidden="true">↗</span></Link></div></section>;
}

function InsightsPage() {
  return <>
    <PageMeta title="Insights" description="Explore Qyzen perspectives on artificial intelligence, software, and practical digital solutions." />
    <PageIntro eyebrow="QYZEN INSIGHTS" title="Ideas for building a more thoughtful digital future." description="Explore practical perspectives on technology and illustrative concepts showing how digital solutions can respond to real needs." />
    <section className="section section--white">
      <div className="container">
        <SectionHeading eyebrow="EXPLORE INSIGHTS" title="Learn, question, and imagine what’s possible." description="Browse our articles for practical guidance, or explore concept case studies that make potential solutions easier to picture." />
        <div className="insight-card-grid">
          <Link className="insight-card" to="/insights/blogs">
            <div className="insight-card__image"><img src={blogInsightImage} alt="Abstract illustration of an AI network and digital information" loading="lazy" /><span>01 / BLOGS</span></div>
            <div className="insight-card__content"><p className="eyebrow">PRACTICAL PERSPECTIVES</p><h2>Ideas that make technology easier to understand.</h2><p>Read about responsible AI, software development, digital products, and technology for growth.</p><span className="text-link">Explore Blogs <b>↗</b></span></div>
          </Link>
          <Link className="insight-card" to="/insights/case-studies">
            <div className="insight-card__image"><img src={caseStudyInsightImage} alt="Illustration of an AI workflow with human review and outcome stages" loading="lazy" /><span>02 / CASE STUDIES</span></div>
            <div className="insight-card__content"><p className="eyebrow">ILLUSTRATIVE CONCEPTS</p><h2>See how thoughtful digital solutions could take shape.</h2><p>Explore concept projects that connect a challenge with a considered technology approach.</p><span className="text-link">Explore Case Studies <b>↗</b></span></div>
          </Link>
        </div>
      </div>
    </section>
  </>;
}

function BlogsPage() {
  return <>
    <PageMeta title="Blogs" description="Practical articles from Qyzen on AI, software development, digital products, and technology for growth." />
    <PageIntro eyebrow="INSIGHTS / BLOGS" title="Practical technology, clearly explained." description="Explore useful perspectives on artificial intelligence, software engineering, digital growth, and how technology affects people and organizations." />
    <section className="section section--white">
      <div className="container">
        <article className="insight-feature">
          <div className="insight-feature__visual"><img src={blogGuideImage} alt="AI guide illustration showing a professional identifying a useful business problem" /></div>
          <div className="insight-feature__content">
            <p className="eyebrow">FEATURED GUIDE / ARTIFICIAL INTELLIGENCE</p>
            <h2>Start with a useful problem, not the AI trend.</h2>
            <p>AI can be valuable when it supports a clear need. Begin by finding a repetitive, low-risk task, then check whether the available information is suitable and safe to use.</p>
            <ul>
              <li>Choose a specific task and define what a better result looks like.</li>
              <li>Protect sensitive information and review the tool’s data practices.</li>
              <li>Keep a person responsible for checking important outputs.</li>
            </ul>
            <Link className="text-link" to="/contact">Discuss an idea with Qyzen <b>↗</b></Link>
          </div>
        </article>
      </div>
    </section>
    <section className="section section--soft">
      <div className="container">
        <SectionHeading eyebrow="WHAT WE WRITE ABOUT" title="Technology with purpose and people in mind." description="Our editorial themes focus on practical choices teams can make as they build and improve digital experiences." />
        <div className="insight-topic-grid">
          <article><span>01</span><h2>AI and automation</h2><p>Consider where AI may assist everyday work, how to keep human oversight, and why privacy and accuracy matter.</p></article>
          <article><span>02</span><h2>Software and product thinking</h2><p>Explore the fundamentals behind usable, accessible, maintainable websites and applications.</p></article>
          <article><span>03</span><h2>Digital growth</h2><p>Learn how clear communication, thoughtful design, and meaningful measurement support online growth.</p></article>
        </div>
      </div>
    </section>
  </>;
}

function CaseStudiesPage() {
  return <>
    <PageMeta title="Case Studies" description="Illustrative digital solution concepts from Qyzen, including responsible AI, health information, and learning experiences." />
    <PageIntro eyebrow="INSIGHTS / CASE STUDIES" title="Thoughtful technology, shaped around real needs." description="These illustrative concepts show how a digital solution might be approached. They are examples for discussion, not claims of completed client projects or measured results." />
    <section className="section section--white">
      <div className="container">
        <article className="insight-feature insight-feature--reverse">
          <div className="insight-feature__visual">
            <img className="case-study-feature-image" src={caseStudyFeatureImage} alt="Illustration of a responsible AI workflow with human review and example performance figures" />
            <p className="case-study-image-caption">Figures shown in this illustration are examples only, not verified Qyzen client results.</p>
          </div>
          <div className="insight-feature__content">
            <p className="eyebrow">CONCEPT PROJECT / RESPONSIBLE AI</p>
            <h2>Make routine enquiries easier to organize.</h2>
            <p>Imagine a team receiving a high volume of general enquiries. A carefully scoped AI assistant could suggest categories and draft a response for staff to review, while people stay in control of every message sent.</p>
            <p className="insight-feature__note">Any real implementation would need appropriate privacy safeguards, testing, and clear human oversight.</p>
          </div>
        </article>
      </div>
    </section>
    <section className="section section--soft">
      <div className="container">
        <SectionHeading eyebrow="ILLUSTRATIVE CONCEPTS" title="A clear challenge. A considered approach." description="Each example is a starting point for conversation; the right solution depends on the people, context, and requirements involved." />
        <div className="case-study-grid">
          <article><p className="eyebrow">CONCEPT 01 / AI WORKFLOW</p><h2>Enquiry organization</h2><h3>Challenge</h3><p>Teams may need a clearer way to sort incoming requests and identify what needs attention first.</p><h3>Possible approach</h3><p>Use AI to suggest a category and draft a response, with staff reviewing the content before it is used.</p></article>
          <article><p className="eyebrow">CONCEPT 02 / HEALTH INFORMATION</p><h2>Community resource hub</h2><h3>Challenge</h3><p>People can find it difficult to navigate trusted health information across many sources.</p><h3>Possible approach</h3><p>Create a mobile-friendly directory that organizes verified resources by topic and makes clear where information comes from.</p></article>
          <article><p className="eyebrow">CONCEPT 03 / LEARNING</p><h2>Learning resource discovery</h2><h3>Challenge</h3><p>Learners and educators may spend time searching through disconnected course materials.</p><h3>Possible approach</h3><p>Build a searchable learning space with curated resources, accessible design, and educator oversight for any AI-assisted suggestions.</p></article>
        </div>
        <p className="case-study-disclaimer">These scenarios are illustrative concepts created to explain possible approaches. They do not represent named clients, delivered projects, or guaranteed outcomes.</p>
      </div>
    </section>
  </>;
}

function CommunityPage() {
  return <>
    <PageMeta title="Community" description="Explore how Qyzen is interested in applying thoughtful technology to healthcare, empowerment, and education." />
    <PageIntro eyebrow="COMMUNITY & IMPACT" title="Technology that creates room for everyone." description="We’re interested in using thoughtful digital experiences to support healthier communities, wider access to opportunity, and more engaging learning." />
    <section className="section section--white">
      <div className="container">
        <SectionHeading eyebrow="OUR COMMUNITY FOCUS" title="Start with people. Build around real needs." description="Explore the areas where accessible technology, practical skills, and clear information can make a meaningful difference." />
        <div className="community-area-grid">
          {communityAreas.map((area, index) => <Link className="community-area-card" to={`/community/${area.slug}`} key={area.slug}>
            <div className="community-area-card__image"><img src={area.image} alt={area.imageAlt} loading="lazy" /><span>0{index + 1} / COMMUNITY FOCUS</span></div>
            <div className="community-area-card__content"><p className="eyebrow">{area.eyebrow}</p><h2>{area.title}</h2><p>{area.cardDescription}</p><span className="text-link">Explore {area.title.toLowerCase()} <b>↗</b></span></div>
          </Link>)}
        </div>
        <p className="community-note">These focus areas describe the kinds of community-centered digital work we’re interested in exploring. Specific initiatives depend on community needs, partners, and project scope.</p>
      </div>
    </section>
    <section className="section section--soft">
      <div className="container community-approach">
        <div><p className="eyebrow">HOW WE APPROACH IT</p><h2>Listen first. Make progress together.</h2><p>Community work should be shaped with the people it is meant to serve. We value accessible design, responsible use of technology, and a clear way to learn from feedback.</p></div>
        <div className="community-approach__steps">
          <article><span>01</span><div><h3>Listen to the community</h3><p>Learn about local goals, lived experience, access needs, and existing work.</p></div></article>
          <article><span>02</span><div><h3>Define a useful next step</h3><p>Choose a focused problem where digital support can make the experience clearer or easier.</p></div></article>
          <article><span>03</span><div><h3>Build with care</h3><p>Consider accessibility, privacy, and the realities of how people will use the solution.</p></div></article>
          <article><span>04</span><div><h3>Learn and improve</h3><p>Review feedback with partners and refine the work as needs become clearer.</p></div></article>
        </div>
      </div>
    </section>
    <CTASection title="Have a community-focused idea?" description="Tell us about the people you hope to support and the challenge you’re working on." button="Talk to Our Team" />
  </>;
}

function CommunityAreaPage({ area }) {
  return <>
    <PageMeta title={area.title} description={area.description} />
    <PageIntro eyebrow={`COMMUNITY / ${area.eyebrow}`} title={area.heading} description={area.description} />
    <section className="section section--white">
      <div className="container community-area-intro">
        <div><p className="eyebrow">A PEOPLE-FIRST APPROACH</p><h2>Technology should meet people where they are.</h2><p>Every community has different needs, resources, and priorities. We begin by listening and looking for practical ways digital tools can support existing people, services, and organizations.</p><p>Our role is to help shape clear, accessible experiences—from early planning through design and development—while keeping the intended audience involved.</p><Link className="text-link" to="/community">Back to community focus <span>↗</span></Link></div>
        <div className="community-image-grid">{area.images.map((image) => <figure key={image.src}><img src={image.src} alt={image.alt} /><figcaption>{image.caption}</figcaption></figure>)}</div>
      </div>
    </section>
    <section className="section section--soft">
      <div className="container">
        <SectionHeading eyebrow={`${area.title.toUpperCase()} / POSSIBLE FOCUS AREAS`} title="Start with a useful challenge." description="The right solution depends on the people involved, the resources available, and what would make a practical difference." />
        <div className="community-focus-grid">{area.focusAreas.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
    <section className="section section--white">
      <div className="container">
        <SectionHeading eyebrow="A COLLABORATIVE PATH" title="From listening to learning." description="We keep the path clear and collaborative, adapting each step to the needs of the community and project." />
        <div className="process-grid community-process">{area.steps.map(([number, title, text]) => <article className="process-card" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        <p className="community-note">These are areas of interest, not a list of confirmed programs or services. Any initiative would be planned with relevant community partners and participants.</p>
      </div>
    </section>
    <CTASection title={`Explore a ${area.title.toLowerCase()} idea with us.`} description="Share the challenge, the people involved, and what progress could look like." button="Start a Conversation" />
  </>;
}

const homeSlides = [
  {
    src: homeCareerDevelopment,
    alt: "Software developers learning and working together in a modern office.",
    eyebrow: "PRACTICAL TECHNOLOGY TRAINING",
    title: "Build practical skills. Grow your career.",
    description: "Learn by building real projects, get guidance from industry mentors, and prepare for your next opportunity with hands-on technology training.",
    highlights: [
      "Hands-On Project Experience",
      "Industry Mentorship",
      "Practical Technology Training",
      "Career Development Opportunities",
    ],
  },
  {
    src: homeSoftwareEngineering,
    alt: "A software team collaborating on applications and digital products.",
    eyebrow: "SOFTWARE ENGINEERING & DIGITAL SOLUTIONS",
    title: "Turn great ideas into reliable software.",
    description: "From web and mobile applications to integrations and scalable platforms, we build practical digital products around your customers and business goals.",
    highlights: [
      "Custom Web & Mobile Apps",
      "Scalable Software Architecture",
      "Reliable API Integrations",
      "Ongoing Product Support",
    ],
  },
  {
    src: homeCollaborativePlanning,
    alt: "A team planning a project together around a whiteboard.",
    eyebrow: "COLLABORATIVE TECHNOLOGY CONSULTING",
    title: "Plan technology with confidence.",
    description: "Clarify priorities, shape a practical roadmap, and make informed technology decisions with a team focused on your long-term business growth.",
    highlights: [
      "Expert Technology Guidance",
      "Clear Product Roadmaps",
      "Collaborative Problem-Solving",
      "Sustainable Digital Growth",
    ],
  },
  {
    src: homeAiCloudInnovation,
    alt: "Engineers collaborating on software using modern development tools.",
    eyebrow: "AI-POWERED & CLOUD-NATIVE INNOVATION",
    title: "Transforming possibilities into intelligent technology.",
    description: "Qyzen combines artificial intelligence, machine learning, and modern cloud technologies to build smarter digital solutions. We help businesses embrace innovation through intelligent automation, scalable infrastructure, and next-generation software engineering.",
    highlights: [
      "Artificial Intelligence & ML",
      "Cloud-Native Engineering",
      "Intelligent Automation",
      "Advanced API Integrations",
    ],
  },
];

function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselFocused, setCarouselFocused] = useState(false);
  const clientReviews = [
    {
      name: "Natley",
      category: "International client",
      service: "Consulting & travel services",
      summary: "International consulting support with flight booking, visa application guidance, and travel planning.",
      rating: 4.6,
    },
    {
      name: "i5 Mobiles",
      category: "E-commerce platform",
      service: "Online mobile shopping",
      summary: "An e-commerce platform for browsing mobile phones and shopping for devices online.",
      rating: 5,
    },
  ];

  useEffect(() => {
    if (carouselFocused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timeoutId = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % homeSlides.length);
    }, 2000);
    return () => window.clearTimeout(timeoutId);
  }, [activeSlide, carouselFocused]);

  return <>
    <PageMeta title="Home" description="Qyzen Software Solutions turns ideas into powerful digital experiences through software, mobile apps, marketing, consulting, and technology learning." />
    <section className="home-carousel" aria-label="Featured Qyzen solutions" aria-roledescription="carousel">
      <div className="home-carousel__viewport">
        <div className="home-carousel__track">
          {homeSlides.map((slide, index) => <article className={`home-carousel__slide${index === activeSlide ? " home-carousel__slide--active" : ""}`} key={slide.src} role="group" aria-roledescription="slide" aria-label={`Slide ${index + 1} of ${homeSlides.length}`} aria-hidden={index !== activeSlide}>
            <img src={slide.src} alt={slide.alt} loading="eager" decoding="async" />
            <div
              className="home-carousel__content"
              onFocusCapture={() => setCarouselFocused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setCarouselFocused(false);
              }}
            >
              <p className="home-carousel__eyebrow">{slide.eyebrow}</p>
              <h1>{slide.title}</h1>
              <p className="home-carousel__description">{slide.description}</p>
              <ul className="home-carousel__highlights">
                {slide.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true" />{highlight}</li>)}
              </ul>
              <div className="home-carousel__actions">
                <Link className="button button--primary" to="/services" tabIndex={index === activeSlide ? 0 : -1}>Explore Our Services <span aria-hidden="true">↗</span></Link>
                <Link className="button button--outline" to="/contact" tabIndex={index === activeSlide ? 0 : -1}>Get In Touch</Link>
              </div>
            </div>
          </article>)}
        </div>
        <div className="home-carousel__controls">
          <button type="button" aria-label="Previous slide" onClick={() => setActiveSlide((current) => (current - 1 + homeSlides.length) % homeSlides.length)}>&lt;</button>
          <button type="button" aria-label="Next slide" onClick={() => setActiveSlide((current) => (current + 1) % homeSlides.length)}>&gt;</button>
        </div>
      </div>
    </section>
    <section className="section section--white"><div className="container about-home"><div><p className="eyebrow">WHO WE ARE</p><h2>Technology with a clear purpose.</h2><p>Qyzen is a technology-driven software solutions company dedicated to building innovative digital experiences. We combine creativity, technology, and strategic thinking to develop solutions that help businesses grow and individuals achieve their potential.</p><Link className="text-link" to="/about">More about Qyzen <span>↗</span></Link><div className="home-audiences"><h3>Who we work with</h3><div><span>Startups with a new idea</span><span>Businesses ready to grow</span><span>People building technology skills</span></div></div></div><div className="about-home__aside"><span className="aside-index">01 / OUR APPROACH</span><p>Great digital products begin with understanding. We bring people, design, and engineering together to turn ambitious ideas into useful, lasting outcomes.</p><p>We keep the process collaborative, explain technical choices in plain language, and focus on work that serves a clear purpose.</p><div className="metrics"><div><b>05</b><span>Core capabilities</span></div><div><b>01</b><span>Collaborative team</span></div><div><b>∞</b><span>Room to grow</span></div></div></div></div></section>
    <section className="section section--soft"><div className="container"><SectionHeading eyebrow="WHAT WE DO" title="Digital solutions, made practical." description="From a first conversation to continued support, we help your next step become a confident one."/><div className="service-preview-grid">{services.map((service) => <Link className="service-preview" to="/services" key={service.number}><span className="service-preview__num">{service.number}</span><div><h3>{service.title}</h3><p>{service.short}</p></div><span className="service-preview__arrow">↗</span></Link>)}</div><div className="section-action"><Link className="text-link" to="/services">Explore all services <span>↗</span></Link></div></div></section>
    <section className="section section--white"><div className="container"><SectionHeading eyebrow="CLIENTS" title="Client experiences" description="A selection of businesses and experiences connected with Qyzen."/><div className="client-review-grid">{clientReviews.map((review) => <article className="client-review" key={review.name}><div className="client-review__top"><span className="client-review__category">{review.category}</span>{review.rating !== undefined && <div className="client-review__rating" role="img" aria-label={`${review.rating} out of 5 stars`}><span className="client-review__stars" style={{ "--rating-fill": `${review.rating / 5 * 100}%` }} aria-hidden="true">★★★★★</span><strong>{review.rating.toFixed(1)}</strong><span>/ 5</span></div>}</div><h3>{review.name}</h3><p className="client-review__service">{review.service}</p><p className="client-review__summary">{review.summary}</p></article>)}</div></div></section>
    <section className="section section--soft"><div className="container"><SectionHeading eyebrow="COLLABORATIONS" title="Organizations we collaborate with" description="Meet the organizations working alongside Qyzen."/><CollaborationCards /></div></section>
    <section className="section section--white"><div className="container"><SectionHeading eyebrow="WHY QYZEN" title="A partner in progress." description="Good work comes from strong collaboration and a commitment to doing the details well."/><div className="reason-grid">{reasons.map(([number, title, text]) => <article className="reason-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="section section--soft"><div className="container"><SectionHeading eyebrow="HOW WE WORK" title="A clear path from idea to impact."/><div className="process-grid">{process.map(([number, title, text]) => <article className="process-card" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    <section className="section section--white"><div className="container team-home"><div><SectionHeading eyebrow="THE PEOPLE BEHIND QYZEN" title="A team built to move ideas forward." description="Business vision, technical expertise, operations, and marketing—working together to build what's next. Each leader brings a distinct perspective to how we plan, create, and support our work."/><Link className="text-link" to="/team">Meet our leadership team <span>↗</span></Link></div><div className="team-home__portraits">{leaders.map((leader) => <article className="team-home__person" key={leader.handle}><img src={leader.image} alt={leader.name} loading="lazy" /><h3>{leader.name}</h3><p>{leader.title}</p></article>)}</div></div></section>
    <CTASection />
  </>;
}

function ServicesPage() {
  return <>
    <PageMeta title="Services" description="Explore Qyzen's web and app development, digital marketing, technology consulting, and skill development services." />
    <PageIntro eyebrow="WHAT WE DO" title="Our Services" description="Comprehensive digital solutions to build, grow, and transform your business." />
    <section className="section section--white services-page"><div className="container">{services.map((service, index) => <article className={`service-detail${index % 2 ? " service-detail--reverse" : ""}`} id={`service-${service.number}`} key={service.number}>
      <div className="service-detail__visual"><img className="service-detail__image" src={service.image} alt={`${service.title} illustration`} loading="lazy" /></div>
      <div className="service-detail__content">
        <p className="service-detail__number">{service.number} / SERVICES</p>
        <h2>{service.title}</h2>
        <p>{service.short}</p>
        <ul className="service-detail__highlights">{service.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        <Link className="button button--primary button--small" to={`/project-enquiry?service=${encodeURIComponent(service.title)}`}>{service.cta} <span>↗</span></Link>
      </div>
    </article>)}</div></section>
    <CTASection title="Ready to move your idea forward?" description="Share a little about your goals and we’ll start with a conversation." button="Start Your Project" to="/project-enquiry" />
  </>;
}

function AboutPage() {
  const values = [
    ["Innovation", "Look for thoughtful, useful ways to solve real problems."],
    ["Integrity", "Communicate honestly and act with care and accountability."],
    ["Excellence", "Give attention to the details that make work reliable and clear."],
    ["Collaboration", "Share ideas, listen well, and make progress together."],
    ["Customer satisfaction", "Keep client goals and the people they serve in view."],
    ["Continuous learning", "Stay curious and improve through practice and feedback."],
  ];
  return <>
    <PageMeta title="About" description="Learn about Qyzen Software Solutions, our mission, vision, values, and collaborative approach to technology." />
    <PageIntro eyebrow="ABOUT QYZEN" title="Innovating today. Building tomorrow." description="A technology partner for businesses and people ready to make meaningful progress." />
    <section className="section section--white"><div className="container about-story"><div><p className="eyebrow">WHO WE ARE</p><h2>Turning thoughtful ideas into lasting digital experiences.</h2></div><div><p>Qyzen is a technology-driven software solutions company based in Chennai, Tamil Nadu, India. We specialize in delivering innovative software solutions, modern digital experiences, and technology-driven services.</p><p>We help businesses transform ideas into reality through software development, mobile applications, digital marketing, technical consulting, and skill development.</p><div className="location-note"><span>⌖</span> Chennai, Tamil Nadu, India</div></div></div></section>
    <section className="section section--soft"><div className="container mission-grid"><article><p className="eyebrow">OUR MISSION</p><h2>Technology that empowers.</h2><p>Our mission is to empower businesses and individuals through innovative, reliable, and accessible technology solutions. We strive to transform ideas into meaningful digital products while delivering quality, creativity, and value to every client.</p></article><article><p className="eyebrow">OUR VISION</p><h2>A trusted partner for what's next.</h2><p>Our vision is to become a trusted technology partner recognized for innovation, excellence, and impactful digital solutions.</p></article></div></section>
    <section className="section section--white"><div className="container"><SectionHeading eyebrow="WHAT GUIDES US" title="Our core values" description="These principles shape how we work with clients, support one another, and approach every project."/><div className="values-grid">{values.map(([value, description], index) => <div key={value}><span>0{index + 1}</span><h3>{value}</h3><p>{description}</p></div>)}</div></div></section>
    <section className="section section--soft"><div className="container"><SectionHeading eyebrow="OUR WORKING PROCESS" title="Progress, made clear."/><div className="process-grid">{process.map(([number, title, text]) => <article className="process-card" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    <CTASection title="Have an idea? Let's build something great together." />
  </>;
}

function TeamPage() {
  return <>
    <PageMeta title="Team" description="Meet the people behind Qyzen and learn about their roles in shaping our vision, technology, operations, and marketing." />
    <PageIntro eyebrow="THE PEOPLE BEHIND QYZEN" title="Meet our team." description="Behind every successful idea is a team of passionate individuals. Our team brings together business vision, technical expertise, operational management, and marketing strategy to drive Qyzen forward." />
    <section className="section section--white">
      <div className="container team-roster">
        {leaders.map((leader, index) => <article className={`team-row${index % 2 ? " team-row--reverse" : ""}`} key={leader.handle}>
          <div className="team-row__card">
            <ProfileCard {...leader} avatarUrl={leader.image} holo={0} glare={0.15} tiltStrength={5} parallax={3} radius={16} enableTilt intro showUserInfo showContact={false} showStatus={false} showHandle={false} enableMobileTilt={false} theme="dark" />
          </div>
          <div className="team-row__details">
            <p className="eyebrow">TEAM MEMBER / 0{index + 1}</p>
            <h2>{leader.name}</h2>
            <p className="team-row__role">{leader.title}</p>
            <p className="team-row__summary">{leader.summary}</p>
            <h3>Key responsibilities</h3>
            <ul>{leader.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </article>)}
      </div>
    </section>
    <CTASection title="Work with a team that cares about the outcome." button="Talk to Our Team" />
  </>;
}

function ContactPage({ standalone = false }) {
  const [searchParams] = useSearchParams();
  const selectedMember = searchParams.get("member") || "";
  const selectedService = searchParams.get("service") || "";
  const initialService = contactServiceOptions.includes(selectedService) ? selectedService : "";
  const initialProjectService = projectServiceOptions.includes(selectedService) ? selectedService : "";
  const initialTopic = standalone ? initialProjectService : initialService;
  const [selectedTopic, setSelectedTopic] = useState(initialTopic);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const currentTopic = standalone ? (initialProjectService || selectedTopic) : selectedTopic;
  const serviceConfig = serviceEnquiryConfig[currentTopic];
  const guidance = contactGuidance[currentTopic] || {
    pageTitle: serviceConfig?.pageTitle || (standalone ? "Tell us about your project." : "Let's make something meaningful."),
    pageDescription: serviceConfig?.pageDescription || (standalone
      ? "Choose a service and share a few details so our team can understand your project."
      : "Have a project in mind or looking for the right technology partner? We'd love to hear from you."),
    sidebarTitle: serviceConfig?.sidebarTitle || "Good things start with a conversation.",
    sidebarDescription: serviceConfig?.sidebarDescription || "Tell us what you’re working on and we’ll get back to you as soon as we can.",
    sidebarListTitle: serviceConfig ? "A helpful enquiry includes" : "A helpful first message includes",
    sidebarPoints: serviceConfig?.sidebarPoints || [
      "The challenge or opportunity you have in mind.",
      "Your goals, audience, and preferred timeline.",
      "Any existing product, platform, or constraints.",
    ],
    eyebrow: currentTopic ? "SERVICE ENQUIRY" : "GENERAL ENQUIRY",
    title: serviceConfig?.title || (currentTopic ? `Let’s talk about ${currentTopic.toLowerCase()}.` : "A few details help us guide you."),
    description: serviceConfig?.description || (currentTopic
      ? "Share your goals, audience, preferred timeline, and any requirements or constraints you already know."
      : "Choose the topic that best fits your message. You can include your goals, timeline, and any useful context below."),
    points: serviceConfig?.points || [
      "Describe what you’d like to achieve and who it’s for.",
      "Share any requirements, existing tools, or constraints.",
      "Include your preferred timeline if you have one in mind.",
    ],
    formTitle: serviceConfig?.formTitle || (standalone ? "Share your project details." : currentTopic ? `Tell us about your ${currentTopic.toLowerCase()} needs.` : "Tell us a little about your project."),
    formDescription: serviceConfig?.formDescription || (standalone
      ? "Choose a service, then tell us what you would like to achieve."
      : "A few details will help us understand your enquiry and point you in the right direction."),
    detailsLabel: serviceConfig?.detailsLabel || "Your message",
    messagePlaceholder: serviceConfig?.messagePlaceholder || "Tell us what you have in mind...",
    link: currentTopic ? "Explore our services" : "",
    href: "/services",
  };
  const isCareerInquiry = currentTopic === "Join the Team";
  const isCommunityInquiry = currentTopic === "Our Community";
  const hideBudget = isCareerInquiry || isCommunityInquiry || currentTopic === "General Inquiry" || serviceConfig?.hideBudget;
  const organizationLabel = isCareerInquiry
    ? "College / institution (optional)"
    : isCommunityInquiry
      ? "Organization / community (optional)"
      : currentTopic === "General Inquiry"
        ? "Company / organization (optional)"
        : "Company name (optional)";

  useEffect(() => {
    setSelectedTopic(initialTopic);
  }, [initialTopic]);

  if (standalone && selectedService && !initialProjectService) return <NotFoundPage />;

  async function submitContact(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    payload.teamMember = selectedMember;
    setStatus("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus(result.error || "We couldn't send your message. Please try again.");
        return;
      }
      setStatus(result.message);
      formElement.reset();
      setSelectedTopic(initialService);
    } catch {
      setStatus("We couldn't reach the email service. Please try again or email info.qyzen@gmail.com.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <>
    <PageMeta title={standalone ? `${currentTopic || "Project"} enquiry` : "Contact"} description={standalone ? guidance.pageDescription : "Get in touch with Qyzen Software Solutions in Chennai to discuss a project, service, or partnership."} />
    <PageIntro eyebrow={standalone ? currentTopic ? `SERVICE ENQUIRY / ${currentTopic.toUpperCase()}` : "PROJECT ENQUIRY" : "LET'S CONNECT"} title={guidance.pageTitle} description={guidance.pageDescription} />
    <section className="section section--white">
      <div className={`container ${standalone ? "service-enquiry-layout" : "contact-layout"}`}>
        {!standalone && <aside className="contact-details">
          <p className="eyebrow">TALK TO OUR TEAM</p>
          <h2>{guidance.sidebarTitle}</h2>
          <p>{guidance.sidebarDescription}</p>
          <div className="contact-prep">
            <h3>{guidance.sidebarListTitle}</h3>
            <ul>{guidance.sidebarPoints.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
          <a className="contact-item" href="mailto:info.qyzen@gmail.com"><span>✉</span><div><small>Email</small><b>info.qyzen@gmail.com</b></div><i>↗</i></a>
          <a className="contact-item" href="https://www.instagram.com/qyzenofficiall" target="_blank" rel="noreferrer"><span>◎</span><div><small>Instagram</small><b>@qyzenofficiall</b></div><i>↗</i></a>
          <div className="contact-item"><span>⌖</span><div><small>Location</small><b>Chennai, Tamil Nadu, India</b></div></div>
          <div className="map-frame"><iframe title="Map showing Chennai, Tamil Nadu, India" src="https://maps.google.com/maps?q=Chennai%2C%20Tamil%20Nadu%2C%20India&t=&z=11&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </aside>}
        <div className={`form-panel${standalone ? " form-panel--standalone" : ""}`}>
          <p className="eyebrow">SEND US A MESSAGE</p>
          <h2>{guidance.formTitle}</h2>
          <p className="form-description">{guidance.formDescription}</p>
          {standalone && <Link className="text-link" to="/services">Back to services <span>↗</span></Link>}
          <form onSubmit={submitContact}>
            <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabIndex="-1" autoComplete="off" /></label></div>
            <div className="form-row">
              <Field label="First name" name="firstName" required autoComplete="given-name" />
              <Field label="Last name" name="lastName" autoComplete="family-name" />
            </div>
            <Field label="Email address" name="email" type="email" required autoComplete="email" />
            <div className="form-row">
              <Field label="Phone number" name="phone" type="tel" autoComplete="tel" />
              <Field label={organizationLabel} name="company" autoComplete="organization" />
            </div>
            <div className={`form-row${hideBudget ? " form-row--single" : ""}`}>
              {standalone && initialProjectService
                ? <Field label="Service selected" name="service" defaultValue={currentTopic} readOnly />
                : <SelectField key={standalone ? "project-service" : initialService} label={standalone ? "Service" : "Service or reason for contacting us"} name="service" initialValue={initialTopic} options={standalone ? projectServiceOptions : contactServiceOptions} onChange={(event) => setSelectedTopic(event.target.value)} required={standalone} />}
              {!hideBudget && <Field label={serviceConfig?.budgetLabel || "Project budget (optional)"} name="budget" placeholder="e.g. ₹1,00,000 – ₹3,00,000" />}
            </div>
            {serviceConfig && <>
              <div className="form-row">
                <SelectField key={`${currentTopic}-focus`} label={serviceConfig.focusLabel} name="serviceFocus" options={serviceConfig.focusOptions} placeholder="Choose an area" required />
                <SelectField key={`${currentTopic}-timeline`} label="Preferred start" name="timeline" options={projectTimelineOptions} placeholder="Choose a timeframe" />
              </div>
              {serviceConfig.includeProjectUrl && <Field label="Current website or product link (optional)" name="projectUrl" type="url" placeholder="https://" />}
            </>}
            <SelectField label="How did you hear about us? (optional)" name="source" options={howDidYouHearOptions} />
            {!standalone && <div className="contact-guidance" aria-live="polite">
              <p className="eyebrow">{guidance.eyebrow}</p>
              <h3>{guidance.title}</h3>
              <p>{guidance.description}</p>
              <ul>{guidance.points.map((point) => <li key={point}>{point}</li>)}</ul>
              {guidance.link && <Link className="text-link" to={guidance.href}>{guidance.link} <span>↗</span></Link>}
            </div>}
            <label className="field">
              <span>{guidance.detailsLabel || (isCareerInquiry ? "Career interests and experience" : isCommunityInquiry ? "Your community idea" : "Your message")}</span>
              <textarea name="message" rows="5" required defaultValue={selectedMember ? `I would like to connect with ${selectedMember}.\n\n` : ""} placeholder={guidance.messagePlaceholder} />
            </label>
            <button className="button button--primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : standalone || serviceConfig ? "Send Project Enquiry" : "Send Message"} <span>↗</span></button>
            <p className="form-note">Your message will be sent securely to info.qyzen@gmail.com. This website does not store form submissions.</p>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  </>;
}

function CareersPage() {
  return <>
    <PageMeta title="Careers" description="Discover job and internship opportunities at Qyzen Software Solutions. Build your future with a collaborative technology team." />
    <PageIntro eyebrow="CAREERS AT QYZEN" title="Build your future with Qyzen." description="At Qyzen, we believe in talent, creativity, teamwork, and continuous learning. Join us to contribute to innovative projects, develop your skills, and grow with our company." />
    <section className="section section--white"><div className="container"><div className="career-grid"><article className="career-card"><span className="career-card__index">01 / CAREER PATH</span><div className="career-card__icon">↗</div><h2>Job Opportunities</h2><p>Explore sample role profiles and connect with us about the skills and experience you can bring to Qyzen.</p><Link className="text-link" to="/careers/jobs">View job opportunities <span>↗</span></Link></article><article className="career-card career-card--dark"><span className="career-card__index">02 / LEARN & GROW</span><div className="career-card__icon">✳</div><h2>Internship Opportunities</h2><p>Get practical industry exposure, project experience, and a chance to develop real-world technical skills.</p><Link className="text-link text-link--light" to="/careers/internships">Explore internships <span>↗</span></Link></article></div><div className="career-principles"><p className="eyebrow">GROWING TOGETHER</p><h2>Good work starts with good habits.</h2><div><article><h3>Stay curious</h3><p>Ask thoughtful questions, explore ideas, and keep learning as technology changes.</p></article><article><h3>Care about craft</h3><p>Take pride in clear, considerate work and the details that make it useful.</p></article><article><h3>Work as a team</h3><p>Share progress, listen to different perspectives, and help each other move forward.</p></article></div></div></div></section>
    <CTASection title="Bring your curiosity. Build what's next." description="We’d be glad to hear from people who care about learning and doing good work." button="Contact Us" />
  </>;
}

const sampleRoles = [
  { title: "Frontend Developer", description: "Help shape clear, accessible interfaces for responsive web experiences.", experience: "Sample profile · 0–2 years", skills: "HTML, CSS, JavaScript, React, responsive UI, accessibility", responsibilities: ["Build and maintain responsive web interfaces.", "Work with design and backend teams to deliver features.", "Test, debug, and improve product quality."], fit: ["Enjoy turning designs into usable interfaces.", "Pay attention to responsive behavior and accessibility.", "Can explain your approach and learn from feedback."], type: "Full-time · Sample listing" },
  { title: "Full-Stack Developer", description: "Contribute across the stack to build reliable product features and integrations.", experience: "Sample profile · 1–3 years", skills: "JavaScript, React, Node.js, REST APIs, SQL or MongoDB, Git", responsibilities: ["Develop features across frontend and backend.", "Integrate APIs and data stores.", "Contribute to code quality, testing, and deployment."], fit: ["Like understanding how complete features work.", "Can reason about APIs and data structures.", "Value maintainable code and collaboration."], type: "Full-time · Sample listing" },
  { title: "Digital Marketing Associate", description: "Support thoughtful digital campaigns and help grow a consistent brand presence.", experience: "Sample profile · 0–2 years", skills: "Content, social media, SEO basics, analytics, communication", responsibilities: ["Support campaign planning and publishing.", "Help track engagement and campaign performance.", "Contribute ideas for content and brand growth."], fit: ["Enjoy writing and communicating for different audiences.", "Are curious about campaign performance and analytics.", "Can organize work and collaborate on ideas."], type: "Full-time · Sample listing" },
];

function JobsPage() {
  return <>
    <PageMeta title="Job Opportunities" description="View sample job role profiles at Qyzen Software Solutions and enquire about current hiring needs." />
    <PageIntro eyebrow="CAREERS / JOB OPPORTUNITIES" title="Do meaningful work with us." description="The roles below are sample listings to show the kinds of skills we value. They are not confirmed vacancies; contact us to ask about current opportunities." />
    <section className="section section--white"><div className="container job-list">{sampleRoles.map((role, index) => <article className="job-card" key={role.title}><div className="job-card__top"><span>0{index + 1} / SAMPLE ROLE</span><span className="job-tag">Sample listing — not a confirmed opening</span></div><h2>{role.title}</h2><p className="job-card__experience">{role.experience}</p><p className="job-card__description">{role.description}</p><div className="job-card__columns"><div><h3>Responsibilities</h3><ul>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul><h3 className="job-fit-heading">You may be a good fit if you</h3><ul>{role.fit.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3>Required skills & details</h3><p><b>Skills:</b> {role.skills}</p><p><b>Employment type:</b> {role.type}</p><p><b>Location:</b> Chennai, India / discuss with team</p><p><b>Experience:</b> The range shown is illustrative and not a confirmed requirement.</p></div></div><Link className="button button--outline button--small" to={`/careers/jobs/apply?role=${encodeURIComponent(role.title)}`}>Apply for this role <span>↗</span></Link></article>)}</div></section>
  </>;
}

const maximumResumeSizeBytes = 3 * 1024 * 1024;

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("We couldn't read your resume. Please choose the file again."));
        return;
      }

      const separator = reader.result.indexOf(",");
      if (separator === -1) {
        reject(new Error("We couldn't read your resume. Please choose the file again."));
        return;
      }

      resolve(reader.result.slice(separator + 1));
    };
    reader.onerror = () => reject(new Error("We couldn't read your resume. Please choose the file again."));
    reader.readAsDataURL(file);
  });
}

function JobApplicationPage() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const roleTitle = searchParams.get("role");
  const role = sampleRoles.find((sampleRole) => sampleRole.title === roleTitle);

  if (!role) return <NotFoundPage />;

  async function submitApplication(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const selectedFile = form.get("resume");
    setStatus("");

    if (!(selectedFile instanceof File) || selectedFile.size === 0) {
      setStatus("Please select your resume before submitting.");
      return;
    }

    if (selectedFile.size > maximumResumeSizeBytes) {
      setStatus("Your resume must be 3 MB or smaller.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/application`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationType: "job",
          website: form.get("website"),
          fullName: form.get("fullName"),
          email: form.get("email"),
          phone: form.get("phone"),
          location: form.get("location"),
          role: role.title,
          portfolio: form.get("portfolio"),
          linkedin: form.get("linkedin"),
          availabilityDate: form.get("availabilityDate"),
          source: form.get("source"),
          motivation: form.get("motivation"),
          coverLetter: form.get("coverLetter"),
          resume: {
            filename: selectedFile.name,
            mimeType: selectedFile.type,
            contentBase64: await readFileAsBase64(selectedFile),
          },
        }),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        setStatus("The application service is unavailable on this site. Please email info.qyzen@gmail.com.");
        return;
      }

      if (!response.ok) {
        setStatus(result.error || "We couldn't submit your application. Please try again.");
        return;
      }

      setStatus(result.message || "Your application has been sent to Qyzen.");
      formElement.reset();
    } catch (error) {
      setStatus(error instanceof Error
        ? error.message
        : "We couldn't reach the application service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <>
    <PageMeta title={`Apply — ${role.title}`} description={`Submit an application of interest for the ${role.title} sample role at Qyzen Software Solutions.`} />
    <PageIntro eyebrow="CAREERS / JOB APPLICATION" title="Apply for a role at Qyzen." description="Share your details for this role. Our listings are sample profiles rather than confirmed vacancies, so this form is an expression of interest." />
    <section className="section section--white">
      <div className="container contact-layout">
        <aside className="contact-details">
          <p className="eyebrow">ROLE SELECTED</p>
          <h2>{role.title}</h2>
          <p>{role.description}</p>
          <div className="contact-guidance">
            <p className="eyebrow">SAMPLE ROLE</p>
            <h3>What happens next?</h3>
            <p>Share your experience and interests. Qyzen can follow up to discuss whether a suitable opportunity is currently available.</p>
          </div>
          <Link className="text-link" to="/careers/jobs">Back to job opportunities <span>↗</span></Link>
        </aside>
        <div className="form-panel">
          <p className="eyebrow">APPLICATION OF INTEREST</p>
          <h2>Tell us about yourself.</h2>
          <p className="form-description">The selected role is included below. Submit your details and resume directly to the Qyzen hiring team.</p>
          <form onSubmit={submitApplication}>
            <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabIndex="-1" autoComplete="off" /></label></div>
            <Field label="Full name" name="fullName" required autoComplete="name" />
            <div className="form-row">
              <Field label="Email address" name="email" type="email" required autoComplete="email" />
              <Field label="Phone number" name="phone" type="tel" required autoComplete="tel" />
            </div>
            <Field label="Current location (city, country) (optional)" name="location" autoComplete="address-level2" />
            <Field label="Applying for" name="role" required defaultValue={role.title} readOnly />
            <div className="form-row">
              <Field label="Portfolio URL (optional)" name="portfolio" type="url" placeholder="https://" />
              <Field label="LinkedIn URL (optional)" name="linkedin" type="url" placeholder="https://" />
            </div>
            <div className="form-row">
              <SelectField label="How did you hear about us? (optional)" name="source" options={howDidYouHearOptions} />
              <Field label="Available start date (optional)" name="availabilityDate" type="date" />
            </div>
            <label className="field"><span>Resume <small>PDF or Word document, max 3 MB</small></span><input type="file" name="resume" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required /></label>
            <label className="field"><span>Why are you interested in this role? <b>*</b></span><textarea name="motivation" rows="4" required placeholder="Share relevant experience, skills, and what you hope to contribute..." /></label>
            <label className="field"><span>Cover letter (optional)</span><textarea name="coverLetter" rows="5" placeholder="Add a cover letter or any additional context for the Qyzen hiring team..." /></label>
            <button className="button button--primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting…" : "Submit Application"} <span>↗</span></button>
            <p className="form-note">Your application and resume will be emailed to info.qyzen@gmail.com. This website does not store application submissions.</p>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  </>;
}

function InternshipsPage() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitApplication(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const selectedFile = form.get("resume");
    setStatus("");

    if (!(selectedFile instanceof File) || selectedFile.size === 0) {
      setStatus("Please select your resume before submitting.");
      return;
    }

    if (selectedFile.size > maximumResumeSizeBytes) {
      setStatus("Your resume must be 3 MB or smaller.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/application`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationType: "internship",
          website: form.get("website"),
          fullName: form.get("fullName"),
          email: form.get("email"),
          phone: form.get("phone"),
          college: form.get("college"),
          domain: form.get("domain"),
          motivation: form.get("reason"),
          resume: {
            filename: selectedFile.name,
            mimeType: selectedFile.type,
            contentBase64: await readFileAsBase64(selectedFile),
          },
        }),
      });

      let result;
      try {
        result = await response.json();
      } catch {
        setStatus("The application service is unavailable on this site. Please email info.qyzen@gmail.com.");
        return;
      }

      if (!response.ok) {
        setStatus(result.error || "We couldn't submit your internship application. Please try again.");
        return;
      }

      setStatus(result.message || "Your internship application has been sent to Qyzen.");
      formElement.reset();
    } catch (error) {
      setStatus(error instanceof Error
        ? error.message
        : "We couldn't reach the application service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <>
    <PageMeta title="Internship Opportunities" description="Learn about Qyzen internship domains, hands-on learning, eligibility, and how to apply." />
    <PageIntro eyebrow="CAREERS / INTERNSHIPS" title="Learn by building real things." description="Our internship programs are designed to provide aspiring professionals with practical industry exposure, hands-on project experience, and opportunities to develop real-world technical skills." />
    <section className="section section--white"><div className="container internship-overview"><div><p className="eyebrow">THE EXPERIENCE</p><h2>Practical learning, supported by a team.</h2><p>Interns develop skills through guided learning, project-based work, and mentorship. Program scope, format, and availability are discussed individually; submitting an enquiry does not guarantee a placement.</p><h3>Available domains</h3><div className="domain-list">{internshipDomains.map((domain) => <span key={domain}>{domain}</span>)}</div></div><div className="learning-list"><h3>What you can expect</h3>{[["01", "Project-based learning", "Contribute to practical work and build a portfolio of experience."], ["02", "Mentorship", "Learn with technical guidance and regular feedback."], ["03", "Industry-relevant skills", "Explore tools and workflows used in modern teams."], ["04", "Skill development", "Practice communication, collaboration, and problem-solving."]].map(([number, title, text]) => <article key={number}><span>{number}</span><div><h4>{title}</h4><p>{text}</p></div></article>)}</div></div></section>
    <section className="section section--soft"><div className="container internship-outcomes"><div><p className="eyebrow">WHAT YOU CAN PRACTISE</p><h2>Build skills you can carry forward.</h2><p>Depending on the domain and project, an internship can help you practise the habits behind good work—not just learn tools.</p></div><div className="internship-outcomes__grid"><article><span>01</span><h3>Technical foundations</h3><p>Apply core concepts, work with relevant tools, and learn to investigate problems.</p></article><article><span>02</span><h3>Project practice</h3><p>Break tasks into steps, document decisions, test work, and incorporate feedback.</p></article><article><span>03</span><h3>Team communication</h3><p>Share progress clearly, ask useful questions, and collaborate on solutions.</p></article><article><span>04</span><h3>Career confidence</h3><p>Reflect on your strengths and describe the work and skills you have practised.</p></article></div></div></section>
    <section className="section section--soft">
      <div className="container internship-bottom">
        <div>
          <p className="eyebrow">ELIGIBILITY & PROCESS</p>
          <h2>Start with your curiosity.</h2>
          <p>Students and aspiring professionals with an interest in technology, design, analytics, or marketing are welcome to enquire. Share your interests and current experience; our team will follow up about fit and availability.</p>
          <ol><li>Submit the application form with your chosen domain.</li><li>Our team reviews your details and resume.</li><li>We contact suitable applicants about next steps.</li></ol>
        </div>
        <div className="form-panel">
          <p className="eyebrow">APPLY FOR AN INTERNSHIP</p>
          <h2>Tell us about yourself.</h2>
          <form onSubmit={submitApplication}>
            <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabIndex="-1" autoComplete="off" /></label></div>
            <Field label="Full name" name="fullName" required autoComplete="name" />
            <Field label="Email address" name="email" type="email" required autoComplete="email" />
            <Field label="Phone number" name="phone" type="tel" required autoComplete="tel" />
            <Field label="College / Institution" name="college" required autoComplete="organization" />
            <SelectField label="Interested internship domain" name="domain" required options={internshipDomains} placeholder="Choose a domain" />
            <label className="field"><span>Resume upload <small>PDF, DOC, or DOCX; max 3 MB</small></span><input type="file" name="resume" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required /></label>
            <label className="field"><span>Why do you want to join Qyzen? <b>*</b></span><textarea name="reason" rows="4" required placeholder="Share what you hope to learn and contribute..." /></label>
            <button className="button button--primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send Internship Application"} <span>↗</span></button>
            <p className="form-note">Your application and resume will be emailed to info.qyzen@gmail.com. This website does not store application submissions.</p>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  </>;
}

function Field({ label, name, type = "text", required = false, ...props }) {
  return <label className="field"><span>{label}{required && <b> *</b>}</span><input name={name} type={type} required={required} {...props} /></label>;
}

function SelectField({ label, name, options, initialValue = "", placeholder = "Select an option", required = false, onChange }) {
  return <label className="field"><span>{label}{required && <b> *</b>}</span><select name={name} required={required} defaultValue={options.includes(initialValue) ? initialValue : ""} onChange={onChange}><option value="" disabled>{placeholder}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}

function NotFoundPage() {
  return <><PageMeta title="Page not found" description="The page you are looking for could not be found." /><section className="page-intro page-intro--centered not-found"><div className="container"><p className="eyebrow">404 / NOT FOUND</p><h1>That page isn’t here.</h1><p className="page-intro__description">The link may have changed, or the page may no longer be available.</p><Link className="button button--primary" to="/">Return home <span>↗</span></Link></div></section></>;
}

export default function App() {
  return <SiteLayout />;
}
