"use client";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Brain,
  Sparkles,
  Code2,
  Rocket,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "AI Powered Websites",
      icon: <Brain size={28} />,
      desc: "Smart websites with AI chatbot, automation & modern UX that converts visitors into clients.",
      tag: "Future Ready",
      color: "from-violet-500 to-indigo-500",
    },
    {
      title: "Next-Gen Apps",
      icon: <Smartphone size={28} />,
      desc: "High performance Android & iOS apps with smooth animations and native feel.",
      tag: "Premium",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Startup Launch",
      icon: <Rocket size={28} />,
      desc: "From idea → MVP → real product. I help you launch fast like OnJiffy & MinLinker.",
      tag: "Fast Build",
      color: "from-orange-500 to-rose-500",
    },
    {
      title: "Modern Web",
      icon: <Globe size={28} />,
      desc: "SEO friendly, blazing fast websites using Next.js, Tailwind & animations.",
      tag: "SEO Optimized",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Clean Code",
      icon: <Code2 size={28} />,
      desc: "Scalable architecture, reusable components & professional structure.",
      tag: "Quality",
      color: "from-pink-500 to-purple-500",
    },
    {
      title: "Magic UI",
      icon: <Sparkles size={28} />,
      desc: "Wow animations, glass effects and brand level interface design.",
      tag: "Creative",
      color: "from-yellow-400 to-amber-500",
    },
  ];

  return (
    <section className="relative max-w-6xl mx-auto px-5 mt-28">

      {/* ===== Heading ===== */}
      <div className="text-center">
        <p className="text-indigo-600 font-semibold text-sm tracking-widest">
          SERVICES I OFFER
        </p>

        <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
          Not Just Code —  
          <span className="text-indigo-600"> Digital Experience</span>
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          I build products that look premium, work fast  
          and make your brand stand out.
        </p>
      </div>

      {/* ===== Cards ===== */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

        {services.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6 }}
            className="
              relative p-px rounded-2xl
              bg-linear-to-r
              hover:shadow-2xl transition-all
            "
            style={{
              backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
            }}
          >
            <div
              className="
              bg-white/70 backdrop-blur-xl
                rounded-2xl p-6 h-full
                border border-white/40
              "
            >
              {/* Tag */}
              <span
                className={`
                text-xs px-3 py-1 rounded-full
                bg-linear-to-r ${s.color}
                text-white font-medium
              `}
              >
                {s.tag}
              </span>

              {/* Icon */}
              <div className="mt-4 text-indigo-600">
                {s.icon}
              </div>

              <h3 className="text-xl font-bold mt-3">
                {s.title}
              </h3>

              <p className="text-gray-600 text-sm mt-2">
                {s.desc}
              </p>

              <div className="mt-4 text-sm font-semibold text-indigo-600">
                Explore →
              </div>
            </div>
          </motion.div>
        ))}

      </div>

      {/* Bottom Line */}
      <div className="text-center mt-12">
        <p className="text-gray-500">
          Have an idea?  
          <span className="text-indigo-600 font-semibold">
            {" "}Let’s build something crazy together.
          </span>
        </p>
      </div>

    </section>
  );
}
