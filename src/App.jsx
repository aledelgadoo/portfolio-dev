import { useState, useEffect, useRef, useCallback } from "react";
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
  FiChevronLeft,
  FiChevronRight,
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

/* ── Hooks ── */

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

/* ── Tech icons + colors ── */

const techMap = {
  Python: { icon: SiPython, color: "text-[#3776AB]" },
  SQL: { icon: SiPostgresql, color: "text-[#336791]" },
  PostgreSQL: { icon: SiPostgresql, color: "text-[#336791]" },
  MongoDB: { icon: SiMongodb, color: "text-[#47A248]" },
  Docker: { icon: SiDocker, color: "text-[#2496ED]" },
  Git: { icon: SiGit, color: "text-[#F05032]" },
  React: { icon: SiReact, color: "text-[#61DAFB]" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "text-[#06B6D4]" },
  FastAPI: { icon: SiFastapi, color: "text-[#009688]" },
  "Power BI": { icon: FiBarChart2, color: "text-[#F2C811]" },
  "Scikit-learn": { icon: SiScikitlearn, color: "text-[#F7931E]" },
  TensorFlow: { icon: SiTensorflow, color: "text-[#FF6F00]" },
  Azure: { icon: FiCloud, color: "text-[#0078D4]" },
  Pandas: { icon: SiPandas, color: "text-[#150458]" },
  Flask: { icon: SiFlask, color: "text-gray-300" },
  Kafka: { icon: SiApachekafka, color: "text-gray-300" },
  "Machine Learning": { icon: FiCpu, color: "text-cyan-400" },
  "Deep Learning": { icon: FiLayers, color: "text-violet-400" },
  ETL: { icon: FiRefreshCw, color: "text-emerald-400" },
  "Data Pipelines": { icon: FiGitBranch, color: "text-amber-400" },
  Prophet: { icon: FiDatabase, color: "text-sky-400" },
  "K-Means": { icon: FiCpu, color: "text-rose-400" },
  XGBoost: { icon: FiCpu, color: "text-orange-400" },
  Transformers: { icon: FiLayers, color: "text-purple-400" },
};

function TechLabel({ name, compact }) {
  const t = techMap[name];
  const Icon = t?.icon;
  const color = t?.color ?? "text-gray-400";
  return (
    <span
      className={
        compact
          ? `inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-gray-400 ring-1 ring-white/10`
          : `inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-white/20`
      }
    >
      {Icon && <Icon className={`${compact ? "text-sm" : "text-lg"} ${color}`} />}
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
      "Una cadena minorista perdía ventas por rotura de stock. Implementé un modelo Prophet con features de estacionalidad y promociones. Impacto: reducción del 23% en roturas de stock y +12% en margen.",
    technologies: ["Python", "Prophet", "Pandas", "SQL"],
    isOpenSource: true,
    githubLink: "https://github.com/aledelgadoo/demand-forecast",
    images: [
      "https://placehold.co/640x400/0a0a1a/cyan?text=Forecast+Overview&font=raleway",
      "https://placehold.co/640x400/0a0a1a/cyan?text=Model+Results&font=raleway",
      "https://placehold.co/640x400/0a0a1a/cyan?text=Impact+Chart&font=raleway",
    ],
    isUniversity: true,
  },
  {
    id: 2,
    title: "Dashboard Financiero en Tiempo Real",
    description:
      "Reportes financieros tardaban 5 días en generarse. Diseñé un pipeline ETL + dashboard interactivo con Power BI. Impacto: reportes en vivo con latencia &lt; 1 minuto.",
    technologies: ["Power BI", "SQL", "Python", "Azure"],
    isOpenSource: false,
    githubLink: "",
    images: [
      "https://placehold.co/640x400/0a0a1a/violet?text=Dashboard+View&font=raleway",
      "https://placehold.co/640x400/0a0a1a/violet?text=ETL+Pipeline&font=raleway",
    ],
    isUniversity: false,
  },
  {
    id: 3,
    title: "Sistema de Recomendación de Contenido",
    description:
      "Baja retención en plataforma de cursos online. Construí un sistema con filtrado colaborativo + embeddings de contenido. Impacto: aumento del 34% en tiempo de visualización.",
    technologies: ["Python", "Scikit-learn", "FastAPI", "PostgreSQL"],
    isOpenSource: true,
    githubLink: "https://github.com/aledelgadoo/recommender-system",
    images: [
      "https://placehold.co/640x400/0a0a1a/cyan?text=Recommender+Arch&font=raleway",
      "https://placehold.co/640x400/0a0a1a/cyan?text=Results+Metrics&font=raleway",
    ],
    isUniversity: true,
  },
  {
    id: 4,
    title: "Segmentación de Clientes para E-commerce",
    description:
      "Campañas de marketing genéricas con bajo ROI. Apliqué clustering RFM + perfiles de comportamiento. Impacto: ROI de campañas aumentó un 41%.",
    technologies: ["Python", "K-Means", "Power BI", "SQL"],
    isOpenSource: false,
    githubLink: "",
    images: [
      "https://placehold.co/640x400/0a0a1a/violet?text=Segmentation&font=raleway",
    ],
    isUniversity: false,
  },
  {
    id: 5,
    title: "Chatbot de Atención al Cliente",
    description:
      "Tiempo de respuesta promedio de 4 horas. Desarrollé un chatbot NLP con modelo fine-tuned de BERT. Impacto: respuestas inmediatas al 70% de consultas comunes.",
    technologies: ["Python", "Transformers", "Flask", "MongoDB"],
    isOpenSource: true,
    githubLink: "https://github.com/aledelgadoo/support-chatbot",
    images: [
      "https://placehold.co/640x400/0a0a1a/cyan?text=Chatbot+Demo&font=raleway",
      "https://placehold.co/640x400/0a0a1a/cyan?text=Architecture&font=raleway",
    ],
    isUniversity: true,
  },
  {
    id: 6,
    title: "Pipeline de Detección de Fraude",
    description:
      "Alta tasa de falsos positivos en detección manual. Implementé un modelo XGBoost con balanced subsampling + alertas en tiempo real. Impacto: falsos positivos reducidos un 56%.",
    technologies: ["Python", "XGBoost", "Kafka", "PostgreSQL"],
    isOpenSource: false,
    githubLink: "",
    images: [
      "https://placehold.co/640x400/0a0a1a/violet?text=Fraud+Pipeline&font=raleway",
      "https://placehold.co/640x400/0a0a1a/violet?text=Alert+System&font=raleway",
      "https://placehold.co/640x400/0a0a1a/violet?text=Results&font=raleway",
    ],
    isUniversity: false,
  },
];

const skills = [
  "Python", "SQL", "Machine Learning", "Deep Learning",
  "Power BI", "React", "Tailwind CSS", "FastAPI",
  "PostgreSQL", "MongoDB", "Docker", "Git",
  "Pandas", "Scikit-learn", "TensorFlow", "Azure",
  "ETL", "Data Pipelines",
];

/* ── Navbar ── */

const NAV_LINKS = [
  { id: "hero", label: "Inicio" },
  { id: "projects", label: "Proyectos" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contacto" },
];

function Navbar() {
  const [active, setActive] = useState("hero");
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const linkRefs = useRef({});
  const navRef = useRef(null);

  /* track active section via scroll */
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 110;
      let current = "hero";

      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* slide indicator */
  const updateIndicator = useCallback(() => {
    const el = linkRefs.current[active];
    if (el && navRef.current) {
      const navRect = navRef.current.getBoundingClientRect();
      const linkRect = el.getBoundingClientRect();
      setIndicator({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    }
  }, [active]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-lg font-bold tracking-tight text-transparent"
        >
          aledelgadoo.dev
        </a>

        <div ref={navRef} className="relative flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              ref={(el) => (linkRefs.current[link.id] = el)}
              href={`#${link.id}`}
              className={`relative rounded-lg px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                active === link.id
                  ? "text-white"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {link.label}
            </a>
          ))}
          <span
            className="absolute bottom-0 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-300 ease-out"
            style={{
              left: indicator.left,
              width: indicator.width,
            }}
          />
        </div>
      </div>
    </nav>
  );
}

/* ── Hero + About (unified) ── */

function HeroAbout() {
  const ref = useInView();

  return (
    <section
      id="hero"
      ref={ref}
      className="relative mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 pt-24 opacity-0 scroll-mt-24"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
        {/* Photo */}
        <div className="shrink-0">
          <div className="h-32 w-32 rounded-full bg-gradient-to-br from-cyan-400 via-violet-400 to-purple-500 p-[2.5px] shadow-[0_0_30px_-8px_rgba(6,182,212,0.25)]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#09090b] text-2xl font-bold tracking-tight text-cyan-400">
              AD
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
              Alejandro Delgado Valera
            </span>
          </h1>
          <p className="mt-1 text-base font-medium tracking-wide text-cyan-400/80">
            Estudiante de Ciencia e Ingeniería de Datos &middot; ULPGC
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-gray-400">
            Estudiante de tercer año con experiencia práctica en machine
            learning, análisis de datos y desarrollo web. Me apasiona convertir
            problemas de negocio en soluciones basadas en datos. Actualmente
            busco prácticas profesionales y proyectos freelance donde pueda
            aportar valor real.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#contact"
              className="rounded-lg border border-white/10 px-5 py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-white/25 hover:text-white"
            >
              Contactar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Image Carousel ── */

function ImageCarousel({ images, title }) {
  const [current, setCurrent] = useState(0);
  const len = images.length;

  if (len === 0) return null;

  const prev = () => setCurrent((c) => (c === 0 ? len - 1 : c - 1));
  const next = () => setCurrent((c) => (c === len - 1 ? 0 : c + 1));

  return (
    <div className="relative">
      <img
        src={images[current]}
        alt={`${title} - ${current + 1}`}
        className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        loading="lazy"
      />

      {len > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-black/50 text-white/70 opacity-0 group-hover:opacity-100 hover:bg-black/70 hover:text-white transition-all duration-200 backdrop-blur-sm"
            aria-label="Anterior"
          >
            <FiChevronLeft className="text-lg" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-black/50 text-white/70 opacity-0 group-hover:opacity-100 hover:bg-black/70 hover:text-white transition-all duration-200 backdrop-blur-sm"
            aria-label="Siguiente"
          >
            <FiChevronRight className="text-lg" />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-3 bg-cyan-400"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Imagen ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ── University Badge ── */

function UniversityBadge() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2.5 py-1 border border-white/5">
      {!imgError ? (
        <img
          src={`${import.meta.env.BASE_URL}images/logo.png`}
          alt="ULPGC"
          className="h-4 w-4 object-contain rounded-sm"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="h-4 w-4 rounded-full bg-gradient-to-br from-cyan-400 to-violet-400 flex items-center justify-center text-[8px] font-bold text-white">
          U
        </div>
      )}
      <span className="text-[10px] font-medium text-gray-300">Proyecto universitario</span>
    </div>
  );
}

/* ── Projects ── */

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24 scroll-mt-24">
      <SectionHeading number="01" label="Proyectos" />
      <div className="mt-12 space-y-20">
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
      className="flex flex-col gap-6 opacity-0 md:flex-row md:items-center md:gap-12"
    >
      {/* Image */}
      <div
        className={`group relative w-full overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] transition-all duration-500 hover:border-cyan-500/30 hover:shadow-[0_0_40px_-12px_rgba(6,182,212,0.18)] md:w-1/2 ${isEven ? "" : "md:order-2"}`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none z-[1]" />

        <ImageCarousel images={project.images} title={project.title} />
      </div>

      {/* Content */}
      <div className={`w-full md:w-1/2 ${isEven ? "md:order-2" : "md:order-1"}`}>
        {project.isUniversity && (
          <div className="mb-3">
            <UniversityBadge />
          </div>
        )}
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechLabel key={tech} name={tech} compact />
          ))}
        </div>

        {project.isOpenSource ? (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-all duration-300 hover:text-cyan-400"
          >
            <FiGithub className="text-base" />
            Ver en GitHub
            <FiArrowUpRight className="text-xs" />
          </a>
        ) : (
          <span className="mt-5 inline-flex items-center gap-2 text-sm text-gray-600">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500/60" />
            Caso de estudio privado
          </span>
        )}
      </div>
    </article>
  );
}

/* ── Skills ── */

function Skills() {
  const ref = useInView();

  return (
    <section
      id="skills"
      ref={ref}
      className="mx-auto max-w-5xl px-6 py-24 opacity-0 scroll-mt-24"
    >
      <SectionHeading number="02" label="Skills" />
      <div className="mt-10 flex flex-wrap gap-3">
        {skills.map((name) => (
          <TechLabel key={name} name={name} />
        ))}
      </div>
    </section>
  );
}

/* ── Contact ── */

function Contact() {
  const ref = useInView();

  return (
    <section
      id="contact"
      ref={ref}
      className="mx-auto max-w-5xl px-6 py-24 opacity-0 scroll-mt-24"
    >
      <SectionHeading number="03" label="Contacto" />
      <p className="mt-4 text-base text-gray-500">
        ¿Tienes un proyecto en mente o buscas un becario? Hablemos.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="mailto:aledelgadoo.dev@gmail.com"
          className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-cyan-500/40 hover:text-cyan-300 hover:shadow-[0_0_24px_-8px_rgba(6,182,212,0.2)]"
        >
          <FiMail className="text-xl transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
          aledelgadoo.dev@gmail.com
        </a>
        <a
          href="https://github.com/aledelgadoo"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-violet-500/40 hover:text-violet-300 hover:shadow-[0_0_24px_-8px_rgba(139,92,246,0.2)]"
        >
          <FiGithub className="text-xl transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
          /aledelgadoo
        </a>
      </div>
    </section>
  );
}

/* ── Section heading helper ── */

function SectionHeading({ number, label }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-semibold tracking-widest text-cyan-400/60">
        {number}
      </span>
      <h2 className="text-2xl font-bold text-white">{label}</h2>
      <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
    </div>
  );
}

/* ── App ── */

export default function App() {
  return (
    <div className="min-h-screen text-gray-300 font-sans selection:bg-cyan-500/20 relative">
      {/* Floating spheres */}
      <div className="page-sphere page-sphere-1" />
      <div className="page-sphere page-sphere-2" />
      <div className="page-sphere page-sphere-3" />
      <div className="page-sphere page-sphere-4" />

      <Navbar />
      <HeroAbout />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
