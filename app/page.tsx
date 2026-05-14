"use client";

import { motion } from "framer-motion";

export default function Portfolio() {
  const projects = [
    {
      title: "RAG-Based AI Assistant (Chat + Voice)",
      description:
        "Built a production-grade AI assistant supporting real-time text and voice conversations using FastAPI, WebSockets, Speechmatics, and AssemblyAI STT/TTS pipelines.",
      tech: ["FastAPI", "WebSockets", "Speechmatics", "AssemblyAI", "RAG", "Docker"],
    },
    {
      title: "AI Voice Calling Agent (Cloud Telephony)",
      description:
        "Developed a LiveKit-powered AI voice calling system with JIO SIP telephony integration supporting inbound and outbound IT helpdesk support.",
      tech: ["LiveKit", "Sarvam AI", "Redis", "Qdrant", "Docker", "PostgreSQL"],
    },
    {
      title: "ML & IoT Projects",
      description:
        "Worked on Water Quality Prediction, Climate Change Prediction using Machine Learning and Smart Home Automation using Arduino UNO and Bluetooth.",
      tech: ["Python", "Machine Learning", "Arduino", "IoT"],
    },
  ];

  const skills = {
    "AI & Voice Systems": [
      "Conversational AI",
      "RAG",
      "Speech-to-Text (STT)",
      "Text-to-Speech (TTS)",
      "LiveKit",
      "Voice AI",
    ],
    Backend: [
      "Python",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Microservices",
    ],
    Infrastructure: [
      "Docker",
      "Redis",
      "Qdrant",
      "PostgreSQL",
      "Azure UAT Server",
      "Domain Binding",
    ],
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen bg-black text-white overflow-hidden relative"
    >
      {/* Floating Background */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center py-16 px-6 md:px-0 relative z-10">
        <div>
          <p className="text-green-400 text-sm uppercase tracking-widest mb-3">
            AI Engineer Portfolio
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Pritam <span className="text-green-400">Mallick</span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            AI Engineer specializing in real-time Voice AI systems,
            Conversational AI, FastAPI backend development, RAG pipelines,
            and scalable self-hosted infrastructure.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/Prit07Mallick"
              target="_blank"
              className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-2xl shadow-lg transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pritam-mallick-7b4060280"
              target="_blank"
              className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-black px-6 py-3 rounded-2xl transition"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-green-400">
            Quick Overview
          </h2>

          <div className="space-y-4 text-gray-300">
            <div>
              <span className="text-white font-semibold">Current Role:</span>{" "}
              Python Developer @ Sampurna Financial Service Pvt. Ltd.
            </div>

            <div>
              <span className="text-white font-semibold">Specialization:</span>{" "}
              Voice AI, RAG Systems, Backend Engineering
            </div>

            <div>
              <span className="text-white font-semibold">Core Stack:</span>{" "}
              FastAPI, LiveKit, Redis, Qdrant, Docker
            </div>

            <div>
              <span className="text-white font-semibold">Production Experience:</span>{" "}
              Azure Hosting, JIO SIP Integration, Self-Hosted Infrastructure
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto py-16 px-6 md:px-0 relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl hover:border-green-500 transition"
            >
              <h3 className="text-xl font-semibold mb-5 text-green-400">
                {category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="bg-zinc-800 px-4 py-2 rounded-xl text-sm text-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto py-16 px-6 md:px-0 relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <motion.div
              whileHover={{ scale: 1.03 }}
              key={project.title}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl hover:border-green-500 transition"
            >
              <h3 className="text-2xl font-semibold mb-4 text-green-400">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-green-500/10 border border-green-500/20 text-green-300 px-3 py-2 rounded-xl text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="max-w-6xl mx-auto py-20 px-6 md:px-0 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-14 text-center"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="bg-zinc-900/90 backdrop-blur-xl rounded-3xl border border-zinc-800 hover:border-green-500 transition-all duration-300 p-8 shadow-2xl"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-5">
              <div>
                <h3 className="text-2xl font-bold text-green-400">
                  Python Developer
                </h3>

                <p className="text-gray-300 text-lg">
                  Sampurna Financial Service Pvt. Ltd.
                </p>
              </div>

              <div className="text-sm text-gray-400 bg-zinc-800 px-4 py-2 rounded-xl w-fit">
                Jan 2026 – Present
              </div>
            </div>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  Developed enterprise RAG-based AI Assistant using FastAPI,
                  WebSockets, and real-time response streaming architecture.
                </li>

                <li>
                  Integrated Speechmatics, AssemblyAI, and Sarvam AI STT/TTS pipelines.
                </li>

                <li>
                  Implemented LiveKit-powered AI Voice Calling Agent with JIO SIP integration.
                </li>

                <li>
                  Hosted applications on Azure UAT servers with domain binding.
                </li>

                <li>
                  Built Redis session caching and Qdrant vector search workflows.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto py-20 text-center px-6 md:px-0 relative z-10">
        <h2 className="text-4xl font-bold mb-6">
          Let's Connect
        </h2>

        <p className="text-gray-300 text-lg mb-10">
          Open to AI Engineer, Backend Developer, Voice AI, and Conversational AI opportunities.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:pritammallick788@gmail.com"
            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-2xl transition"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/pritam-mallick-7b4060280"
            target="_blank"
            className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-black px-6 py-3 rounded-2xl transition"
          >
            View LinkedIn
          </a>
        </div>
      </section>
    </motion.div>
  );
}