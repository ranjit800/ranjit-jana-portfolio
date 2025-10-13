"use client"

import { Rocket } from "lucide-react";
import background from "@/public/Images/bgThree.svg"



const ShortBio = () => {


  return (
    <section 
      className="bg-black text-white py-16 flex justify-center items-center min-h-screen"
      style={{
        backgroundImage: `url(${background.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-3xl text-center space-y-4 px-6 md:px-0 ">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 inline-flex items-center gap-3 text-transparent bg-clip-text">
          Crafting Scalable & Stunning Web Experiences <Rocket className="w-10 h-10 text-blue-400" />
        </h2>
        <p className="text-lg md:text-xl text-gray-300">
          I specialize in building fast, responsive, and user-friendly web applications with React, Tailwind CSS & Node.js. Passionate about clean UI/UX and seamless performance.
        </p>
        <button className="mt-6">
          <a
            href="#contact"
            className="px-6 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 transition-all duration-300 shadow-lg inline-flex items-center gap-2"
          >
            <Rocket className="w-5 h-5" /> Let's Build Together
          </a>
        </button>
      </div>
    </section>
  );
};

export default ShortBio;
