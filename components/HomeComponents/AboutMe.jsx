"use client";

import React from "react";
import { motion } from "motion/react";
import { Flame, Zap, Palette, Rocket, Smartphone, Link2, Settings, Shield, Target, Sparkles, Code2, Database } from "lucide-react";
import Image from "next/image";
import profilePic from "@/public/Images/my-pic.jpg";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const skills = {
    frontend: [
      { icon: Zap, text: "React.js, Next.js & Tailwind CSS", color: "from-blue-400 to-cyan-400" },
      { icon: Palette, text: "GSAP & Framer Motion", color: "from-purple-400 to-pink-400" },
      { icon: Rocket, text: "API Integration & State Management", color: "from-orange-400 to-red-400" },
      { icon: Smartphone, text: "Responsive & Mobile-First Design", color: "from-green-400 to-emerald-400" },
    ],
    backend: [
      { icon: Code2, text: "RESTful & GraphQL APIs", color: "from-teal-400 to-cyan-400" },
      { icon: Settings, text: "Node.js & Express.js", color: "from-yellow-400 to-orange-400" },
      { icon: Database, text: "MongoDB & Firebase", color: "from-green-400 to-teal-400" },
      { icon: Shield, text: "JWT & OAuth Authentication", color: "from-red-400 to-pink-400" },
    ],
  };

  return (
    <section className="relative bg-black text-white py-20 md:py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-600/10 via-transparent to-transparent" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">About Me</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Transforming Ideas Into</span>
            <br />
            <span className="text-white">Digital Reality</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Side - Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center lg:items-start gap-8"
          >
            {/* Profile Image with Gradient Border */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse" />
              <div className="relative">
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden border-4 border-black">
                  <Image src={profilePic} alt="Ranjit Jana" fill className="object-cover hover:scale-110 transition-transform duration-700" />
                </div>
                {/* Floating Badge */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-6 -right-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl px-6 py-3 shadow-2xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    <span className="text-white font-bold text-sm">Open to Work</span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
              {[
                { number: "6+", label: "Months Exp" },
                { number: "10+", label: "Projects" },
                { number: "100%", label: "Dedicated" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-4 text-center hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{stat.number}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
            {/* Intro Text */}
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-gray-300 text-lg leading-relaxed">
                Hey there! I'm <span className="font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Ranjit Jana</span>, a passionate{" "}
                <span className="font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Full Stack MERN Developer</span> specializing in creating
                stunning, high-performance web applications.
              </p>
              <p className="text-gray-400 leading-relaxed">
                With 6 months of experience at <span className="text-blue-400 font-semibold">North Star Metrics</span>, I've developed crypto-based platforms with real-time data
                integration and interactive UI components. Now as a freelancer, I'm ready to bring your ideas to life!
              </p>
            </motion.div>

            {/* Frontend Skills */}
            <motion.div variants={itemVariants} className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-5 h-5 text-orange-400" />
                <h3 className="text-xl font-bold text-white">Frontend Mastery</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skills.frontend.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="group relative bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm border border-gray-800 rounded-xl p-4 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
                      <div className="flex items-start gap-3 relative z-10">
                        <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`} />
                        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{skill.text}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Backend Skills */}
            <motion.div variants={itemVariants} className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <Link2 className="w-5 h-5 text-green-400" />
                <h3 className="text-xl font-bold text-white">Backend & Integration</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skills.backend.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="group relative bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm border border-gray-800 rounded-xl p-4 hover:border-green-500/50 transition-all duration-300 cursor-pointer"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
                      <div className="flex items-start gap-3 relative z-10">
                        <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`} />
                        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{skill.text}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div variants={itemVariants} className="pt-6">
              <div className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-blue-500/20 rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Target className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">Let's Work Together!</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Currently available for freelance projects and full-time opportunities. Let's create something amazing together!
                    </p>
                  </div>
                </div>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
                >
                  <Rocket className="w-5 h-5" />
                  <span>Hire Me</span>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
