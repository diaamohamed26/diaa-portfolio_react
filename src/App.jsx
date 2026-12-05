
import { useState } from "react";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Layers3,
  Menu,
  X,
} from "lucide-react";

import "./index.css";
import profilePhoto from "./assets/myimage.png";

/* ========================================
   PERSONAL INFORMATION
======================================== */

const personal = {
  name: "Diaa Mohamed Abdelazize",
  firstName: "Diaa",
  title: "Full-Stack & AI Developer",
  location: "New Cairo, Egypt",
  email: "diaamazize98@gmail.com",
  phone: "+20 115 932 6784",
  github: "https://github.com/diaamohamed26",
  linkedin: "https://linkedin.com/in/diaa-mohamed-a50460125",
  behance: "https://www.behance.net/diaamohamed119",
  whatsapp: "https://wa.me/201159326784",
};

/* ========================================
   NAVIGATION
======================================== */

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

/* ========================================
   EXPERIENCE
======================================== */

const experiences = [
  {
    company: "BlueSoft / SK Company",
    role: "Web Developer",
    period: "2023 – 2026",
    location: "Egypt",
    description:
      "Developed and maintained web applications, translating client requirements into practical technical solutions.",
    responsibilities: [
      "Developed web applications using C#, ASP.NET Core, React, and JavaScript.",
      "Built and integrated REST APIs and database functionality using SQL.",
      "Worked on e-commerce features including products, orders, authentication, and checkout workflows.",
      "Developed responsive user interfaces using HTML, CSS, and React.",
      "Communicated with clients and coordinated technical requirements and solutions.",
    ],
    technologies: [
      "C#",
      "ASP.NET Core",
      "React",
      "JavaScript",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    company: "Teleperformance",
    role: "Sales & Customer Service",
    period: "2021 – 2023",
    location: "Egypt",
    description:
      "Built professional experience in customer communication, sales conversations, and customer support.",
    responsibilities: [
      "Communicated with customers and understood their needs.",
      "Provided information and suitable solutions to customer inquiries.",
      "Developed communication, problem-solving, and objection-handling skills.",
      "Worked in a professional customer-focused environment.",
    ],
    technologies: [
      "Communication",
      "Customer Service",
      "Sales",
      "Problem Solving",
    ],
  },
];

/* ========================================
   SKILLS
======================================== */

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    description:
      "Building responsive, modern, and interactive user experiences.",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design",
      "UI/UX",
    ],
  },
  {
    title: "Backend Development",
    icon: Layers3,
    description:
      "Developing APIs, business logic, and database-driven applications.",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "C#",
      "ASP.NET Core",
      "REST APIs",
      "SQL",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    title: "AI & Intelligent Systems",
    icon: BrainCircuit,
    description:
      "Integrating artificial intelligence into practical software products.",
    skills: [
      "Python AI",
      "Generative AI",
      "RAG",
      "LLM Integration",
      "AI Chatbots",
      "Vector Search",
      "Prompt Engineering",
      "Groq API",
    ],
  },
  {
    title: "Tools & Other Technologies",
    icon: Code2,
    description:
      "Development tools and technologies used throughout the software lifecycle.",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "WordPress",
      "PHP Basics",
      "Laravel",
      "Figma",
      "VS Code",
    ],
  },
];

/* ========================================
   PROJECTS
======================================== */

const projects = [
  {
    number: "01",
    title: "SupportIQ AI",
    category: "AI Customer Support Platform",
    description:
      "An AI-powered customer support platform designed to answer customer questions using company knowledge, document retrieval, and intelligent response generation.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "pgvector",
      "Groq",
    ],
    featured: true,
    status: "In Progress",
    link: personal.github,
  },
  {
    number: "02",
    title: "FinSight AI",
    category: "AI & Financial Technology",
    description:
      "An AI-powered financial application combining a React frontend with a Python backend to support financial insights and analysis.",
    technologies: ["Python", "React", "AI", "REST APIs"],
    link: personal.github,
  },
  {
    number: "03",
    title: "AI CV Analyzer",
    category: "AI Recruitment Tool",
    description:
      "An AI-assisted CV analysis application designed to process resumes and provide useful feedback through a web interface.",
    technologies: ["Python", "React", "AI", "REST APIs"],
    link: personal.github,
  },
  {
    number: "04",
    title: "Football Intelligence Decision System",
    category: "AI & Data Analytics",
    description:
      "A football intelligence project combining data analysis and application development to support football-related decisions.",
    technologies: ["Python", "Vue.js", "Data Analysis"],
    link: personal.github,
  },
  {
    number: "05",
    title: "Future of Smart Online Exams",
    category: "Full-Stack Web Application",
    description:
      "A smart online examination platform developed with a modern frontend and .NET backend.",
    technologies: ["React", ".NET", "C#", "SQL"],
    link: personal.github,
  },
  {
    number: "06",
    title: "Task Management",
    category: "Full-Stack Development",
    description:
      "A task management application focused on organizing tasks and supporting productivity workflows.",
    technologies: ["ASP.NET Core", "C#", "SQL"],
    link: personal.github,
  },
  {
    number: "07",
    title: "Dar Al Nashr",
    category: "MERN Stack Application",
    description:
      "A full-stack web application developed using the MERN stack.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    link: personal.github,
  },
  {
    number: "08",
    title: "Ali Gomaa AI Chat",
    category: "AI Chat Application",
    description:
      "An AI chat application developed using a Groq-powered language model.",
    technologies: ["React", "Python", "Groq API"],
    link: personal.github,
  },
];

/* ========================================
   SOCIAL LINKS
======================================== */

const socialLinks = [
  {
    label: "GitHub",
    href: personal.github,
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: personal.linkedin,
    icon: Layers3,
  },
  {
    label: "Behance",
    href: personal.behance,
    icon: BrainCircuit,
  },
  {
    label: "WhatsApp",
    href: personal.whatsapp,
    icon: Phone,
  },
];

/* ========================================
   REUSABLE SECTION HEADING
======================================== */

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 leading-8 text-slate-400">{description}</p>
      )}
    </div>
  );
}

/* ========================================
   REUSABLE SOCIAL LINKS
======================================== */

function SocialLinks({ compact = false }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {socialLinks.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={
              compact
                ? "text-slate-500 transition hover:text-blue-400"
                : "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-blue-400 hover:text-blue-400"
            }
          >
            <Icon size={compact ? 18 : 19} />
          </a>
        );
      })}
    </div>
  );
}

/* ========================================
   MAIN APPLICATION
======================================== */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen overflow-hidden bg-[#080d18] font-sans text-slate-200">

      {/* NAVIGATION */}

      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#080d18]/90 backdrop-blur-xl">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            onClick={closeMenu}
            className="text-xl font-bold text-white"
          >
            DIAA<span className="text-[#3a98fb]">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-slate-400 transition hover:text-[#3a98fb]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center rounded-full border border-[#3a98fb]/50 px-5 py-2.5 text-sm font-medium text-blue-300 transition hover:bg-[#3a98fb] hover:text-white md:inline-flex"
          >
            Let's Talk
            <ArrowUpRight size={16} className="ml-2" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="text-white md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0b1220] px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="text-sm text-slate-300 transition hover:text-blue-400"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 inline-flex w-fit items-center rounded-full bg-[#3a98fb] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Let's Talk
                <ArrowUpRight size={16} className="ml-2" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>

        {/* HERO */}

        <section
          id="home"
          className="relative flex min-h-screen items-center px-6 pb-20 pt-32 lg:px-10"
        >
          <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

          <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

                <span className="text-xs font-medium tracking-wide text-blue-300">
                  OPEN TO NEW OPPORTUNITIES
                </span>
              </div>

              <p className="mb-4 text-lg text-slate-400">
                Hello, I'm
              </p>

              <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                {personal.firstName}
                <br />
                <span className="text-[#3a98fb]">Mohamed.</span>
              </h1>

              <h2 className="mt-7 text-xl font-semibold text-slate-200 sm:text-2xl">
                {personal.title}
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
                Software developer focused on building modern web applications,
                full-stack solutions, and AI-powered products. I combine
                frontend development, backend engineering, databases, and
                intelligent technologies to turn ideas into practical digital
                solutions.
              </p>

              <p className="mt-4 text-sm text-slate-500">
                <span className="text-blue-400">Based in:</span>{" "}
                {personal.location}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center rounded-full bg-[#3a98fb] px-7 py-3.5 font-semibold text-white transition hover:bg-blue-500"
                >
                  Explore My Work
                  <ArrowUpRight size={18} className="ml-2" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:border-blue-400 hover:text-blue-400"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-12">
                <SocialLinks />
              </div>
            </div>

            {/* PROFILE CARD */}

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-5 rounded-[2rem] bg-blue-500/20 blur-3xl" />

              <div className="relative rounded-[2rem] border border-white/10 bg-[#101a2b] p-5 shadow-2xl shadow-blue-950/30">

                <div className="mb-5 flex items-center gap-2 border-b border-white/10 pb-4">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />

                  <span className="ml-auto text-xs text-slate-500">
                    diaa.dev
                  </span>
                </div>

                <div className="flex justify-center py-5">
                  <div className="rounded-full border-4 border-[#3a98fb]/40 p-2 shadow-xl shadow-blue-500/10">
                    <img
                      src={profilePhoto}
                      alt="Portrait of Diaa Mohamed Abdelazize"
                      className="h-48 w-48 rounded-full object-cover object-center sm:h-56 sm:w-56"
                      loading="eager"
                    />
                  </div>
                </div>

                <div className="space-y-3 px-2 pb-4 font-mono text-sm">
                  <p className="text-slate-500">
                    <span className="text-blue-400">const</span> developer = {"{"}
                  </p>

                  <p className="pl-5 text-slate-300">
                    name:{" "}
                    <span className="text-green-400">
                      "Diaa Mohamed"
                    </span>
                    ,
                  </p>

                  <p className="pl-5 text-slate-300">
                    role:{" "}
                    <span className="text-green-400">
                      "Full-Stack Developer"
                    </span>
                    ,
                  </p>

                  <p className="pl-5 text-slate-300">
                    focus:{" "}
                    <span className="text-green-400">
                      "AI & Web"
                    </span>
                    ,
                  </p>

                  <p className="pl-5 text-slate-300">
                    location:{" "}
                    <span className="text-green-400">
                      "Egypt"
                    </span>
                  </p>

                  <p className="text-slate-500">{"}"}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section
          id="about"
          className="border-t border-white/5 px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="About Me"
              title="Developer, problem solver, and technology enthusiast."
              description="I enjoy creating useful digital products and solving technical challenges through clean code, thoughtful design, and modern technologies."
            />

            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-5 leading-8 text-slate-400">
                <p>
                  I'm {personal.name}, a developer based in New Cairo,
                  Egypt. My professional experience includes web development,
                  full-stack application development, client communication,
                  and customer-facing work.
                </p>

                <p>
                  My technical work has involved C#, ASP.NET Core, React,
                  JavaScript, Python, databases, and API integration. I'm also
                  interested in artificial intelligence and building products
                  that use AI to solve practical problems.
                </p>

                <p>
                  I value understanding the real problem behind a requirement,
                  communicating clearly, and delivering solutions that are
                  useful, maintainable, and easy to use.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Full", "Stack Development"],
                  ["AI", "Intelligent Solutions"],
                  ["Web", "Applications & APIs"],
                  ["UI/UX", "Design Awareness"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-[#101a2b] p-6"
                  >
                    <p className="text-3xl font-bold text-[#3a98fb]">
                      {value}
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section
          id="experience"
          className="bg-[#0b1220] px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Career Journey"
              title="Professional Experience"
              description="My experience combines software development with customer communication and sales."
            />

            <div className="space-y-7">
              {experiences.map((experience) => (
                <article
                  key={experience.company}
                  className="rounded-2xl border border-white/10 bg-[#101a2b] p-7 transition hover:border-blue-400/30 sm:p-9"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {experience.role}
                      </h3>

                      <p className="mt-1 text-lg text-blue-400">
                        {experience.company}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {experience.location}
                      </p>
                    </div>

                    <span className="h-fit rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-2 text-sm text-blue-300">
                      {experience.period}
                    </span>
                  </div>

                  <p className="mt-6 leading-7 text-slate-400">
                    {experience.description}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {experience.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-slate-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3a98fb]" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section id="skills" className="px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="My Expertise"
              title="Technologies & Skills"
              description="A combination of frontend, backend, AI, and development tools used to build complete digital solutions."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {skillGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <article
                    key={group.title}
                    className="rounded-2xl border border-white/10 bg-[#101a2b] p-7 transition hover:border-blue-400/30"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400/10 text-[#3a98fb]">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-xl font-bold text-white">
                      {group.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {group.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section
          id="projects"
          className="bg-[#0b1220] px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Selected Work"
              title="Projects & Applications"
              description="A selection of development projects covering AI applications, full-stack systems, and web experiences."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.number}
                  className={`group flex flex-col rounded-2xl border bg-[#101a2b] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 ${
                    project.featured
                      ? "border-blue-400/30"
                      : "border-white/10"
                  }`}
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-mono text-sm text-blue-400">
                      /{project.number}
                    </span>

                    {project.featured && (
                      <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-300">
                        Featured
                      </span>
                    )}

                    {!project.featured && (
                      <ArrowUpRight
                        size={20}
                        className="text-slate-500 transition group-hover:text-blue-400"
                      />
                    )}
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  {project.status && (
                    <span className="mt-3 w-fit rounded-full border border-yellow-400/20 bg-yellow-400/5 px-3 py-1 text-xs text-yellow-300">
                      {project.status}
                    </span>
                  )}

                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-white/5 px-2.5 py-1.5 text-xs text-slate-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex w-fit items-center text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    Visit GitHub Profile
                    <ArrowUpRight size={16} className="ml-2" />
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-white transition hover:border-blue-400 hover:text-blue-400"
              >
                Explore More on GitHub
                <ArrowUpRight size={17} className="ml-2" />
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section id="contact" className="px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#101d32] to-[#0b1220] p-8 sm:p-12 lg:p-16">
              <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr]">
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                    Get In Touch
                  </p>

                  <h2 className="max-w-xl text-4xl font-bold leading-tight text-white sm:text-5xl">
                    Have a project or opportunity in mind?
                  </h2>

                  <p className="mt-6 max-w-xl leading-8 text-slate-400">
                    I'm interested in connecting with teams, companies, and
                    people working on meaningful technology projects. Let's
                    discuss how I can contribute.
                  </p>

                  <a
                    href={`mailto:${personal.email}`}
                    className="mt-9 inline-flex items-center rounded-full bg-[#3a98fb] px-7 py-3.5 font-semibold text-white transition hover:bg-blue-500"
                  >
                    Send Me an Email
                    <ArrowUpRight size={18} className="ml-2" />
                  </a>
                </div>

                <div className="space-y-5">
                  <a
                    href={`mailto:${personal.email}`}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-blue-400/40"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">
                      <Mail size={22} />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-sm text-slate-500">
                        Email
                      </span>

                      <span className="mt-1 block break-all font-medium text-white">
                        {personal.email}
                      </span>
                    </span>
                  </a>

                  <a
                    href={personal.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-blue-400/40"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">
                      <Phone size={22} />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-sm text-slate-500">
                        WhatsApp
                      </span>

                      <span className="mt-1 block font-medium text-white">
                        {personal.phone}
                      </span>
                    </span>
                  </a>

                  <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">
                      <Layers3 size={22} />
                    </span>

                    <span>
                      <span className="block text-sm text-slate-500">
                        Location
                      </span>

                      <span className="mt-1 block font-medium text-white">
                        {personal.location}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="border-t border-white/5 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <a href="#home" className="text-lg font-bold text-white">
            DIAA<span className="text-[#3a98fb]">.</span>
          </a>

          <p className="text-center text-sm text-slate-500">
            © {currentYear} {personal.name}. All rights reserved.
          </p>

          <SocialLinks compact />
        </div>
      </footer>
    </div>
  );
}

export default App;
