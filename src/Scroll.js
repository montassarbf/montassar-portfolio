import React, { useEffect, useRef, useState } from "react";

const SCROLL_STYLES = `
  @keyframes scroll-left {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes scroll-right {
    0%   { transform: translateX(-50%); }
    100% { transform: translateX(0); }
  }
  @keyframes scroll-row-in {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .scroll-wrapper {
    overflow: hidden;
    width: 100%;
    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    opacity: 0;
  }
  .scroll-wrapper.scroll-entered {
    animation: scroll-row-in 0.7s ease forwards;
  }

  .scroll-track {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    width: max-content;
    gap: 50px;
    align-items: center;
    padding: 20px;
  }
  .scroll-track.dir-left  { animation: scroll-left  18s linear infinite; }
  .scroll-track.dir-right { animation: scroll-right 18s linear infinite; }
  .scroll-track:hover { animation-play-state: paused; }

  .scroll-card {
    flex-shrink: 0;
    width: 90px;
    height: 90px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255,255,255,0.7);
    border: 1px solid rgba(59,130,246,0.15);
    border-radius: 16px;
    padding: 12px;
    backdrop-filter: blur(6px);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .dark .scroll-card {
    background: rgba(30,41,59,0.6);
    border-color: rgba(96,165,250,0.15);
  }
  .scroll-card:hover {
    transform: translateY(-4px) scale(1.08);
    box-shadow: 0 8px 24px rgba(59,130,246,0.22);
  }

  /* Grayscale by default, full color on hover */
  .scroll-card img {
    width: 80px;
    height: 80px;
    object-fit: contain;
    filter: grayscale(100%) opacity(0.55);
    transition: filter 0.3s ease;
  }
  .scroll-card:hover img {
    filter: grayscale(0%) opacity(1);
  }
`;

function injectStyles() {
  if (typeof document !== "undefined" && !document.getElementById("scroll-styles")) {
    const tag = document.createElement("style");
    tag.id = "scroll-styles";
    tag.textContent = SCROLL_STYLES;
    document.head.appendChild(tag);
  }
}

function Card({ img, name }) {
  return (
    <div className="scroll-card">
      <img src={img} alt={name || ""} />
    </div>
  );
}

/**
 * Props:
 *  - data:        array of { img, name? } objects
 *  - direction:   "left" | "right"
 *  - enterDelay:  CSS delay string e.g. "0.5s"
 */
export default function Scroll({ data = [], direction = "left", enterDelay = "0s" }) {
  injectStyles();

  const wrapperRef = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (wrapperRef.current) observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  const items = [...data, ...data, ...data];

  return (
    <div
      ref={wrapperRef}
      className={`scroll-wrapper ${direction === "left" ? "pt-10 pb-1" : "pb-10 pt-1"} ${entered ? "scroll-entered" : ""}`}
      style={{ animationDelay: entered ? enterDelay : "0s" }}
    >
      <div className={`scroll-track dir-${direction}`}>
        {items.map((el, index) => (
          <Card key={index} img={el.img} name={el.name} />
        ))}
      </div>
    </div>
  );
}