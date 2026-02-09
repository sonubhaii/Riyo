import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      name: "OnJiffy",
      desc: "Local services platform where users can find nearby services and businesses can grow online.",
      image: "/onjiffy.PNG",
      tech: ["Next.js", "React", "Tailwind", "API"],
      link: "https://www.onjiffy.com/",
    },
    {
      name: "MinLinker",
      desc: "Fast URL shortener to convert long links into small shareable links with analytics.",
      image: "/minlinker.jfif",
      tech: ["Next.js", "MongoDB", "Tailwind"],
      link: "#",
    },
  ];

  return (
    <div>
      <section className="pt-24 max-w-6xl mx-auto px-4 mb-10">
        <div className="text-center">
          <p className="text-indigo-600 font-semibold text-sm">My Work</p>

          <h1 className="text-3xl md:text-4xl font-bold mt-1">
            Projects I’ve Built
          </h1>

          <p className="text-gray-600 mt-2 text-sm md:text-base">
            Real world projects focused on solving problems.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-2 gap-5 md:gap-8">
          {projects.map((p) => (
            <div
              key={p.name}
              className="
              border rounded-xl p-3 md:p-4
              hover:shadow-md transition
              bg-white
            "
            >
              {/* IMAGE CHHOTI KI */}
              <div className="flex justify-center">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={420}
                  height={240}
                  className="rounded-lg object-cover"
                />
              </div>

              <h2 className="text-xl font-bold mt-3">{p.name}</h2>

              <p className="text-gray-600 mt-1 text-sm">{p.desc}</p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mt-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-gray-100 px-2 py-1 rounded-md text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={p.link}
                className="inline-block mt-3 text-indigo-600 text-sm font-semibold"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
