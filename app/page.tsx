

import Image from "next/image";
import Skills from "./components/Skills";
import Services from "./components/Services";

export default function Home() {
  return (
    <div>

      {/* MAIN HERO SECTION */}
      <section className="pt-24 max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-2 items-center gap-10">

          {/* LEFT – IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/riyo.png"
              alt="Riyo"
              width={420}
              height={420}
              className="rounded-2xl"
              priority
            />
          </div>

          {/* RIGHT – CONTENT */}
          <div>
            <p className="text-indigo-600 font-semibold">
              Web & App Developer
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-2 leading-tight">
              Hi, I’m <span className="text-indigo-600">Riyo</span>  
              Building Modern Digital Products
            </h1>

            <p className="mt-4 text-gray-600">
              I create fast, beautiful and user friendly websites  
              and mobile apps using Next.js, React Native and modern tools.
            </p>

            {/* BUTTONS */}
            <div className="mt-6 flex gap-4">
              <a
                href="/projects"
                className="bg-indigo-600 text-white px-5 py-2 rounded-xl hover:scale-105 transition"
              >
                View Work
              </a>

              <a
                href="/contact"
                className="border border-indigo-600 text-indigo-600 px-5 py-2 rounded-xl hover:bg-indigo-50 transition"
              >
                Contact Me
              </a>
            </div>

            {/* SMALL SKILLS */}
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              {[
                "Next.js",
                "React",
                "React Native",
                "Tailwind",
                "TypeScript",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-gray-100 px-3 py-1 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div>
        <Skills/>
        <Services/>
      </div>
    </div>
  );
}
