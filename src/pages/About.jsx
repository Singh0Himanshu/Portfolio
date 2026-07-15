import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaGraduationCap,
  FaArrowRight,
} from "react-icons/fa";

function About() {

  const MotionLink = motion(Link);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#050816] to-[#081421]" />

      {/* Glow */}

      <div className="absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[170px]" />

      <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-emerald-500/10 blur-[170px]" />

      {/* Content */}

      <div className="relative z-10 mx-auto max-w-6xl px-8 pt-36 pb-24">

        {/* Heading */}

        <motion.div

          initial={{ opacity: 0, y: -30 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          className="text-center"

        >

          <p className="text-cyan-300 font-medium uppercase tracking-[6px]">

            Get To Know Me

          </p>

          <h2 className="mt-4 text-5xl font-black">

            Who

            <span className="bg-gradient-to-r from-cyan-300 to-emerald-400 bg-clip-text text-transparent">

              {" "}I Am

            </span>

          </h2>

          <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />

        </motion.div>

        {/* Intro */}

        <motion.div

          initial={{ opacity: 0 }}

          whileInView={{ opacity: 1 }}

          transition={{ delay: .2 }}

          viewport={{ once: true }}

          className="mx-auto mt-14 max-w-4xl text-center"

        >

          <p className="text-lg leading-9 text-slate-300">

            I'm a software developer passionate about building scalable backend
            systems and modern web applications. During my internship at
            <span className="font-semibold text-cyan-300">
              {" "}Excellent Software Pvt. Ltd.
            </span>
            , I worked on enterprise applications using Node.js, Express.js,
            PostgreSQL, Docker and RabbitMQ while following clean layered
            architecture and industry best practices.

            <br />
            <br />

            I enjoy designing secure REST APIs, solving real-world backend
            challenges, and building software that is reliable,
            maintainable and production-ready.

          </p>

        </motion.div>

        {/* Experience + Education */}

        <div className="mt-20 grid gap-8 lg:grid-cols-2">
                    {/* Experience */}

          <motion.div

            initial={{ x: -40, opacity: 0 }}

            whileInView={{ x: 0, opacity: 1 }}

            viewport={{ once: true }}

            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"

          >

            <div className="flex items-center gap-3">

              <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-300">

                <FaBriefcase size={22} />

              </div>

              <div>

                <p className="text-sm uppercase tracking-[4px] text-cyan-300">

                  Experience

                </p>

                <h3 className="text-2xl font-bold">

                  Software Developer Intern

                </h3>

              </div>

            </div>

            <div className="mt-8">

              <h4 className="text-lg font-semibold">

                Excellent Software Pvt. Ltd.

              </h4>

              <p className="mt-1 text-sm text-slate-400">

                November 2025 — May 2026

              </p>

            </div>

            <div className="mt-8 space-y-5">

              {[
                "Built secure REST APIs using Node.js, Express.js and PostgreSQL.",

                "Implemented layered architecture using Controller, Service and Repository patterns.",

                "Integrated JWT Authentication, RBAC and centralized error handling.",

                "Worked with Docker, RabbitMQ and scalable backend modules.",

                "Collaborated with senior developers on enterprise-grade applications.",
              ].map((item, index) => (

                <div key={index} className="flex gap-3">

                  <FaArrowRight className="mt-1 text-cyan-300" />

                  <p className="text-slate-300">

                    {item}

                  </p>

                </div>

              ))}

            </div>

          </motion.div>


                    {/* Education */}

          <motion.div

            initial={{ x: 40, opacity: 0 }}

            whileInView={{ x: 0, opacity: 1 }}

            viewport={{ once: true }}

            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"

          >

            <div className="flex items-center gap-3">

              <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-300">

                <FaGraduationCap size={22} />

              </div>

              <div>

                <p className="text-sm uppercase tracking-[4px] text-emerald-300">

                  Education

                </p>

                <h3 className="text-2xl font-bold">

                  B.Tech Information Technology

                </h3>

              </div>

            </div>

            <div className="mt-10 space-y-6">

              <div>

                <h4 className="font-semibold">

                  Raj Kumar Goel Institute of Technology

                </h4>

                <p className="mt-1 text-slate-400">

                  Ghaziabad

                </p>

                <p className="text-sm text-slate-500">

                  2021 – 2025

                </p>

              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                <p className="text-sm uppercase tracking-[4px] text-cyan-300">

                  CGPA

                </p>

                <h2 className="mt-2 text-4xl font-black">

                  7.4

                </h2>

              </div>

            </div>

          </motion.div>

        </div>

                {/* ===================== TECH STACK ===================== */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <div className="text-center">

            <p className="text-cyan-300 uppercase tracking-[5px] font-medium">
              Technologies
            </p>

            <h2 className="mt-3 text-4xl font-black">
              Tech <span className="text-transparent bg-gradient-to-r from-cyan-300 to-emerald-400 bg-clip-text">Stack</span>
            </h2>

          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "Frontend",
                items: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
              },
              {
                title: "Backend",
                items: ["Node.js", "Express.js", "REST APIs", "JWT", "RBAC"],
              },
              {
                title: "Database",
                items: ["PostgreSQL", "MongoDB", "SQL"],
              },
              {
                title: "Tools",
                items: ["Docker", "RabbitMQ", "Git", "GitHub", "Postman"],
              },
            ].map((section, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >

                <h3 className="mb-6 text-xl font-bold text-cyan-300">

                  {section.title}

                </h3>

                <div className="flex flex-wrap gap-3">

                  {section.items.map((item) => (

                    <span
                      key={item}
                      className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-slate-200"
                    >
                      {item}
                    </span>

                  ))}

                </div>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* ===================== CORE STRENGTHS ===================== */}

        <motion.div

          initial={{ opacity: 0 }}

          whileInView={{ opacity: 1 }}

          viewport={{ once: true }}

          className="mt-24"

        >

          <div className="text-center">

            <p className="uppercase tracking-[5px] text-emerald-300">

              What I Bring

            </p>

            <h2 className="mt-3 text-4xl font-black">

              Core Strengths

            </h2>

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {[
              "REST API Development",
              "Layered Architecture",
              "JWT Authentication",
              "RBAC",
              "Docker",
              "RabbitMQ",
              "PostgreSQL",
              "Problem Solving",
            ].map((item) => (

              <motion.div

                key={item}

                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}

                className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl"

              >

                <div className="mb-4 text-3xl">

                  ✅

                </div>

                <p className="font-medium text-slate-200">

                  {item}

                </p>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* ===================== CERTIFICATIONS ===================== */}

        <motion.div

          initial={{ opacity: 0, y: 40 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          className="mt-24"

        >

          <div className="text-center">

            <p className="uppercase tracking-[5px] text-cyan-300">

              Learning Never Stops

            </p>

            <h2 className="mt-3 text-4xl font-black">

              Certifications

            </h2>

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {[
              "JavaScript - HackerRank",
              "SQL - HackerRank",
              "Java Programming - Coursera",
              "React.js - Udemy",
              "Problem Solving",
              "Frontend Coding Contest",
            ].map((item) => (

              <motion.div

                whileHover={{
                  y: -6,
                }}

                key={item}

                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"

              >

                <p className="text-slate-200">

                  🏆 {item}

                </p>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* ===================== CTA ===================== */}

        <motion.div

          initial={{ opacity: 0 }}

          whileInView={{ opacity: 1 }}

          viewport={{ once: true }}

          className="mt-28"

        >

          <div className="rounded-[40px] border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 px-10 py-16 text-center backdrop-blur-xl">

            <h2 className="text-4xl font-black">

              Let's Build Something Amazing Together

            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">

              I'm currently looking for Software Developer opportunities where I can contribute to building scalable backend systems, modern web applications, and solve real-world engineering challenges.

            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <motion.a

                whileHover={{
                  scale: 1.05,
                }}

                whileTap={{
                  scale: .96,
                }}

                href="/resume.pdf"

                target="_blank"

                className="rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 px-8 py-4 font-semibold shadow-xl shadow-cyan-500/20"

              >

                📄 Download Resume

              </motion.a>

              <MotionLink
                to="/contact"
                whileHover={{ scale: 1.05 }}
                className="rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold backdrop-blur-xl"
              >
                Contact Me
              </MotionLink>

            </div>

          </div>

        </motion.div>

      </div>

    </section>

  );
}

export default About;