import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    image: "https://cdn.simpleicons.org/django",
    coverImage: "",
    title: "Full Stack Intern — SEPA Validator",
    description: "Web app to automatically validate SEPA XML payment files, reducing rejection risks and improving reliability in financial workflows.",
    techs: [
      { name: "Django REST", img: "https://cdn.simpleicons.org/django" },
      { name: "React", img: "https://cdn.simpleicons.org/react" },
      { name: "SQLite", img: "https://cdn.simpleicons.org/sqlite" },
    ],
    codeLink: "https://github.com/montassarbf/Sepa_Validator/", liveLink: "#",
    screenshots: [
      "/assets/project_sepa_validator/home.jpg",
      "/assets/project_sepa_validator/login.jpg",
      "/assets/project_sepa_validator/signup.jpg",
      "/assets/project_sepa_validator/validate.jpg",
      "/assets/project_sepa_validator/stat.jpg",
      "/assets/project_sepa_validator/historic.jpg",
    ],
  },
  {
    image: "https://cdn.simpleicons.org/javascript",
    title: "Codeforces Tunisian Standings",
    description: "Rankings dashboard showing Tunisian competitive programmers on Codeforces, sortable by solved problems or contest results.",
    techs: [
      { name: "HTML", img: "https://cdn.simpleicons.org/html5" },
      { name: "CSS", img: "https://natebal.com/wp-content/uploads/2025/07/css-grid-layout.png" },
      { name: "JavaScript", img: "https://cdn.simpleicons.org/javascript" },
    ],
    codeLink: "https://github.com/benfraj-helmi/Codeforces-Tunisian-Standings", liveLink: "https://codeforces-tunisian-standings.netlify.app/",
    screenshots: [
      "/assets/Codeforces Tunisian Standings/home.png",
      "/assets/Codeforces Tunisian Standings/problems.png",
      "/assets/Codeforces Tunisian Standings/contest.png",
      "/assets/Codeforces Tunisian Standings/problemstat.png",
      "/assets/Codeforces Tunisian Standings/about.png",
      "/assets/Codeforces Tunisian Standings/contact.png",
    ],
  },
  {
    image: "https://cdn.simpleicons.org/javascript",
    title: "Moody — Mental Health Management",
    description: "Web app for students to share concerns, receive peer support, and track emotional progress. Built during a university hackathon with a modern UI/UX redesign.",
    techs: [
      { name: "HTML", img: "https://cdn.simpleicons.org/html5" },
      { name: "CSS", img: "https://natebal.com/wp-content/uploads/2025/07/css-grid-layout.png" },
      { name: "JavaScript", img: "https://cdn.simpleicons.org/javascript" },
      { name: "Chart.js", img: "https://cdn.simpleicons.org/chartdotjs" },
    ],
    codeLink: "https://github.com/montassarbf/Moody-App", liveLink: "https://moddyapp.netlify.app/",
    screenshots: [
      "/assets/Moody — Mental Health Management/home.png",
      "/assets/Moody — Mental Health Management/stat.png",
      "/assets/Moody — Mental Health Management/problem.png",
      "/assets/Moody — Mental Health Management/victorir.png",
    ],
  },
  {
    image: "https://cdn.simpleicons.org/react",
    title: "OnClick Shop — E-commerce Platform",
    description: "Full-stack e-commerce platform with product browsing, cart management, checkout, user authentication, profile management, and a Laravel REST API backend.",
    techs: [
      { name: "React", img: "https://cdn.simpleicons.org/react" },
      { name: "TypeScript", img: "https://cdn.simpleicons.org/typescript" },
      { name: "Laravel", img: "https://cdn.simpleicons.org/laravel" },
      { name: "Tailwind", img: "https://cdn.simpleicons.org/tailwindcss" },
    ],
    codeLink: "https://github.com/montassarbf/onClickShop", liveLink: "https://on-click-shop.vercel.app",
    screenshots: [
      "/assets/OnClick Shop — E-commerce Platform/home.png",
      "/assets/OnClick Shop — E-commerce Platform/shop.png",
      "/assets/OnClick Shop — E-commerce Platform/deals.png",
      "/assets/OnClick Shop — E-commerce Platform/login.png",
      "/assets/OnClick Shop — E-commerce Platform/signup.png",
      "/assets/OnClick Shop — E-commerce Platform/alerttologin.png",
      "/assets/OnClick Shop — E-commerce Platform/contact.png",
    ],
  },
  {
    image: "https://cdn.simpleicons.org/react",
    title: "NoorQuran — Quran Reading & Learning",
    description: "Modern Quran reader with word-by-word audio, tafsir, translations, multiple reciters, themes, adhkar, prayer times, and quiz mode — built with React and TypeScript.",
    techs: [
      { name: "React", img: "https://cdn.simpleicons.org/react" },
      { name: "TypeScript", img: "https://cdn.simpleicons.org/typescript" },
      { name: "Tailwind", img: "https://cdn.simpleicons.org/tailwindcss" },
      { name: "Supabase", img: "https://cdn.simpleicons.org/supabase" },
    ],
    codeLink: "https://github.com/montassarbf/NoorQuran", liveLink: "https://noor-quran-eta.vercel.app",
    screenshots: [
      "/assets/noor-quran/home.png",
      "/assets/noor-quran/quran.png",
      "/assets/noor-quran/surah.png",
      "/assets/noor-quran/riciters.png",
      "/assets/noor-quran/riciteres.png",
      "/assets/noor-quran/adhkar.png",
      "/assets/noor-quran/tsbih.png",
      "/assets/noor-quran/quiz.png",
    ],
  },
  {
    image: "https://cdn.simpleicons.org/spring",
    title: "Online Scheduling & Resource Optimization Platform for LMS",
    description: "Final-year project (Licence — Data Analysis & Big Data): a full-stack web platform for automatic scheduling of training sessions and resource optimization within a Learning Management System. Features UML-based conceptual modeling, a Spring Boot backend powered by the Timefold OptaPlanner engine, and an AI integration via the Groq API for natural-language constraint processing.",
    techs: [
      { name: "Java", img: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/java/java.png" },
      { name: "Spring Boot", img: "https://cdn.simpleicons.org/springboot" },
      { name: "React", img: "https://cdn.simpleicons.org/react" },
      { name: "TypeScript", img: "https://cdn.simpleicons.org/typescript" },
      { name: "MySQL", img: "https://cdn.simpleicons.org/mysql" },
      { name: "Timefold", img: "https://cdn.simpleicons.org/trpc" },
    ],
    isEducational: true,
    institution: "ISITC Sousse",
    year: "2025 – 2026",
    codeLink: "#",
    liveLink: "#",
    screenshots: [
      "/assets/lms-planning/adminpage.png",
      "/assets/lms-planning/database.png",
      "/assets/lms-planning/activationcompte.png",
      "/assets/lms-planning/activationcompteapp.png",
      "/assets/lms-planning/notificationadmin.png",
      "/assets/lms-planning/notificationformateur.png",
      "/assets/lms-planning/apprenetemploi.png",
      "/assets/lms-planning/drag&drop.png",
      "/assets/lms-planning/etape6.png",
      "/assets/lms-planning/version.png",
    ],
  },
];

function Projects() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    if (cards.length < 2) return;

    const lastIdx = cards.length - 1;
    const lastCardST = ScrollTrigger.create({
      trigger: cards[lastIdx],
      start: "center center",
    });

    cards.forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: "top top",
        end: () => lastCardST.start,
        pin: true,
        pinSpacing: false,
        scrub: 0.5,
      });

      if (i < lastIdx) {
        gsap.to(card, {
          scale: 0.88,
          scrollTrigger: {
            trigger: card,
            start: "top top",
            end: () => lastCardST.start,
            scrub: 0.5,
          },
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <>
      <section id="projects" ref={sectionRef} className="relative bg-gradient-to-br from-blue-50 via-indigo-50/60 to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-indigo-950 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[5%] -left-[15%] w-[55%] h-[55%] rounded-full bg-gradient-to-br from-blue-200/50 to-transparent dark:from-blue-500/10 dark:to-transparent blur-3xl" />
        <div className="absolute top-[30%] -right-[15%] w-[50%] h-[50%] rounded-full bg-gradient-to-tl from-indigo-200/45 to-transparent dark:from-indigo-500/12 dark:to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-[15%] w-[45%] h-[40%] rounded-full bg-gradient-to-tr from-purple-200/35 to-transparent dark:from-purple-500/8 dark:to-transparent blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative z-10 pt-24 pb-8 flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-blue-600 dark:text-blue-400 mb-3"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          What I've Built
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white text-center"
        >
          Featured <span className="text-blue-600">Projects</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-gray-400 dark:text-gray-500 text-sm flex items-center gap-2"
        >
          Scroll down to explore <span className="text-blue-500 animate-bounce">↓</span>
        </motion.p>
      </div>

      {/* GSAP stacked cards */}
      <div className="relative z-10">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
          >
            <div className="w-full max-w-6xl h-full py-6 sm:py-8">
              <ProjectCard {...proj} index={idx} total={projects.length} />
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}

export default Projects;
