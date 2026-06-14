import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState(null);
  const [formStatus, setFormStatus] = useState("idle"); // "idle", "submitting", "success", "error"

  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);

    const dots = Array.from({ length: 30 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
      r: Math.random() * 1.5 + 0.5,
    }));

    const isDark = () =>
      document.documentElement.classList.contains("dark") ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    let animId;
    function loop() {
      ctx.clearRect(0, 0, W, H);
      const dark = isDark();
      dots.forEach((d) => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "rgba(96,165,250,0.15)" : "rgba(37,99,235,0.2)";
        ctx.fill();
      });
      animId = requestAnimationFrame(loop);
    }
    loop();

    const onResize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", onResize); };
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    try {
      const response = await fetch("https://formsubmit.co/ajax/montassarbenfraj1234@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message
        })
      });

      const data = await response.json();
      if (response.ok && data.success === "true") {
        setFormStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (err) {
      setFormStatus("error");
    }
  };

  const fields = [
    { name: "name", label: "Your Name", type: "text" },
    { name: "email", label: "Your Email", type: "email" },
  ];

  return (
    <section
      id="contacts"
      className="relative py-24 lg:py-32 overflow-hidden bg-gray-50 dark:bg-gray-900"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ display: "block" }}
      />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[45%] h-[45%] rounded-full bg-gradient-to-bl from-blue-100/50 via-indigo-50/30 to-transparent dark:from-blue-900/15 dark:via-indigo-900/8 dark:to-transparent blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-indigo-100/40 via-purple-50/20 to-transparent dark:from-indigo-900/10 dark:via-purple-900/5 dark:to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-[0.2em] uppercase text-blue-600 dark:text-blue-400">
            Get in Touch
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Let's Work <span className="text-blue-600">Together</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-blue-600 rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Left — Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/50 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Contact Info
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Email", value: "montassarbenfraj1234@gmail.com", href: "mailto:montassarbenfraj1234@gmail.com", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
                  { label: "Location", value: "Tunisia", icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" },
                  { label: "WhatsApp", value: "+216 20 619 233", href: "https://wa.me/20619233", icon: "M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" },
                ].map((item, i) => (
                  <div key={i}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-3 group"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                          </svg>
                        </span>
                        <div>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{item.label}</p>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {item.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                          </svg>
                        </span>
                        <div>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{item.label}</p>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{item.value}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Social mini cards */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "GitHub", href: "https://github.com/montassarbf", img: "https://cdn.simpleicons.org/github" },
                { name: "LinkedIn", href: "https://www.linkedin.com/in/montassar-benfraj-43a527282/", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/LinkedIn_icon.svg/3840px-LinkedIn_icon.svg.png" },
                { name: "Codeforces", href: "https://codeforces.com/profile/montassarbf", img: "https://cdn.iconscout.com/icon/free/png-256/free-code-forces-logo-icon-svg-download-png-2944796.png" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/50 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group"
                >
                  <img src={s.img} alt={s.name} className="h-6 w-6 object-contain grayscale-[0.5] group-hover:grayscale-0 transition-all" />
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
                    {s.name}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl glass-card border border-gray-200/50 dark:border-gray-800/40 shadow-xl"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                Send a Message
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                Fill out the form below and I'll get back to you directly.
              </p>

              <div className="space-y-5">
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {fields.map((field) => (
                    <div key={field.name} className="relative">
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        onFocus={() => setFocused(field.name)}
                        onBlur={() => setFocused(null)}
                        required
                        className="peer w-full px-4 py-3.5 bg-white/50 dark:bg-slate-900/40 border border-gray-200/60 dark:border-gray-700/50 rounded-xl text-sm text-gray-900 dark:text-gray-100 placeholder-transparent focus:outline-none focus:ring-4 focus:ring-amber-500/10 dark:focus:ring-amber-400/10 focus:border-amber-500 dark:focus:border-amber-400 transition-all duration-300"
                        placeholder={field.label}
                      />
                      <span
                        className={`absolute left-4 transition-all duration-300 pointer-events-none text-sm ${
                          focused === field.name || formData[field.name]
                            ? "-top-2.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-900 px-1.5 rounded"
                            : "top-3.5 text-gray-400 dark:text-gray-500"
                        }`}
                      >
                        {field.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    required
                    rows={5}
                    className="peer w-full px-4 py-3.5 bg-white/50 dark:bg-slate-900/40 border border-gray-200/60 dark:border-gray-700/50 rounded-xl text-sm text-gray-900 dark:text-gray-100 placeholder-transparent focus:outline-none focus:ring-4 focus:ring-amber-500/10 dark:focus:ring-amber-400/10 focus:border-amber-500 dark:focus:border-amber-400 transition-all duration-300 resize-none"
                    placeholder="Your Message"
                  />
                  <span
                    className={`absolute left-4 transition-all duration-300 pointer-events-none text-sm ${
                      focused === "message" || formData.message
                        ? "-top-2.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-900 px-1.5 rounded"
                        : "top-3.5 text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    Your Message
                  </span>
                </div>

                <motion.button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  whileHover={formStatus !== "submitting" ? { scale: 1.01 } : {}}
                  whileTap={formStatus !== "submitting" ? { scale: 0.99 } : {}}
                  className={`w-full py-3.5 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg ${
                    formStatus === "submitting"
                      ? "bg-gray-400 dark:bg-gray-700 text-white cursor-not-allowed shadow-none"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/20 hover:shadow-blue-500/35"
                  }`}
                >
                  {formStatus === "submitting" ? (
                    <>
                      <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </motion.button>

                {formStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs sm:text-sm font-medium flex items-start gap-2.5 shadow-sm"
                  >
                    <span className="text-base shrink-0 mt-0.5">✉️</span>
                    <span>
                      Message sent successfully! FormSubmit will send you a confirmation link on your first submit.
                    </span>
                  </motion.div>
                )}
                {formStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs sm:text-sm font-medium flex items-start gap-2.5 shadow-sm"
                  >
                    <span className="text-base shrink-0 mt-0.5">⚠️</span>
                    <span>Failed to send. Please try again or email me directly at montassarbenfraj1234@gmail.com.</span>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
