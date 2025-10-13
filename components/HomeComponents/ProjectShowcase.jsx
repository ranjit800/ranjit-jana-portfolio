"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useAnimation } from "motion/react";
import { Sparkles, Code, Rocket } from "lucide-react";

// Import images for cursor trailing gallery
import aiCover from "../../public/Images/projects/ai-interview-prep/cover.png";
import movieImg1 from "../../public/Images/projects/movie-app/img1.png";
import luxoraImg1 from "../../public/Images/projects/luxora-realty/img1.png";
import refokusImg1 from "../../public/Images/projects/refokus-clone-imgs/refokusclone1.png";
import labImg1 from "../../public/Images/projects/LabprojectImgs/Labimg1.png";

const ProjectShowcase = () => {
  // Animation controls for the arrow and spacing
  const arrowOutControls = useAnimation();
  const arrowInControls = useAnimation();
  const spaceControls = useAnimation();

  // State for hover
  const [isHovered, setIsHovered] = React.useState(false);

  // Cursor trailing gallery setup
  const sectionRef = useRef(null);
  const overlayRef = useRef(null);
  const lastSpawnTsRef = useRef(0);
  const lastPosRef = useRef(null);
  const imageIndexRef = useRef(0);
  const TRAIL_WIDTH = 350;
  const TRAIL_HEIGHT = 200;
  const MIN_SPAWN_INTERVAL_MS = 120;
  const MIN_SPAWN_DISTANCE_PX = 60;
  const images = [aiCover, movieImg1, luxoraImg1, refokusImg1, labImg1, aiCover]; // Repeat for variety

  const spawnTrailImage = (x, y) => {
    if (!overlayRef.current) return;

    const current = images[imageIndexRef.current % images.length];
    imageIndexRef.current += 1;

    const node = document.createElement("img");
    node.src = current.src || current;
    node.alt = "project trail";
    node.decoding = "async";
    node.loading = "eager";
    node.style.position = "absolute";
    node.style.left = "0px";
    node.style.top = "0px";
    node.style.willChange = "transform, opacity, clip-path";
    node.style.pointerEvents = "none";
    node.style.width = `${TRAIL_WIDTH}px`;
    node.style.height = `${TRAIL_HEIGHT}px`;
    node.style.objectFit = "cover";
    node.style.filter = "saturate(1.2) contrast(1.1) brightness(0.95)";
    node.style.transformOrigin = "50% 50%";
    node.style.opacity = "0";
    node.style.borderRadius = "12px";
    node.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";

    // Slight random rotation and offset
    const rotation = (Math.random() - 0.5) * 12;
    const offsetX = (Math.random() - 0.5) * 40;
    const offsetY = (Math.random() - 0.5) * 40;

    overlayRef.current.appendChild(node);

    const translate = (tx, ty, s = 1, r = 0) => `translate(${tx}px, ${ty}px) rotate(${r}deg) scale(${s})`;

    const revealKeyframes = [
      {
        transform: translate(x + offsetX, y + offsetY, 0.8, rotation),
        opacity: 0,
        clipPath: "inset(50% 50% 50% 50% round 12px)",
      },
      {
        transform: translate(x + offsetX, y + offsetY, 1.0, rotation),
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0% round 12px)",
      },
    ];

    const fadeKeyframes = [
      {
        transform: translate(x + offsetX, y + offsetY, 1.0, rotation),
        opacity: 1,
      },
      {
        transform: translate(x + offsetX + 10, y + offsetY + 10, 0.95, rotation),
        opacity: 0,
      },
    ];

    const first = node.animate(revealKeyframes, {
      duration: 300,
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      fill: "forwards",
    });

    first.finished
      .then(
        () =>
          node.animate(fadeKeyframes, {
            duration: 700,
            easing: "ease-in",
            fill: "forwards",
          }).finished
      )
      .finally(() => {
        if (node && node.parentElement) {
          node.parentElement.removeChild(node);
        }
      });
  };

  const handleMouseMove = (e) => {
    const now = performance.now();
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - TRAIL_WIDTH / 2;
    const y = e.clientY - rect.top - TRAIL_HEIGHT / 2;

    // Distance-based throttle
    const last = lastPosRef.current;
    if (last) {
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.hypot(dx, dy);
      if (dist < MIN_SPAWN_DISTANCE_PX) {
        return;
      }
    }

    // Time-based throttle
    if (now - lastSpawnTsRef.current < MIN_SPAWN_INTERVAL_MS) return;
    lastSpawnTsRef.current = now;
    lastPosRef.current = { x, y };
    spawnTrailImage(x, y);
  };

  const handleMouseEnter = async () => {
    setIsHovered(true);
    arrowOutControls.start({
      x: "50%",
      opacity: 0,
      transition: { duration: 0.3, ease: "linear" },
    });
    arrowInControls.start({
      x: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: "linear" },
    });
    spaceControls.start({
      marginLeft: 32,
      transition: { duration: 0.3, ease: "linear" },
    });
  };

  const handleMouseLeave = async () => {
    setIsHovered(false);
    await arrowInControls.set({ x: "-50%", opacity: 0 });
    await arrowOutControls.set({ x: 0, opacity: 1 });
    await spaceControls.set({ marginLeft: 12 });
  };

  React.useEffect(() => {
    arrowInControls.set({ x: "-50%", opacity: 0 });
    arrowOutControls.set({ x: 0, opacity: 1 });
    spaceControls.set({ marginLeft: 12 });
  }, [arrowInControls, arrowOutControls, spaceControls]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative h-[80vh] w-full flex items-center justify-center md:h-screen bg-gradient-to-br from-blue-500/10 via-black to-purple-600/10 text-white p-8 md:p-12 overflow-hidden"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      {/* Cursor trail overlay */}
      <div ref={overlayRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true" />

      {/* Left Vertical Text */}
      <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 -rotate-90 origin-center hidden md:block">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] flex items-center gap-2">
          <Code className="w-4 h-4" />
          <span className="font-bold text-blue-400">Full Stack</span> Developer
        </p>
      </div>

      {/* Main Centered Content */}
      <div className="text-center flex flex-col justify-center items-center gap-6 z-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs md:text-sm uppercase tracking-[0.2em] font-bold text-blue-400 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Featured Project
          <Sparkles className="w-4 h-4" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[11vw] md:text-[7vw] lg:text-[6.5vw] font-bold leading-[1.1em] tracking-tight"
        >
          CRAFTING DIGITAL <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">EXPERIENCES</span> <br />
          THAT MATTER
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-sm md:text-base text-gray-300 max-w-2xl leading-relaxed"
        >
          From AI-powered learning platforms to full-stack web applications,
          <br className="hidden md:block" />I build solutions that combine cutting-edge technology with intuitive design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xs md:text-sm block md:hidden text-gray-400"
        >
          <span className="font-semibold text-blue-400">Building</span> Innovation
          <br />
          <span className="font-semibold text-purple-400">Creating</span> Impact
        </motion.div>
      </div>

      {/* Right Vertical Text */}
      <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 -rotate-90 origin-center hidden md:block">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] flex items-center gap-2">
          <Rocket className="w-4 h-4" />
          <span className="font-bold text-purple-400">MERN Stack</span> Expert
        </p>
      </div>

      {/* Bottom Center Link */}
      <motion.a
        href="#projects"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute bottom-16 md:bottom-24 inline-flex items-center group z-20 cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ WebkitTapHighlightColor: "transparent" }}
      >
        <div className="relative w-12 h-12 flex items-center justify-center">
          {/* Animated border circle with gradient */}
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-blue-500 to-purple-600 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-180"
            style={{ padding: "2px" }}
          >
            <div className="w-full h-full rounded-full bg-black" />
          </div>

          {/* Outgoing arrow (center to right, fade out) */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={arrowOutControls}
            initial={{ x: 0, opacity: 1 }}
            style={{ width: "100%", height: "100%" }}
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>

          {/* Incoming arrow (from left to center, fade in) */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            animate={arrowInControls}
            initial={{ x: "-50%", opacity: 0 }}
            style={{ width: "100%", height: "100%" }}
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </div>

        <motion.span
          className="text-sm uppercase font-bold tracking-wider bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
          animate={spaceControls}
          initial={{ marginLeft: 12 }}
          style={{ display: "inline-block" }}
        >
          <span className="block md:hidden">View Projects</span>
          <span className="hidden md:block">Explore My Work</span>
        </motion.span>
      </motion.a>

      <style jsx>{`
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default ProjectShowcase;
