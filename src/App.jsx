import { useEffect, useRef } from "react";
import {
  FiGithub,
  FiMail,
  FiBarChart2,
  FiCloud,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiGitBranch,
  FiRefreshCw,
  FiArrowUpRight,
} from "react-icons/fi";
import {
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiGit,
  SiReact,
  SiTailwindcss,
  SiFastapi,
  SiScikitlearn,
  SiTensorflow,
  SiPandas,
  SiFlask,
  SiApachekafka,
} from "react-icons/si";

/* ── Scroll-reveal hook ── */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate-fade-in-up");
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
}

/* ── Tech-icon lookup ── */

const iconMap = {
  Python: SiPython,
  SQL: SiPostgresql,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Docker: SiDocker,
  Git: SiGit,
  React: SiReact,
  "Tailwind CSS": SiTailwindcss,
  FastAPI: SiFastapi,
  "Power BI": FiBarChart2,
  "Scikit-learn": SiScikitlearn,
  TensorFlow: SiTensorflow,
  Azure: FiCloud,
  Pandas: SiPandas,
  Flask: SiFlask,
  Kafka: SiApachekafka,
  "Machine Learning": FiCpu,
  "Deep Learning": FiLayers,
  ETL: FiRefreshCw,
  "Data Pipelines": FiGitBranch,
  Prophet: FiDatabase,
  "K-Means": FiCpu,
  XGBoost: FiCpu,
  Transformers: FiLayers,
};

function TechLabel({ name, compact }) {
  const Icon = iconMap[name];
  return (
    <span
      className={
        compact
          ? "inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-gray-400 ring-1 ring-white/10"
          : "inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
      }
    >
      {Icon && <Icon className={compact ? "text-sm" : "text-lg"} />}
      {name}
    </span>
  );
}

/* ── Data ── */

const projectsData = [
  {
    id: 1,
    title: "Predictor de Demanda Retail",
    description:
      "Problema: Una cadena minorista perdía ventas por rotura de stock. Solución: Modelo Prophet con features de estacionalidad y promociones. Impacto: Reducción del 23% en roturas de stock y +12% en margen.",
    technologies: ["Python", "Prophet", "Pandas", "SQL"],
    isOpenSource: true,
    githubLink: "https://github.com/aledelgadoo/demand-forecast",
    image: "https://placehold.co/640x400/0a0a1a/cyan?text=Demand+Forecast&font=raleway",
  },
  {
    id: 2,
    title: "Dashboard Financiero en Tiempo Real",
    description:
      "Problema: Reportes financieros tardaban 5 días en generarse. Solución: Pipeline ETL + dashboard interactivo con Power BI. Impacto: Reportes en vivo con latencia < 1 minuto.",
    technologies: ["Power BI", "SQL", "Python", "Azure"],
    isOpenSource: false,
    githubLink: "",
    image: "https://placehold.co/640x400/0a0a1a/violet?text=Real-Time+Dashboard&font=raleway",
  },
  {
    id: 3,
    title: "Sistema de Recomendación de Contenido",
    description:
      "Problema: Baja retención en plataforma de cursos online. Solución: Filtrado colaborativo + embeddings de contenido. Impacto: Aumento del 34% en tiempo de visualización.",
    technologies: ["Python", "Scikit-learn", "FastAPI", "PostgreSQL"],
    isOpenSource: true,
    githubLink: "https://github.com/aledelgadoo/recommender-system",
    image: "https://placehold.co/640x400/0a0a1a/cyan?text=Recommendation+System&font=raleway",
  },
  {
    id: 4,
    title: "Segmentación de Clientes para E-commerce",
    description:
      "Problema: Campañas de marketing genéricas con bajo ROI. Solución: Clustering RFM + perfiles de comportamiento. Impacto: ROI de campañas aumentó un 41%.",
    technologies: ["Python", "K-Means", "Power BI", "SQL"],
    isOpenSource: false,
    githubLink: "",
    image: "https://placehold.co/640x400/0a0a1a/violet?text=Customer+Segmentation&font=raleway",
  },
  {
    id: 5,
    title: "Chatbot de Atención al Cliente",
    description:
      "Problema: Tiempo de respuesta promedio de 4 horas. Solución: Chatbot NLP con modelo fine-tuned de BERT. Impacto: Respuestas inmediatas al 70% de consultas comunes.",
    technologies: ["Python", "Transformers", "Flask", "MongoDB"],
    isOpenSource: true,
    githubLink: "https://github.com/aledelgadoo/support-chatbot",
    image: "https://placehold.co/640x400/0a0a1a/cyan?text=Customer+Chatbot&font=raleway",
  },
  {
    id: 6,
    title: "Pipeline de Detección de Fraude",
    description:
      "Problema: Alta tasa de falsos positivos en detección manual. Solución: Modelo XGBoost con balanced subsampling + alertas en tiempo real. Impacto: Falsos positivos reducidos un 56%.",
    technologies: ["Python", "XGBoost", "Kafka", "PostgreSQL"],
    isOpenSource: false,
    githubLink: "",
    image: "https://placehold.co/640x400/0a0a1a/violet?text=Fraud+Detection&font=raleway",
  },
];

const skills = [
  { name: "Python" },
  { name: "SQL" },
  { name: "Machine Learning" },
  { name: "Deep Learning" },
  { name: "Power BI" },
  { name: "React" },
  { name: "Tailwind CSS" },
  { name: "FastAPI" },
  { name: "PostgreSQL" },
  { name: "MongoDB" },
  { name: "Docker" },
  { name: "Git" },
  { name: "Pandas" },
  { name: "Scikit-learn" },
  { name: "TensorFlow" },
  { name: "Azure" },
  { name: "ETL" },
  { name: "Data Pipelines" },
];

/* ── Sections ── */

function Navbar() {
  const links = [
    { href: "#about", label: "Sobre mí" },
    { href: "#projects", label: "Proyectos" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contacto" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-lg font-bold tracking-tight text-transparent"
        >
          alejandro.dev
        </a>
        <ul className="flex gap-8 text-sm font-medium text-gray-400">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-all duration-300 hover:text-cyan-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="flex min-h-[50vh] items-center justify-center px-6 pt-24">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
            Estudiante de Ciencia e Ingeniería de Datos
          </span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            Desarrollador Freelance
          </span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-500">
          Transformo datos en decisiones. Desarrollo soluciones que impulsan
          resultados reales para negocios.
        </p>
      </div>
    </section>
  );
}

function About() {
  const ref = useInView();

  return (
    <section id="about" ref={ref} className="mx-auto max-w-5xl px-6 py-20 opacity-0">
      <div className="flex flex-col items-center gap-10 md:flex-row md:items-start">
        {/* Photo */}
        <div className="shrink-0">
          <div className="h-36 w-36 rounded-full bg-gradient-to-br from-cyan-400 via-violet-400 to-purple-500 p-[2.5px] shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#09090b] text-3xl font-bold tracking-tight text-cyan-400">
              AD
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <h2 className="text-2xl font-semibold text-white">Sobre mí</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-gray-400">
            Soy un estudiante de tercer año de Ciencia e Ingeniería de Datos con
            experiencia práctica en machine learning, análisis de datos y
            desarrollo web. Me apasiona convertir problemas de negocio en
            soluciones basadas en datos, combinando habilidades técnicas con una
            mentalidad orientada al impacto. Actualmente busco prácticas
            profesionales y proyectos freelance donde pueda aportar valor real
            mientras sigo aprendiendo.
          </p>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-2xl font-semibold text-white">Proyectos</h2>
      <div className="mt-10 space-y-16">
        {projectsData.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const ref = useInView();
  const isEven = index % 2 === 0;

  return (
    <article
      ref={ref}
      className="flex flex-col gap-6 opacity-0 md:flex-row md:items-center md:gap-10"
    >
      {/* Image */}
      <div
        className={`w-full overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-cyan-500/30 hover:shadow-[0_0_30px_-8px_rgba(6,182,212,0.15)] md:w-1/2 ${isEven ? "" : "md:order-2"}`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className={`w-full md:w-1/2 ${isEven ? "md:order-2" : "md:order-1"}`}>
        <h3 className="text-xl font-semibold text-white transition-colors duration-300 group-hover:text-cyan-300">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechLabel key={tech} name={tech} compact />
          ))}
        </div>

        {/* Link / Privacy badge */}
        {project.isOpenSource ? (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-all duration-300 hover:text-cyan-300"
          >
            <FiGithub className="text-base" />
            Ver en GitHub
            <FiArrowUpRight className="text-xs" />
          </a>
        ) : (
          <span className="mt-5 inline-flex items-center gap-2 text-sm text-gray-500">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500/60" />
            Caso de estudio privado
          </span>
        )}
      </div>
    </article>
  );
}

function Skills() {
  const ref = useInView();

  return (
    <section
      id="skills"
      ref={ref}
      className="mx-auto max-w-5xl px-6 py-20 opacity-0"
    >
      <h2 className="text-2xl font-semibold text-white">Skills</h2>
      <div className="mt-8 flex flex-wrap gap-3">
        {skills.map((s) => (
          <TechLabel key={s.name} name={s.name} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const ref = useInView();

  return (
    <section
      id="contact"
      ref={ref}
      className="mx-auto max-w-5xl px-6 py-20 opacity-0"
    >
      <h2 className="text-2xl font-semibold text-white">Contacto</h2>
      <p className="mt-3 text-base text-gray-500">
        ¿Tienes un proyecto en mente o buscas un becario? Hablemos.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="mailto:alejandro@example.com"
          className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-cyan-500/40 hover:text-cyan-300 hover:shadow-[0_0_20px_-8px_rgba(6,182,212,0.2)]"
        >
          <FiMail className="text-xl transition-transform duration-300 group-hover:scale-110" />
          alejandro@example.com
        </a>
        <a
          href="https://github.com/aledelgadoo"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-violet-500/40 hover:text-violet-300 hover:shadow-[0_0_20px_-8px_rgba(139,92,246,0.2)]"
        >
          <FiGithub className="text-xl transition-transform duration-300 group-hover:scale-110" />
          /aledelgadoo
        </a>
      </div>
    </section>
  );
}

/* ── App ── */

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-gray-300 selection:bg-cyan-500/20">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
