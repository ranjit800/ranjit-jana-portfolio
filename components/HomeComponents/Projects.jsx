"use client";

import React, { useRef } from "react";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import { Rocket, Flame, Github, ExternalLink, Briefcase, User, ArrowRight } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/autoplay";
import Image from "next/image";

// Import project images
import aiCover from "@/public/Images/projects/ai-interview-prep/cover.png";
import movieImg1 from "@/public/Images/projects/movie-app/img1.png";
import luxoraImg1 from "@/public/Images/projects/luxora-realty/img1.png";
import refokusImg1 from "@/public/Images/projects/refokus-clone-imgs/refokusclone1.png";
import labImg1 from "@/public/Images/projects/LabprojectImgs/Labimg1.png";
import hthImg1 from "@/public/Images/projects/hthimgs/hthimg1.png";
import northstarImg1 from "@/public/Images/projects/nts-imgs/img1.png";

const projects = [
  {
    _id: "1",
    type: "Professional",
    name: "AI Interview Prep Assistant",
    desc: "An intelligent, AI-powered learning platform designed to help users master any topic for technical interviews. Features dynamic quiz generation, gamified points system, and full user authentication with JWT.",
    visitURL: "https://ai-interview-prep-rk35.vercel.app/login",
    repo: "https://github.com/ranjit800/ai-interview-prep",
    imageUrl: aiCover,
    tech: ["Next.js", "MongoDB", "Google Gemini API", "JWT Auth"],
  },
  {
    _id: "2",
    type: "Professional",
    name: "Luxora Realty",
    desc: "A full-featured real estate listing platform built with the MERN stack. Users can create, edit, and browse listings with authentication powered by Firebase and MongoDB.",
    visitURL: "https://luxora-realty-real-estate-services.onrender.com",
    repo: "https://github.com/ranjit800/mern-real-estate",
    imageUrl: luxoraImg1,
    tech: ["React", "Node.js", "MongoDB", "Firebase"],
  },
  {
    _id: "3",
    type: "Professional",
    name: "Rj Movie App",
    desc: "A React-based movie browsing platform that fetches and displays trending movies, TV shows, and web series using the TMDB API. Features search, filters, ratings, and trailer viewing.",
    visitURL: "https://rj-movie-find-app.onrender.com/",
    repo: "https://github.com/ranjit800/Rj-movie-app",
    imageUrl: movieImg1,
    tech: ["React", "TMDB API", "Tailwind CSS"],
  },
  {
    _id: "4",
    type: "Work",
    name: "North Star Metricx",
    desc: "A fully responsive cryptocurrency platform offering real-time market data, seamless trading experience, and secure API integration with GSAP animations for smooth UI.",
    visitURL: "",
    repo: "",
    imageUrl: northstarImg1,
    tech: ["Next.js", "GSAP", "WebSockets"],
  },
  {
    _id: "5",
    type: "Professional",
    name: "Refokus Clone",
    desc: "A pixel-perfect clone of Refokus.com featuring smooth animations and transitions using Framer Motion and Locomotive Scroll with an interactive, responsive design.",
    visitURL: "https://refokus-clone-rj.vercel.app/",
    repo: "https://github.com/ranjit800/refokus-clone",
    imageUrl: refokusImg1,
    tech: ["React", "Framer Motion", "Locomotive Scroll"],
  },
  {
    _id: "6",
    type: "Professional",
    name: "HTH Ture and Hotel",
    desc: "A modern hotel booking website with an elegant UI and seamless user experience. Features responsive design, room booking UI, and interactive gallery.",
    visitURL: "https://hth-ture-and-hotel.vercel.app/",
    repo: "https://github.com/ranjit800/hthTureAndHotel",
    imageUrl: hthImg1,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    _id: "7",
    type: "Personal",
    name: "Nakya Lab Management",
    desc: "A comprehensive chemistry lab management system currently under active development. Building a modern solution for experiment tracking, inventory management and data analysis.",
    visitURL: "",
    repo: "https://github.com/ranjit800/nakya-lab",
    imageUrl: labImg1,
    tech: ["React", "Redux", "Chart.js"],
  },
];

const Projects = () => {
  const swiperRef = useRef(null);

  const slides = projects.length < 3 ? [...projects, ...projects] : projects;

  return (
    <div className="relative h-auto w-full overflow-x-hidden bg-black py-20 md:py-32">
      <div className="relative mx-auto h-auto w-full max-w-[1600px] px-3 md:px-8 flex flex-col items-center">
        {/* Heading */}
        <motion.div
          className="relative h-28 flex justify-center items-end mb-8"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="absolute font-bold tracking-tight text-white/10 text-7xl md:text-8xl">Projects</h2>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
            <Rocket className="w-10 h-10 text-blue-400" />
            My Projects
          </h1>
        </motion.div>

        {/* Swiper */}
        <div className="relative w-full h-auto pt-14">
          <Swiper
            modules={[EffectCoverflow, Autoplay]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            slidesPerView={3}
            spaceBetween={-200}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            speed={900}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 400,
              modifier: 3,
              slideShadows: true,
              scale: 1,
            }}
            className="w-full"
            style={{ paddingBottom: "60px", minHeight: "650px" }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 0 },
              640: { slidesPerView: 1.2, spaceBetween: -60 },
              1024: { slidesPerView: 3, spaceBetween: -200 },
              1400: { slidesPerView: 3, spaceBetween: -320 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
          >
            {slides.map((project, idx) => (
              <SwiperSlide
                key={idx}
                className="relative w-[400px] md:w-[500px] lg:w-[600px] h-[650px] sm:h-[600px] md:h-[700px] min-h-[650px] transition-transform bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-gray-700/50"
                style={{
                  borderRadius: "36px",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px 0 rgba(59, 130, 246, 0.3)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "stretch",
                }}
                onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
                onMouseLeave={() => swiperRef.current?.autoplay?.start()}
              >
                {/* Image Section */}
                <div className="relative w-full h-[240px] md:h-[350px] overflow-hidden bg-gray-900">
                  <Image src={project.imageUrl} alt={project.name} fill className="object-cover hover:scale-110 transition-transform duration-700" />
                </div>

                {/* Project Details */}
                <div className="relative p-6 w-full h-full flex flex-col justify-start items-start">
                  <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-3 mb-4">
                    <h2 className="text-white text-2xl md:text-3xl font-bold">{project.name}</h2>
                    <div className="flex items-center text-xs text-white/90 gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-3 py-1.5 border border-blue-500/30 rounded-full">
                      {project.type === "Personal" ? (
                        <User className="w-3 h-3 text-blue-400" />
                      ) : project.type === "Work" ? (
                        <Briefcase className="w-3 h-3 text-purple-400" />
                      ) : (
                        <Flame className="w-3 h-3 text-orange-400" />
                      )}
                      <p className="font-semibold">{project.type}</p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-300 mb-4 line-clamp-4">{project.desc}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-full text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links Section */}
                <div className="absolute bottom-6 right-6 flex items-center justify-end gap-3">
                  {project.visitURL !== "" ? (
                    <a
                      href={project.visitURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full flex items-center justify-center gap-2 font-semibold text-sm hover:scale-105 transition-all shadow-lg shadow-blue-500/50"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live</span>
                    </a>
                  ) : (
                    <div className="px-4 py-2 bg-gray-800/50 border border-gray-700 text-gray-500 rounded-full flex items-center justify-center gap-2 text-sm">
                      <ExternalLink className="w-4 h-4" />
                      <span>Private</span>
                    </div>
                  )}

                  {project.repo !== "" ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-full flex items-center justify-center gap-2 font-semibold text-sm hover:scale-105 transition-all border border-gray-600"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                  ) : (
                    <div className="px-4 py-2 bg-gray-800/50 border border-gray-700 text-gray-500 rounded-full flex items-center justify-center gap-2 text-sm">
                      <Github className="w-4 h-4" />
                      <span>Private</span>
                    </div>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* GitHub CTA */}
        <motion.a
          className="group flex items-center gap-4 text-lg pl-6 pr-2 py-2 border-2 border-white/30 rounded-full 
                     transition-all duration-300 ease-in-out hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:border-transparent hover:cursor-pointer mt-8"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover="hover"
          href="https://github.com/ranjit800"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="text-white group-hover:text-white font-semibold">View More on GitHub</span>
          <motion.div
            variants={{
              hover: { rotate: 360, scale: 1.1 },
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center"
          >
            <ArrowRight className="text-white" size={20} />
          </motion.div>
        </motion.a>
      </div>
    </div>
  );
};

export default Projects;
