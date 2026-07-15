// import React,{useState} from 'react'
// import { motion,AnimatePresence } from 'framer-motion';
// import { NavLink } from 'react-router-dom';
// import { HiOutlineMenu, HiX } from 'react-icons/hi';


// const navLinks = [
//     { label: 'Home', path: '/' },
//     { label: 'About Me', path: '/about' },
//     { label: 'Projects', path: '/projects' },
//     { label: 'Contact Me', path: '/contact' },
//   ];
  
// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   return (
//     <motion.nav
//       className="fixed top-0 left-0 w-full backdrop-blur-md bg-white/30 shadow-md z-50 px-6 py-4 flex justify-between items-center"
//       initial={{ y: -80 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.5 }}
//     >
//       {/* Logo */}
//       <motion.h1
//         className="text-2xl font-bold text-purple-600"
//         whileHover={{ scale: 1.1 }}
//       >
//         Welcome
//       </motion.h1>

//       {/* Desktop Links */}
//       <div className="space-x-6 hidden md:flex">
//         {navLinks.map((link, index) => (
//           <NavLink
//             key={index}
//             to={link.path}
//             className={({ isActive }) =>
//               `text-lg font-medium transition-all duration-300 pb-1 ${
//                 isActive
//                   ? 'border-b-2 border-purple-600 text-purple-700'
//                   : 'text-gray-700 hover:text-purple-600'
//               }`
//             }
//           >
//             {link.label}
//           </NavLink>
//         ))}
//       </div>

//       {/* Mobile Menu Icon */}
//       <div className="md:hidden">
//         <button onClick={() => setMenuOpen(!menuOpen)} className="text-purple-700 text-2xl">
//           {menuOpen ? <HiX /> : <HiOutlineMenu />}
//         </button>
//       </div>

//       {/* Mobile Menu Dropdown */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//             className="absolute top-full left-0 w-full bg-white shadow-md px-6 py-4 flex flex-col gap-4 md:hidden z-40"
//           >
//             {navLinks.map((link, index) => (
//               <NavLink
//                 key={index}
//                 to={link.path}
//                 onClick={() => setMenuOpen(false)}
//                 className={({ isActive }) =>
//                   `text-lg font-medium transition-all duration-300 ${
//                     isActive
//                       ? 'text-purple-700'
//                       : 'text-gray-700 hover:text-purple-600'
//                   }`
//                 }
//               >
//                 {link.label}
//               </NavLink>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.nav>

//   )
// }

// export default Navbar

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { HiOutlineMenu, HiX } from "react-icons/hi";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(window.scrollY > 20);

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <motion.header

      initial={{ y: -80, opacity: 0 }}

      animate={{ y: 0, opacity: 1 }}

      transition={{ duration: .6 }}

      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#050816]/85 backdrop-blur-2xl border-b border-white/10"
          : "bg-transparent"
      }`}

    >

      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* Logo */}

        <motion.div

          whileHover={{ scale: 1.05 }}

          className="cursor-pointer"

        >

          <h1 className="text-3xl font-black tracking-tight">

            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-400 bg-clip-text text-transparent">

              HS.

            </span>

          </h1>

        </motion.div>

        {/* Desktop Navigation */}

        <div className="hidden md:flex">

          <div className="flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-2 backdrop-blur-xl">

            {navLinks.map((link) => (

              <NavLink

                key={link.path}

                to={link.path}

                className={({ isActive }) =>

                  `relative rounded-full px-5 py-2 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  }`

                }

              >

                {({ isActive }) => (

                  <>

                    {isActive && (

                      <motion.span

                        layoutId="navbar-pill"

                        transition={{
                          type: "spring",
                          bounce: 0.25,
                          duration: 0.6,
                        }}

                        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500"

                      />

                    )}

                    <span className="relative z-10">

                      {link.label}

                    </span>

                  </>

                )}

              </NavLink>

            ))}

          </div>

        </div>

        {/* Right Section */}

        <div className="hidden md:flex items-center gap-4">
                  {/* Open To Work Badge */}

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 backdrop-blur-xl"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            </span>

            <span className="text-sm font-medium text-emerald-300">
              Open to Work
            </span>
          </motion.div>

          {/* Resume Button */}

          <motion.a
            href="/resume.pdf"
            target="_blank"
            whileHover={{
              scale: 1.05,
              y: -2,
            }}
            whileTap={{
              scale: .96,
            }}
            className="rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20"
          >
            Resume
          </motion.a>

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 bg-white/5 p-2 text-white backdrop-blur-xl md:hidden"
        >
          {menuOpen ? (
            <HiX size={24} />
          ) : (
            <HiOutlineMenu size={24} />
          )}
        </button>
      </div>

      // {/* Mobile Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div

            initial={{
              opacity: 0,
              y: -20,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: -20,
            }}

            transition={{
              duration: .25,
            }}

            className="mx-5 mb-5 rounded-3xl border border-white/10 bg-[#0B1220]/95 p-6 shadow-2xl backdrop-blur-2xl md:hidden"

          >

            <div className="flex flex-col gap-3">

              {navLinks.map((link) => (

                <NavLink

                  key={link.path}

                  to={link.path}

                  onClick={() => setMenuOpen(false)}

                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`
                  }

                >

                  {link.label}

                </NavLink>

              ))}

              {/* Resume */}

              <motion.a

                href="/Himanshu_Singh_Resume.pdf"

                target="_blank"

                whileTap={{ scale: .96 }}

                className="mt-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-3 text-center font-semibold text-white"

              >

                📄 Download Resume

              </motion.a>

              {/* Open To Work */}

              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 py-3">

                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                </span>

                <span className="font-medium text-emerald-300">
                  Available for Hiring
                </span>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.header>

  );

}

export default Navbar;
