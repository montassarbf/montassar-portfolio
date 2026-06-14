import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const roles = [
  { text: "Software Engineer", emoji: "💻" },
  { text: "Full-Stack Developer", emoji: "⚡" },
  { text: "UI/UX Enthusiast", emoji: "🎨" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Home() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null });
  const animRef = useRef(null);
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex].text;
    let timeout;

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 1800);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 40);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);

    const getConfig = () => {
      const mobile = W < 640;
      return {
        COUNT: mobile ? 38 : 100,
        MAX_DIST: mobile ? 85 : 150,
        MOUSE_R: mobile ? 110 : 220,
      };
    };
    let { COUNT, MAX_DIST, MOUSE_R } = getConfig();

    const isDark = () =>
      document.documentElement.classList.contains("dark") ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    class Dot {
      constructor() { this.init(); }
      init() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.r = Math.random() * 2 + 0.8;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        const { x: mx, y: my } = mouseRef.current;
        if (mx !== null) {
          const dx = this.x - mx, dy = this.y - my;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_R && d > 0) {
            const f = ((MOUSE_R - d) / MOUSE_R) * 2.5;
            this.x += (dx / d) * f;
            this.y += (dy / d) * f;
          }
        }
        if (this.x < 0 || this.x > W) this.vx *= -1;
        if (this.y < 0 || this.y > H) this.vy *= -1;
        this.x = Math.max(0, Math.min(W, this.x));
        this.y = Math.max(0, Math.min(H, this.y));
      }
      draw() {
        const dark = isDark();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "rgba(96,165,250,0.85)" : "rgba(59,130,246,0.75)";
        ctx.fill();
      }
    }

    const dots = Array.from({ length: COUNT }, () => new Dot());

    function drawConnections() {
      const dark = isDark();
      const { x: mx, y: my } = mouseRef.current;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const d = Math.hypot(dx, dy);
          if (d < MAX_DIST) {
            const t = 1 - d / MAX_DIST;
            // Blue connection lines between yellow dots
            const opacity = dark ? 0.08 + t * 0.35 : 0.15 + t * 0.60;
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = dark
              ? `rgba(96,165,250,${opacity})`
              : `rgba(59,130,246,${opacity})`;
            ctx.lineWidth = 0.3 + t * 0.7;
            ctx.stroke();
          }
        }
        if (mx !== null) {
          const dx = dots[i].x - mx;
          const dy = dots[i].y - my;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_R) {
            const t = 1 - d / MOUSE_R;
            // Mouse lines: bright blue with yellow tint
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = dark
              ? `rgba(147,197,253,${0.30 + t * 0.50})`
              : `rgba(37,99,235,${0.35 + t * 0.55})`;
            ctx.lineWidth = 0.5 + t * 1.0;
            ctx.stroke();
          }
        }
      }
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      dots.forEach((d) => { d.update(); d.draw(); });
      drawConnections();
      animRef.current = requestAnimationFrame(loop);
    }
    loop();

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { mouseRef.current = { x: null, y: null }; };
    const onResize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      const cfg = getConfig();
      COUNT = cfg.COUNT;
      MAX_DIST = cfg.MAX_DIST;
      MOUSE_R = cfg.MOUSE_R;
      while (dots.length < COUNT) dots.push(new Dot());
      dots.length = COUNT;
      dots.forEach((d) => d.init());
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20 overflow-hidden bg-white dark:bg-gray-950"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        style={{ display: "block" }}
      />

      {/* Background gradient blobs — blue palette */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-blue-100/50 via-indigo-50/30 to-transparent dark:from-blue-950/20 dark:via-indigo-950/10 dark:to-transparent blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-indigo-100/30 via-blue-50/20 to-transparent dark:from-indigo-950/15 dark:via-blue-950/8 dark:to-transparent blur-3xl" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-6xl mx-auto px-6 w-full pb-36 sm:pb-40 lg:pb-40"
      >
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
          {/* Profile image */}
          <motion.div variants={itemVariants} className="shrink-0">
            <div className="relative group">
              {/* Spinning gradient ring — blue */}
              <div
                className="absolute inset-[-6px] rounded-full opacity-60 group-hover:opacity-100 blur-[2px] transition-opacity duration-500 animate-[spin_6s_linear_infinite]"
                style={{
                  background: "conic-gradient(from 0deg, #3b82f6, #6366f1, #60a5fa, #3b82f6)",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2px))",
                }}
              />
              {/* Outer decorative ring */}
              <div className="absolute inset-[-14px] rounded-full border border-blue-200/50 dark:border-blue-800/30 opacity-40 group-hover:opacity-70 transition-opacity duration-500" />

              <div className="relative w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] lg:w-[320px] lg:h-[320px] rounded-full overflow-hidden ring-[3px] ring-white dark:ring-gray-800 shadow-2xl shadow-blue-500/10 dark:shadow-blue-500/5">
                <img
                  src="/profile-avatar.png"
                  alt="Montassar BEN FRAJ"
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                  width={200}
                  height={200}
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            

            {/* Typewriter role text — blue */}
            <motion.div variants={itemVariants} className="mb-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold tracking-[0.15em] uppercase text-blue-600 dark:text-blue-400">
                <span className="text-base">{roles[roleIndex].emoji}</span>
                <span>{displayText}</span>
                <span className="inline-block w-[2px] h-4 bg-blue-600 dark:bg-blue-400 animate-pulse" />
              </span>
            </motion.div>

            {/* Main heading — blue gradient on name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-[1.05] tracking-tight"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 bg-clip-text text-transparent">
                Montassar
              </span>.
              <br />
              <span className="relative">
                BEN FRAJ
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full hidden lg:block" />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Full-stack developer crafting elegant, high-performance web &amp; mobile applications.
              Passionate about clean code, pixel-perfect UIs, and great user experiences.
            </motion.p>

            {/* Tech stack pills */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start"
            >
              {["React", "TypeScript", "Tailwind", "Django", "Laravel"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-blue-500/50 dark:hover:border-blue-400/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons — blue */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <a
                href="#contacts"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
              >
                <span className="relative z-10">Get in Touch</span>
                <svg className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-semibold rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                View Projects
                <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex items-center gap-4 justify-center lg:justify-start"
            >
              <span className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500">Connect</span>
              <span className="w-8 h-px bg-gray-300 dark:bg-gray-700" />
              {[
                { name: "GitHub", href: "https://github.com/montassarbf", icon: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" },
                { name: "LinkedIn", href: "https://www.linkedin.com/in/montassar-benfraj-43a527282/", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 hover:-translate-y-0.5 transition-all duration-300"
                  aria-label={social.name}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-gray-400 pb-10 dark:text-gray-600">
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1.5 rounded-full bg-blue-500"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Home;
