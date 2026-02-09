"use client";
import { Brain, Code, Smartphone, Globe, Sparkles } from "lucide-react";

export default function Skills() {
  const skills = [
    {
      title: "AI & Tools",
      icon: <Brain size={24} />,
      color: "from-violet-500 to-indigo-500",
      items: ["Prompt Engineering", "AI Automation", "Chatbots", "AI Apps"],
    },
    {
      title: "Web Dev",
      icon: <Globe size={24} />,
      color: "from-blue-500 to-cyan-500",
      items: ["Next.js", "React", "Tailwind", "TypeScript"],
    },
    {
      title: "App Dev",
      icon: <Smartphone size={24} />,
      color: "from-green-500 to-emerald-500",
      items: ["React Native", "Expo", "UI Design"],
    },
    {
      title: "Programming",
      icon: <Code size={24} />,
      color: "from-pink-500 to-rose-500",
      items: ["JavaScript", "Logic", "API", "Git"],
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-5 mt-20">
      
      {/* HEADING */}
      <div className="text-center">
        <p className="text-indigo-600 font-semibold flex items-center justify-center gap-2">
          <Sparkles size={16} />
          My Power
        </p>

        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          Skills & AI Abilities
        </h2>

        <p className="text-gray-600 mt-2">
          Development + Artificial Intelligence = Magic
        </p>
      </div>

      {/* GRID */}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((s) => (
          <div
            key={s.title}
            className="
            relative p-0.5 rounded-2xl
            bg-linear-to-r
            hover:scale-[1.02]
            transition
          "
            style={{
              backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
            }}
          >
            <div className="bg-white rounded-2xl p-5 h-full">
              
              {/* TOP */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`p-2 rounded-xl text-white bg-linear-to-r ${s.color}`}
                >
                  {s.icon}
                </div>

                <h3 className="font-semibold text-lg">
                  {s.title}
                </h3>
              </div>

              {/* TAGS */}
              <div className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span
                    key={i}
                    className="
                    px-3 py-1 text-xs rounded-lg
                    bg-gray-100 hover:bg-indigo-50
                    transition
                  "
                  >
                    {i}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* AI LINE */}
      <div className="mt-10 text-center">
        <p className="text-sm text-gray-500">
          I use AI to build smarter, faster and better products 🚀
        </p>
      </div>
    </section>
  );
}
