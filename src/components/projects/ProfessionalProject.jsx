import { FaLock } from "react-icons/fa";
import { professionalProjects } from "../../data/projects";

function ProfessionalProject() {
  const project = professionalProjects[0];

  return (
    <section className="mb-28">
      {/* Section Heading */}
      <div className="mb-10">
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-3">
          PROFESSIONAL EXPERIENCE
        </p>

        <h2 className="text-3xl md:text-4xl font-bold">
          Built During My Internship
        </h2>

        <p className="mt-3 text-gray-400 max-w-2xl leading-7">
          A production CRM application developed as part of my internship,
          where I contributed to backend development, feature implementation,
          performance improvements, and bug fixes.
        </p>
      </div>

      {/* Card */}
      <div className="grid lg:grid-cols-2 gap-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 lg:p-10">

        {/* Left Side */}
        <div className="flex items-center justify-center">
          <div className="aspect-video w-full rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 flex flex-col items-center justify-center">

            <h3 className="text-3xl font-bold">
              {project.title}
            </h3>

            <p className="mt-2 text-cyan-400 font-medium">
              CRM Dashboard
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Screenshot will be added soon
            </p>

          </div>
        </div>

        {/* Right Side */}
        <div>

          <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1 text-sm font-medium text-cyan-300">
            {project.subtitle}
          </span>

          <h3 className="mt-5 text-4xl font-bold">
            {project.title}
          </h3>

          <p className="mt-2 text-cyan-400 font-medium">
            {project.company}
          </p>

          <p className="mt-6 text-gray-400 leading-8">
            {project.description}
          </p>

          {/* Technologies */}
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

          {/* Private Project Badge */}
          {project.isPrivate && (
            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/10 px-5 py-3 text-yellow-300">

              <FaLock />

              <span>
                Source code is proprietary and owned by the company.
              </span>

            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default ProfessionalProject;