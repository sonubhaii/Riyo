import Navbar from "../components/Navbar";
import Image from "next/image";

export default function About() {
  return (
    <div>
      <Navbar />

      <section className="pt-24 max-w-6xl mx-auto px-5">

        {/* TOP */}
        <div className="text-center">
          <p className="text-indigo-600 font-semibold">About Me</p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            Know More About <span className="text-indigo-600">Riyo</span>
          </h1>

          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            I build modern websites and mobile apps with clean UI  
            and powerful performance.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-2 gap-10 mt-12 items-center">

          {/* IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/about.jfif"
              alt="Riyo"
              width={380}
              height={380}
              className="rounded-2xl"
            />
          </div>

          {/* CONTENT */}
          <div>
            <h2 className="text-2xl font-bold">
              Web & App Developer
            </h2>

            <p className="mt-3 text-gray-600">
              Hi, I’m Riyo. I love building digital products  
              that help people and businesses grow.  
              I focus on clean design, fast performance  
              and good user experience.
            </p>

            <p className="mt-3 text-gray-600">
              I work with Next.js, React Native and modern  
              web technologies to create real world projects.
            </p>

            {/* SKILLS */}
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Skills</h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "Next.js",
                  "React",
                  "React Native",
                  "JavaScript",
                  "TypeScript",
                  "Tailwind",
                  "UI Design",
                  "API",
                ].map((s) => (
                  <span
                    key={s}
                    className="bg-gray-100 px-3 py-1 rounded-lg text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* BUTTON */}
            <div className="mt-6">
              <a
                href="/contact"
                className="bg-indigo-600 text-white px-5 py-2 rounded-xl"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>

        {/* JOURNEY */}
        <div className="mt-16 mb-10">
          <h2 className="text-2xl font-bold text-center">
            My Journey
          </h2>

          <div className="mt-6 grid md:grid-cols-3 gap-6">

            <div className="p-4 border rounded-xl">
              <h3 className="font-semibold">Learning</h3>
              <p className="text-sm text-gray-600 mt-1">
                Started with HTML, CSS, JavaScript  
                and fell in love with coding.
              </p>
            </div>

            <div className="p-4 border rounded-xl">
              <h3 className="font-semibold">Development</h3>
              <p className="text-sm text-gray-600 mt-1">
                Built projects using React, Next.js  
                and mobile apps with React Native.
              </p>
            </div>

            <div className="p-4 border rounded-xl">
              <h3 className="font-semibold">Goal</h3>
              <p className="text-sm text-gray-600 mt-1">
                Create useful tools and products  
                that solve real problems.
              </p>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
}
