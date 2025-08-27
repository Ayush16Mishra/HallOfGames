"use client"; // required for framer-motion (client component)

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-black via-blue-950 to-black text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-12 py-6">
        <div className="text-xl font-bold">VRWorld</div>
        <ul className="flex gap-8">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#services" className="hover:text-blue-400">Services</a></li>
          <li><a href="#about" className="hover:text-blue-400">About us</a></li>
          <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
        </ul>
        {/* Routing with Next.js */}
        <Link href="/signup">
          <button className="px-4 py-2 rounded-md 
            bg-white/10 border border-white/20 
            backdrop-blur-md text-white 
            hover:bg-white/20 transition"
>
            Sign up
          </button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-between px-12 py-20">
        {/* Animated Text */}
        <motion.div
          className="max-w-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold leading-tight">
            <span className="text-blue-400">Explore</span> the fascinating <br /> world of VR
          </h1>
          <p className="text-gray-300 mt-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut cursus ex lorem, 
            ut maximus dui fermentum sed. 
          </p>
          {/* Button with animation */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="mt-8 px-6 py-3 rounded-lg
             bg-white/10 border border-white/20
             backdrop-blur-md text-white font-medium
             hover:bg-white/20 transition"
             >
            Click here
          </motion.button>
        </motion.div>

        {/* Animated Robot */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          whileHover={{ rotate: 5, scale: 1.05 }}
          className="mt-12 md:mt-0"
        >
          <Image
            src="/joker.webp"  // put image in /public/robot.png
            alt="VR Robot"
            width={500}
            height={500}
            className="drop-shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section
        id="services"
        className="px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        {[
          { title: "Experience the world through VR glasses", icon: "👓" },
          { title: "View all your surroundings with 360°", icon: "🌐" },
          { title: "Incredible gaming experience", icon: "🎮" },
          { title: "Making meetings and tours easier", icon: "💼" },
        ].map((feature, i) => (
          <motion.div
            key={i}
            className="bg-gray-900/70 p-6 rounded-xl text-center hover:bg-gray-800 transition"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <p>{feature.title}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
