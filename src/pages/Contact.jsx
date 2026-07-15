import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

const contactItems = [
  {
    icon: <FaEnvelope />,
    title: "Email",
    value: "shimanshu.3689@gmail.com",
    link: "mailto:shimanshu.3689@gmail.com",
  },
  {
    icon: <FaLinkedin />,
    title: "LinkedIn",
    value: "www.linkedin.com/in/himanshu-singh-h",
    link: "https://www.linkedin.com/in/himanshu-singh-h",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
    value: "github.com/Singh0Himanshu",
    link: "https://github.com/Singh0Himanshu",
  },
  {
    icon: <FaDownload />,
    title: "Resume",
    value: "Download Resume",
    link: "/resume.pdf",
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B1120] py-28 text-white"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.35em] text-cyan-400 text-sm mb-4">
            CONTACT
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Let's{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            I'm currently looking for full-time Software Developer
            opportunities. If you have an opportunity or just want to connect,
            I'd love to hear from you.
          </p>
        </motion.div>

        {/* Main Card */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-2">

            {/* Left */}

            <div>
              <h3 className="text-3xl font-bold mb-5">
                Ready to build something great?
              </h3>

              <p className="text-gray-400 leading-8 mb-8">
                I enjoy building scalable backend systems, REST APIs,
                enterprise applications and modern full-stack products.
                Whether you have an opportunity, collaboration or simply want
                to connect, feel free to reach out.
              </p>

              <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-4 w-fit">
                <FaMapMarkerAlt className="text-cyan-400" />

                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p>Noida, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>

            {/* Right */}

            <div className="space-y-5">
              {contactItems.map((item) => (
                <a
                  key={item.title}
                  href={item.link}
                  target={
                    item.link.startsWith("http") ? "_blank" : undefined
                  }
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/10"
                >
                  <div className="flex items-center gap-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 text-xl">
                      {item.icon}
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        {item.title}
                      </p>

                      <p className="font-medium">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1 text-cyan-400" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500">
            Thank you for visiting my portfolio.
          </p>

          <p className="mt-2 text-gray-600 text-sm">
            © {new Date().getFullYear()} Himanshu Singh. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;