"use client";
import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiCplusplus,
  SiC,
  SiMongodb,
  SiGithub,
  SiFigma,
  SiPostman,
  SiWhatsapp,
  SiLinkedin,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import Link from "next/link";
import emailjs from "@emailjs/browser";

export default function BeautifulPortfolio() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fix hydration issue - Generate particles once
  const particles = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        targetY: Math.random() * 100,
        duration: Math.random() * 10 + 10,
      })),
    [],
  );

  const skills = [
    { icon: SiFigma, name: "Figma", color: "#F24E1E", level: 70 },
    { icon: SiReact, name: "React", color: "#61dafb", level: 80 },
    { icon: SiTailwindcss, name: "Tailwind CSS", color: "#36d2fd", level: 80 },
    { icon: SiHtml5, name: "HTML", color: "#E34F26", level: 85 },
    { icon: SiCss3, name: "CSS", color: "#1572B6", level: 70 },
    { icon: SiJavascript, name: "JavaScript", color: "#1572B6", level: 70 },
    { icon: SiNextdotjs, name: "Next.js", color: "#ffffff", level: 85 },
    { icon: SiNodedotjs, name: "Node.js", color: "#339933", level: 50 },
    { icon: FaJava, name: "Java", color: "#007396", level: 65 },
    { icon: SiCplusplus, name: "C++", color: "#00599C", level: 90 },
    { icon: SiC, name: "C", color: "#A8B9CC", level: 90 },
    { icon: SiMongodb, name: "Mongodb", color: "#31f15b", level: 70 },
    { icon: SiGithub, name: "GitHub", color: "#ffffff", level: 60 },
    { icon: SiPostman, name: "Postman", color: "#f97316", level: 60 },
  ];

  const videos = [
    {
      src: "/videos/sehatplus.mp4",
      title: "SehatPlus",
      github: "https://github.com/ashes0602/Sehatplus.git",
      des: "This project is to make an medi tech website that deal with the emergency situations and provide the doctor reservation and online medicine ordering. This project include React Tailwind,node.js and mongodb",
    },
    {
      src: "/videos/note-pad.mp4",
      title: "Notepad",
      github: "https://github.com/ashes0602/note-pad.git",
      des: "This project is to give an online plateform where user can make their owns note and with is own color scheme. This project include React Tailwind and Next.js",
    },
    {
      src: "/videos/ex-cars.mp4",
      title: "Ex-car",
      github: "https://github.com/ashes0602/Ex-car.git",
      des: "This project is to give an online plateform to buy the used cars. This project include React Tailwind and Next.js",
    },
    {
      src: "/videos/pet.mp4",
      title: "Personal Expense Tracker",
      github: "https://github.com/ashes0602/expense-tracker.git",
      des: "This project is to give an online plateform to user where he can calculate he monthly expense. This projectc include React Tailwind,Next.js and mongodb ",
    },
    {
      src: "/videos/qr-code.mp4",
      title: "QRcode Generator",
      github: "https://github.com/ashes0602/Qr-generator.git",
      des: "This project is to convert text or URL into the Qrcode. This project include React Tailwind and Next.js",
    },
    {
      src: "/videos/ashmart.mp4",
      title: "AshMart",
      github: "https://github.com/ashes0602/Ash-mart.git",
      des: "This project is to give an online plateform that sell and purchase daily use things. This project include React Tailwind and Next.js",
    },
  ];

  const experiences = [
    {
      sdate: "01-07-25",
      edate: "15-08-25",
      title: "Full-stack Developer",
      company: "NUST (National University of Sciences & Technology)",
      points: [
        "Developed responsive and scalable web applications using React.js, Tailwind CSS, and Node.js",
        "Built full-stack features with MongoDB (Mongoose) for efficient database management",
        "Converted Figma designs into pixel-perfect, interactive user interfaces",
        "Integrated REST APIs, implemented form validation, and optimized performance",
        "Collaborated with teams to deliver modern, user-friendly, and production-ready solutions",
      ],
    },
    {
      sdate: "01-08-25",
      edate: "30-10-25",
      title: "Full-stack Developer",
      company: "RapidsAi",
      points: [
        "Developed responsive and scalable web applications using React.js, Tailwind CSS, and Node.js",
        "Built full-stack features with MongoDB (Mongoose) for efficient database management",
        "Converted Figma designs into pixel-perfect, interactive user interfaces",
        "Integrated REST APIs, implemented form validation, and optimized performance",
        "Collaborated with teams to deliver modern, user-friendly, and production-ready solutions",
      ],
    },
  ];

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
    );
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("Sending...");

    const templateParams = {
      user_name: formData.name,
      user_email: formData.email,
      message: formData.message,
      reply_to: formData.email,
    };

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        templateParams,
      )
      .then((result) => {
        console.log("✅ Email sent successfully:", result);
        setStatusMessage(
          "✅ Message sent successfully! I'll get back to you soon.",
        );
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatusMessage(""), 5000);
      })
      .catch((error) => {
        console.error("❌ Email sending failed:", error);
        setStatusMessage(
          "❌ Failed to send message. Please try emailing me directly.",
        );
        setTimeout(() => setStatusMessage(""), 5000);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900">
      {/* Animated background particles - FIXED */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-green-400 rounded-full"
            initial={{
              x: `${particle.x}vw`,
              y: `${particle.y}vh`,
            }}
            animate={{
              y: `${particle.targetY}vh`,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-lg z-50 border-b border-green-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent"
          >
            ASH
          </motion.div>
          <div className="flex gap-6">
            {["About", "Skills", "Experience", "Contact"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-gray-300 hover:text-green-400 transition-colors duration-300"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                Hi, I'm
              </span>
              <br />
              <span className="text-white">Abdul Sami</span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Full Stack Developer
              <br />
              <span className="text-green-400">
                Building Amazing Web Experiences
              </span>
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4"
            >
              <a href="#projects">
                <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-105">
                  View Projects
                </button>
              </a>
              <a href="#contact">
                <button className="px-8 py-3 border-2 border-green-400 rounded-full text-green-400 font-semibold hover:bg-green-400 hover:text-white transition-all duration-300">
                  Contact Me
                </button>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="w-full h-96 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-3xl border border-green-500/30 overflow-hidden">
              <div className="relative z-10 p-8 h-full flex flex-col justify-center">
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex gap-2">
                    <span className="text-green-400">const</span>
                    <span className="text-emerald-400">developer</span>
                    <span className="text-gray-400">=</span>
                    <span className="text-yellow-400">{"{"}</span>
                  </div>
                  <div className="ml-6 space-y-2">
                    <div>
                      <span className="text-teal-400">name:</span>{" "}
                      <span className="text-orange-400">"Abdul Sami"</span>,
                    </div>
                    <div>
                      <span className="text-teal-400">role:</span>{" "}
                      <span className="text-orange-400">"Full Stack Dev"</span>,
                    </div>
                    <div>
                      <span className="text-teal-400">skills:</span>{" "}
                      <span className="text-yellow-400">[</span>
                      <span className="text-orange-400">
                        "React", "Next.js", "Node"
                      </span>
                      <span className="text-yellow-400">]</span>,
                    </div>
                    <div>
                      <span className="text-teal-400">passion:</span>{" "}
                      <span className="text-orange-400">
                        "Creating magic ✨"
                      </span>
                    </div>
                  </div>
                  <div className="text-yellow-400">{"}"}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent"
          >
            About Me
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-slate-800/50 to-green-900/30 p-8 rounded-3xl backdrop-blur-sm border border-green-500/30"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                Hi, I'm Abdul Sami Hameed — a passionate Frontend / Full Stack
                Developer with hands-on experience in building modern,
                responsive web applications using technologies like React.js,
                Tailwind CSS, Next.js, and MongoDB. At NUST, I contributed to
                real-world, production-level web applications, working closely
                with cross-functional teams to deliver efficient and
                user-focused solutions. Additionally, I participated in
                hackathons such as ReImagine, where I applied innovative
                thinking and advanced technical skills to solve challenging
                problems.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-3xl overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-75 group-hover:opacity-90 transition-opacity duration-300" />
              <img
                src="/id.jpeg"
                alt="Abdul Sami"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent"
          >
            Skills
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                onHoverStart={() => setHoveredSkill(skill.name)}
                onHoverEnd={() => setHoveredSkill(null)}
                className="relative bg-gradient-to-br from-slate-800/50 to-green-900/30 p-6 rounded-2xl backdrop-blur-sm border border-green-500/30 cursor-pointer group"
              >
                <div className="text-center">
                  <skill.icon
                    size={40}
                    color={skill.color}
                    className="mx-auto mb-3 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6"
                  />
                  <h3 className="text-white font-semibold mb-2">
                    {skill.name}
                  </h3>
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: skill.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <p className="text-gray-400 text-sm mt-2">{skill.level}%</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent"
          >
            Experience
          </motion.h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Mobile Layout */}
                <div className="md:hidden space-y-4">
                  <div className="flex gap-3 justify-center">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-full px-4 py-2 text-xs font-bold text-white shadow-lg shadow-green-500/50">
                      {exp.sdate}
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-full px-4 py-2 text-xs font-bold text-white shadow-lg shadow-green-500/50">
                      {exp.edate}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-800/50 to-green-900/30 p-6 rounded-3xl backdrop-blur-sm border border-green-500/30">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-green-400 font-semibold mb-4 text-sm">
                      {exp.company}
                    </p>
                    <ul className="space-y-2">
                      {exp.points.map((point, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-2 text-gray-300 text-sm"
                        >
                          <span className="text-green-400 mt-1 flex-shrink-0">
                            →
                          </span>
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:flex items-start gap-6">
                  <div className="flex-shrink-0 w-28 h-28 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-green-500/50 p-3 text-center">
                    {exp.sdate}
                  </div>
                  <div className="flex-shrink-0 w-28 h-28 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-green-500/50 p-3 text-center">
                    {exp.edate}
                  </div>
                  <div className="flex-1 bg-gradient-to-br from-slate-800/50 to-green-900/30 p-8 rounded-3xl backdrop-blur-sm border border-green-500/30 hover:border-green-500/60 transition-all duration-300 group">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-green-400 font-semibold mb-6">
                      {exp.company}
                    </p>
                    <ul className="space-y-3">
                      {exp.points.map((point, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <span className="text-green-400 mt-1">→</span>
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent"
          >
            Projects
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {videos.map((video, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-green-900/30 p-6 rounded-3xl backdrop-blur-sm border border-green-500/30 hover:border-green-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/20"
              >
                <h3 className="text-2xl font-bold text-green-400 mb-3">
                  {video.title}
                </h3>

                <p className="text-gray-300 mb-6 min-h-[60px]">{video.des}</p>

                <div className="mb-4">
                  {activeVideo === index ? (
                    <video
                      src={video.src}
                      controls
                      autoPlay
                      className="w-full rounded-xl"
                    />
                  ) : (
                    <button
                      onClick={() => setActiveVideo(index)}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-white py-2 px-4 rounded-xl transition-colors duration-200"
                    >
                      ▶ View Interface
                    </button>
                  )}
                </div>

                <div className="flex gap-3">
                  {activeVideo === index && (
                    <button
                      onClick={() => setActiveVideo(null)}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-xl transition-colors duration-200"
                    >
                      Close Video
                    </button>
                  )}

                  <Link href={video.github} className="flex-1" target="_blank">
                    <button className="w-full bg-white hover:bg-green-50 text-green-600 hover:text-green-700 py-2 px-4 rounded-xl transition-colors duration-200 font-medium">
                      {"</>"} View Code
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-800/50 to-green-900/30 p-10 rounded-3xl backdrop-blur-sm border border-green-500/30"
          >
            <form className="space-y-6" onSubmit={sendEmail}>
              <div>
                <label className="block text-gray-300 font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="ASH"
                  required
                  className="w-full px-6 py-4 bg-slate-900/50 border border-green-500/30 rounded-xl text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="ash@example.com"
                  required
                  className="w-full px-6 py-4 bg-slate-900/50 border border-green-500/30 rounded-xl text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows="5"
                  placeholder="What do you want to say?"
                  required
                  className="w-full px-6 py-4 bg-slate-900/50 border border-green-500/30 rounded-xl text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all duration-300 resize-none"
                />
              </div>

              {statusMessage && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-center font-semibold ${
                    statusMessage.includes("✅")
                      ? "text-green-400"
                      : statusMessage.includes("❌")
                        ? "text-red-400"
                        : "text-emerald-400"
                  }`}
                >
                  {statusMessage}
                </motion.p>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-bold text-lg hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? "Sending... ⏳" : "Send Message "}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-green-500/20">
        <div className="max-w-7xl mx-auto space-y-4">
          <Link
            href="https://wa.me/923338349718"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 font-semibold px-6 py-3 rounded-full  transition-all duration-300"
            >
              <SiWhatsapp size={24} className="text-green-500" />
              <span>+92 333 8349718</span>
            </motion.button>
          </Link>

          <Link
            href="hhttps://www.linkedin.com/in/abdul-sami-b6b851335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 font-semibold px-6 py-3 rounded-full  transition-all duration-300"
            >
              <SiLinkedin size={24} className="text-blue-500" />
              <span>Abdul Sami</span>
            </motion.button>
          </Link>
        </div>
      </footer>
    </div>
  );
}
