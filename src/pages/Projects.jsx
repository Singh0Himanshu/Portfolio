// import FeaturedProject from "../components/projects/FeaturedProject";
// import ProfessionalProject from "../components/projects/ProfessionalProject";
// import ProjectGrid from "../components/projects/ProjectGrid";

// function Projects() {
//   return (
//     <section className="min-h-screen bg-[#0a0a0f] text-white py-24">
//       <div className="max-w-7xl mx-auto px-6 md:px-10">
//         <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
//           Selected{" "}
//           <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
//             Projects
//           </span>
//         </h2>

//         <FeaturedProject />

//         <ProfessionalProject />

//         <ProjectGrid />
//       </div>
//     </section>
//   );
// }

// export default Projects;



import { motion } from "framer-motion";

import FeaturedProject from "../components/projects/FeaturedProject";
import ProfessionalProject from "../components/projects/ProfessionalProject";
import ProjectGrid from "../components/projects/ProjectGrid";

function Projects() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B1120] text-white">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
            Portfolio
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Selected{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-lg leading-8">
            Enterprise applications and full-stack products built during my
            internship and personal learning journey.
          </p>
        </motion.div>

        <FeaturedProject />

        <ProfessionalProject />

        {/* <ProjectGrid /> */}

      </div>
    </section>
  );
}

export default Projects;