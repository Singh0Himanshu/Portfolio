import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#0B1120]">

      {/* Background Glow */}
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative flex flex-col items-center">

        {/* Logo Card */}

        <motion.div
          animate={{
            scale: [1, 1.04, 1],
            y: [0, -4, 0],
            boxShadow: [
              "0 0 0px rgba(34,211,238,0.15)",
              "0 0 40px rgba(34,211,238,0.35)",
              "0 0 0px rgba(34,211,238,0.15)",
            ],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            flex
            h-32
            w-32
            items-center
            justify-center
            rounded-3xl
            border
            border-cyan-400/20
            bg-white/5
            backdrop-blur-xl
          "
        >
          <h1 className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-5xl font-bold text-transparent">
            HS
          </h1>
        </motion.div>

        {/* Name */}

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-3xl font-bold tracking-wide"
        >
          Himanshu Singh
        </motion.h2>

        {/* Subtitle */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-2 text-cyan-300 tracking-[0.25em] uppercase text-sm"
        >
          Software Developer
        </motion.p>

        {/* Divider */}

        <div className="mt-8 h-px w-40 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

        {/* Loading */}

        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="mt-8 flex items-center text-gray-400 tracking-[0.25em] uppercase text-sm"
        >
          Loading Portfolio

          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
            className="ml-1"
          >
            .
          </motion.span>

          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: 0.2,
            }}
          >
            .
          </motion.span>

          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: 0.4,
            }}
          >
            .
          </motion.span>
        </motion.div>

      </div>
    </div>
  );
}

export default Loader;