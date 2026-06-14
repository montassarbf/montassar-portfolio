import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CodeBracketIcon,
  CircleStackIcon,
  CommandLineIcon,
  SparklesIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import Scroll from "./Scroll";
import GridBackground from "./GridBackground";

const services = [
  { title: "Frontend Development", icon: CodeBracketIcon, desc: "React.js, TypeScript, Tailwind CSS" },
  { title: "Fullstack Development", icon: CircleStackIcon, desc: "Spring Boot, Django, Laravel" },
  { title: "Problem Solving", icon: CommandLineIcon, desc: "Algorithms, Data Structures, Codeforces" },
];

const stats = [
  { end: 12, suffix: "+", label: "Projects" },
  { end: 95, suffix: "%", label: "Satisfaction" },
  { end: 2, suffix: "+", label: "Years Exp" },
];

const dataRow1 = [
  { img: "https://cdn.simpleicons.org/html5" },
  { img: "https://natebal.com/wp-content/uploads/2025/07/css-grid-layout.png" },
  { img: "https://cdn.simpleicons.org/tailwindcss" },
  { img: "https://cdn.simpleicons.org/javascript" },
  { img: "https://cdn.simpleicons.org/react" },
  { img: "https://cdn.simpleicons.org/typescript" },
];

const dataRow2 = [
  { img: "https://cdn.simpleicons.org/python" },
  { img: "https://cdn.simpleicons.org/django" },
  { img: "https://cdn.simpleicons.org/php" },
  { img: "https://cdn.simpleicons.org/laravel" },
  { img: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/java/java.png" },
  { img: "https://cdn.simpleicons.org/springboot" },
];

const highlights = [
  { icon: CommandLineIcon, text: "Clean, maintainable code" },
  { icon: SparklesIcon, text: "Pixel-perfect UI implementation" },
  { icon: GlobeAltIcon, text: "Full-stack development" },
];

function Counter({ end, duration = 2000, visible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, visible]);

  return <span>{count}</span>;
}

function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        id="about"
        ref={sectionRef}
        className="relative py-24 lg:py-32 bg-gray-50 dark:bg-gray-900 overflow-hidden"
      >
        {/* Animated grid background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-blue-100/50 to-transparent dark:from-blue-900/15 dark:to-transparent blur-3xl" />
          <div className="absolute top-[40%] -right-[10%] w-[45%] h-[45%] rounded-full bg-gradient-to-tl from-indigo-100/40 to-transparent dark:from-indigo-900/10 dark:to-transparent blur-3xl" />
          <div className="absolute bottom-[5%] left-[20%] w-[35%] h-[35%] rounded-full bg-gradient-to-tr from-purple-100/30 to-transparent dark:from-purple-900/8 dark:to-transparent blur-3xl" />
          <GridBackground />
        </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-blue-600 dark:text-blue-400">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            About Me
            <span className="w-2 h-2 rounded-full bg-blue-500" />
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Who <span className="text-blue-600">I Am</span>
          </h2>
          <p className="mt-4 text-gray-400 dark:text-gray-500 max-w-lg mx-auto">
            A passionate developer turning ideas into elegant digital experiences
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Bio card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-gray-800/30 backdrop-blur-sm shadow-lg shadow-gray-200/50 dark:shadow-black/20">
              <div className="flex items-start gap-4 mb-5">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-blue-500/20">
                  MB
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Montassar BEN FRAJ
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    Software Engineer
                  </p>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                I'm a final-year software engineering student from Tunisia with a strong passion for crafting
                modern, responsive web and mobile applications — from pixel-perfect UIs to solid backend
                architectures.
              </p>

              <div className="mt-4 pt-4">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I thrive on turning complex problems into elegant solutions. Whether it's building a
                  seamless full-stack product or optimizing a single component, I care deeply about
                  performance, clean code, and the details that make a great user experience.
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                    className="flex sm:flex-col items-center sm:items-center gap-3 sm:gap-2 p-3 sm:p-4 rounded-xl bg-white/80 dark:bg-gray-800/30 backdrop-blur-sm shadow-sm shadow-gray-200/50 dark:shadow-black/10"
                  >
                    <Icon className="w-5 h-5 text-blue-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300 text-center leading-tight">
                      {item.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Stats - Circular progress rings */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {stats.map((s, i) => {
                const progress = s.suffix === "+" ? Math.min(s.end / 20 * 100, 100) : s.end;
                const emojis = ["🚀", "💯", "📅"];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="relative flex flex-col items-center gap-2 p-4"
                  >
                    {/* Circular progress ring */}
                    <div className="relative w-[72px] h-[72px] sm:w-[80px] sm:h-[80px]">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                        <circle
                          cx="40" cy="40" r="34"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="text-gray-200 dark:text-gray-700"
                        />
                        <motion.circle
                          cx="40" cy="40" r="34"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={213.6}
                          initial={{ strokeDashoffset: 213.6 }}
                          whileInView={{ strokeDashoffset: 213.6 - (213.6 * progress) / 100 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                          className="text-blue-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400">
                          <Counter end={s.end} visible={visible} />
                          {s.suffix}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      {emojis[i]} {s.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right - Services & expertise */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4">
              {services.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="group relative p-5 rounded-2xl bg-white/80 dark:bg-gray-800/30 backdrop-blur-sm shadow-sm shadow-gray-200/50 dark:shadow-black/10 hover:shadow-lg hover:shadow-blue-200/30 dark:hover:shadow-blue-900/20 transition-all duration-300"
                  >
                    {/* Hover gradient accent */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-blue-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

                    <div className="flex items-center gap-5">
                      <div className="shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/10 transition-all duration-300">
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Tool Proficiency */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 p-5 rounded-2xl bg-white/80 dark:bg-gray-800/30 backdrop-blur-sm shadow-lg shadow-gray-200/50 dark:shadow-black/20"
            >
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
                ⚡ Tool Proficiency
              </p>
              <div className="space-y-3">
                {[
                  { name: "React & TypeScript", pct: 90, emoji: "⚛️" },
                  { name: "Python & Django", pct: 85, emoji: "🐍" },
                  { name: "Spring Boot & Java", pct: 80, emoji: "☕" },
                  { name: "Laravel & PHP", pct: 75, emoji: "🐘" },
                  { name: "SQL & Databases", pct: 70, emoji: "💾" },
                ].map((tool, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {tool.emoji} {tool.name}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">{tool.pct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tool.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.8 + i * 0.15, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Tech scroll rows */}
        <div className="mt-20 space-y-4">
          <Scroll data={dataRow1} direction="left" enterDelay="0.1s" />
          <Scroll data={dataRow2} direction="right" enterDelay="0.3s" />
        </div>
      </div>
    </section>
    </>
  );
}

export default About;
