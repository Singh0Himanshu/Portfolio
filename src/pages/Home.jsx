import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-router-dom";

import {
  FaGithub,
  FaReact,
  FaNodeJs,
  FaDocker,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiPostgresql,
  SiMongodb,
  SiRabbitmq,
} from "react-icons/si";

import profile from "../assets/Himanshu.jpg"; // <-- Your generated image

function Home() {

  const floatingSymbols = [
    "</>",
    "{ }",
    "( )",
    "[ ]",
    "<>",
    "/>",
    "<#>",
    "=>",
    "===",
    "!==",
    "&&",
    "||",
    "::",
    "λ",
    "⚡",
    "⚙",
    "⌘",
    "◈",
    "⬢",
    "◉",
  ];

  const MotionLink = motion(Link);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] text-white flex items-center">

      {/* Background Video */}

      {/* Premium Animated Background */}

<div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#050816] to-[#081421]" />

{/* Gradient Overlay */}

<div
  className="absolute inset-0"
  style={{
    background:
      "radial-gradient(circle at 20% 20%, rgba(34,211,238,.15), transparent 35%), radial-gradient(circle at 80% 80%, rgba(16,185,129,.12), transparent 35%), radial-gradient(circle at center, rgba(255,255,255,.02), transparent 70%)",
  }}
/>

{/* Cyan Blob */}

<motion.div
  animate={{
    x: [0, 40, 0],
    y: [0, -30, 0],
  }}
  transition={{
    duration: 18,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute left-0 top-10 h-[420px] w-[420px] rounded-full bg-cyan-400/15 blur-[170px]"
/>

{/* Emerald Blob */}

<motion.div
  animate={{
    x: [0, -40, 0],
    y: [0, 30, 0],
  }}
  transition={{
    duration: 22,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-emerald-400/15 blur-[170px]"
/>

{/* Center Glow */}

<div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[140px]" />

{/* Floating Developer Symbols */}

{floatingSymbols.map((symbol, index) => (
  <motion.div
    key={index}
    initial={{
      opacity: 0.05,
      y: 0,
    }}
    animate={{
      y: [-12, 12, -12],
      opacity: [0.05, 0.12, 0.05],
      rotate: [-2, 2, -2],
    }}
    transition={{
      duration: 8 + index,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className={`absolute select-none pointer-events-none font-mono font-bold ${
      index % 3 === 0
        ? "text-cyan-200"
        : index % 3 === 1
        ? "text-emerald-200"
        : "text-white/40"
    }`}
    style={{
      left: `${5 + (index % 4) * 25}%`,
      top: `${8 + Math.floor(index / 4) * 22}%`,
      fontSize: `${22 + (index % 3) * 10}px`,
      filter: "drop-shadow(0 0 8px rgba(255,255,255,.25))",
    }}
  >
    {symbol}
  </motion.div>
))}

      {/* Content */}

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 px-8 py-24 lg:grid-cols-2">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          {/* Badge */}

          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-xl"
          >
            🚀 Available for Full Stack Developer Roles
          </motion.div>

          {/* Heading */}

          <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">

            Building

            <br />

            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-400 bg-clip-text text-transparent">

              Backend Systems

            </span>

            <br />

            & Modern Web Apps

          </h1>

          {/* Type Animation */}

          <div className="mt-6 text-xl font-medium text-slate-300">

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                1800,
                "MERN Stack Engineer",
                1800,
                "Backend API Developer",
                1800,
                "PostgreSQL & Docker Enthusiast",
                1800,
              ]}
              speed={45}
              repeat={Infinity}
            />

          </div>

          {/* Description */}

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">

            Software Developer with experience building scalable MERN
            applications, secure REST APIs, PostgreSQL databases,
            Dockerized backend systems, and clean layered architecture.
            Passionate about writing maintainable, production-ready code
            that delivers performance and reliability.

          </p>
                    {/* Buttons */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .4 }}
            className="mt-10 flex flex-wrap gap-4"
          >

            {/* View Projects */}

            <MotionLink
              to="/projects"
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{ scale: .96 }}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-7 py-3 font-semibold shadow-lg shadow-cyan-500/30 transition"
            >
              🚀 View Projects
            </MotionLink>

            {/* Resume */}

            <motion.a
              href="/resume.pdf"
              target="_blank"
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{ scale: .96 }}
              className="rounded-xl border border-white/10 bg-white/5 px-7 py-3 font-medium backdrop-blur-xl hover:bg-white/10"
            >
              📄 Resume
            </motion.a>

            {/* Contact */}

            <MotionLink
              to="/contact"
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{ scale: .96 }}
              className="rounded-xl border border-white/10 bg-white/5 px-7 py-3 font-medium backdrop-blur-xl hover:bg-white/10"
            >
              📩 Contact
            </MotionLink>

          </motion.div>

          {/* Tech Stack */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .6 }}
            className="mt-12 flex flex-wrap gap-5"
          >

            {[
              {
                icon: <FaReact />,
                color: "text-cyan-400",
                name: "React",
              },
              {
                icon: <SiJavascript />,
                color: "text-yellow-400",
                name: "JavaScript",
              },
              {
                icon: <SiTypescript />,
                color: "text-blue-400",
                name: "TypeScript",
              },
              {
                icon: <FaNodeJs />,
                color: "text-green-500",
                name: "Node.js",
              },
              {
                icon: <SiMongodb />,
                color: "text-green-400",
                name: "MongoDB",
              },
              {
                icon: <SiPostgresql />,
                color: "text-sky-400",
                name: "PostgreSQL",
              },
              {
                icon: <FaDocker />,
                color: "text-cyan-400",
                name: "Docker",
              },
              {
                icon: <SiRabbitmq />,
                color: "text-orange-400",
                name: "RabbitMQ",
              },
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                whileHover={{
                  scale: 1.08,
                  y: -6,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl"
              >
                <div className={`text-2xl ${tech.color}`}>
                  {tech.icon}
                </div>

                <span className="text-sm text-slate-300 group-hover:text-white">
                  {tech.name}
                </span>
              </motion.div>
            ))}

          </motion.div>

        </motion.div>

        {/* RIGHT SECTION */}

        <motion.div
          initial={{
            opacity: 0,
            x: 70,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: .8,
            delay: .3,
          }}
          className="relative flex justify-center lg:justify-end lg:-translate-y-60"
        >

          {/* Glow */}

          <div className="absolute h-[430px] w-[430px] rounded-full bg-cyan-500/10 blur-[120px]"></div>

          {/* Floating Animation */}

          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >

            {/* Image Card */}

            <div
              className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-4 backdrop-blur-2xl shadow-2xl"
            >

              {/* <img
                src={profile}
                alt="Himanshu Singh"
                loading="lazy"
                className="w-[420px] max-w-full rounded-2xl object-cover"
              /> */}
              <img
                src={profile}
                alt="Himanshu Singh"
                loading="lazy"
                className="w-[360px] lg:w-[390px] max-w-full rounded-2xl object-cover"
              />

            </div>

            {/* Floating Badge */}

            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute -top-5 -left-5 rounded-xl border border-cyan-400/30 bg-[#0b1220]/80 px-4 py-2 backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-widest text-cyan-300">
                Backend Focus
              </p>

              <h3 className="font-semibold">
                REST APIs
              </h3>
            </motion.div>

            {/* Floating Badge */}

            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute -bottom-5 -right-5 rounded-xl border border-emerald-400/30 bg-[#0b1220]/80 px-5 py-3 backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-widest text-emerald-300">
                Experience
              </p>

              <h3 className="font-semibold">
                MERN Stack
              </h3>
            </motion.div>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default Home;