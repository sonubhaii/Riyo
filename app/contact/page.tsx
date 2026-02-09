import Navbar from "../components/Navbar";
import { Mail, Instagram, Globe, Phone } from "lucide-react";

export default function Contact() {
  const contacts = [
    {
      name: "Instagram",
      value: "Riyo_kumarr",
      icon: <Instagram size={22} />,
      link: "https://www.instagram.com/riyo_kumarr/",
      color: "text-pink-600",
    },
    {
      name: "Portfolio",
      value: "riyo.dev",
      icon: <Globe size={22} />,
      link: "/",
      color: "text-indigo-600",
    },
    {
      name: "Gmail",
      value: "omo604341@gmail.com",
      icon: <Mail size={22} />,
      link: "mailto:riyoofficial@gmail.com",
      color: "text-red-600",
    },
    {
      name: "Phone",
      value: "+91 7737793060",
      icon: <Phone size={22} />,
      link: "tel:7737793060",
      color: "text-green-600",
    },
  ];

  return (
    <div>
      <Navbar />

      <section className="pt-24 max-w-5xl mx-auto px-5">
        <div className="text-center">
          <p className="text-indigo-600 font-semibold">
            Contact
          </p>

          <h1 className="text-4xl font-bold mt-1">
            Let’s Connect
          </h1>

          <p className="text-gray-600 mt-2">
            You can reach me through any platform below
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-10 grid sm:grid-cols-2 gap-6">
          {contacts.map((c) => (
            <a
              key={c.name}
              href={c.link}
              target="_blank"
              className="
              border rounded-xl p-5
              flex items-center gap-4
              hover:shadow-md transition
              bg-white
            "
            >
              <div className={`${c.color}`}>
                {c.icon}
              </div>

              <div>
                <p className="font-semibold">
                  {c.name}
                </p>

                <p className="text-sm text-gray-600">
                  {c.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* EXTRA TEXT */}
        <div className="mt-12 text-center text-gray-600 text-sm">
          <p>
            I usually reply within 24 hours.  
            Feel free to message me for collaboration,  
            projects or any tech related help.
          </p>
        </div>
      </section>
    </div>
  );
}
