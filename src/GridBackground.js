import { useEffect, useRef } from "react";

function GridBackground({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let mouseX = -9999;
    let mouseY = -9999;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const spacing = 50;
      const highlightSize = 100;
      const radius = 140;

      const isDark = document.documentElement.classList.contains("dark");
      const baseColor = isDark ? "96,165,250" : "59,130,246";

      // Base grid — all lines at very low opacity
      ctx.strokeStyle = `rgba(${baseColor},0.04)`;
      ctx.lineWidth = 1;

      for (let x = spacing; x < canvas.width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = spacing; y < canvas.height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Highlighted segments near mouse
      for (let x = spacing; x < canvas.width; x += spacing) {
        const distX = Math.abs(mouseX - x);
        if (distX < radius) {
          const t = Math.max(0, 1 - distX / radius);
          ctx.strokeStyle = `rgba(${baseColor},${t * 0.6})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, Math.max(0, mouseY - highlightSize));
          ctx.lineTo(x, Math.min(canvas.height, mouseY + highlightSize));
          ctx.stroke();
        }
      }

      for (let y = spacing; y < canvas.height; y += spacing) {
        const distY = Math.abs(mouseY - y);
        if (distY < radius) {
          const t = Math.max(0, 1 - distY / radius);
          ctx.strokeStyle = `rgba(${baseColor},${t * 0.6})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(Math.max(0, mouseX - highlightSize), y);
          ctx.lineTo(Math.min(canvas.width, mouseX + highlightSize), y);
          ctx.stroke();
        }
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      if (!animId) {
        animId = requestAnimationFrame(() => {
          draw();
          animId = null;
        });
      }
    };

    const onLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
      draw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement);
    resize();

    window.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ width: "100%", height: "100%" }}
    />
  );
}

export default GridBackground;
