// components/projects/FeaturedProject.jsx

import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { featuredProject } from "../../data/projects";
import ProjectCarousel from "./ProjectCarousel";

function FeaturedProject() {
  const project = featuredProject;

  return (
    <section className="mb-28">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">

        {/* Project Content */}
        <div className="grid lg:grid-cols-2 gap-10 p-8 lg:p-12">

          {/* Left Side */}
          <div className="flex items-center justify-center">
            <ProjectCarousel screenshots={project.screenshots} />
          </div>

          {/* Right Side */}
          <div>

            <span className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1 text-sm font-medium text-cyan-300">
              {project.subtitle}
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight">
              {project.title}
            </h2>

            <p className="mt-6 text-gray-400 leading-8">
              {project.description}
            </p>

            {/* Tech Stack */}

            <div className="mt-8 flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Features */}

            <div className="mt-8 grid grid-cols-2 gap-4">

              {project.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-2 text-gray-300"
                >
                  <span className="text-cyan-400">●</span>

                  <span className="text-sm">
                    {feature}
                  </span>

                </div>

              ))}

            </div>

            {/* Buttons */}

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-medium transition-all duration-300 hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaGithub />
                GitHub
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default FeaturedProject;