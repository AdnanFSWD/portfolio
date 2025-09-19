import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      name: "Next.js 14 Dashboard",
      description:
        "Practical implementation of Next.js 14 with routing, SSR, and data fetching.",
      image: "/projects/next-dashboard.png", // 👉 apko ye image public/projects me rakhni hogi
      github: "https://github.com/your-username/nextjs-dashboard",
      live: "https://nextjs-dashboard-demo.netlify.app",
    },
    {
      name: "Maybelline E-commerce",
      description:
        "React + Redux Saga e-commerce site with cart, discounts, tax, and checkout flow.",
      image: "/projects/maybelline.png", // 👉 apko ye image public/projects me rakhni hogi
      github: "https://github.com/your-username/maybelline-store",
      live: "https://maybelline-store.netlify.app",
    },
  ];

  return (
    <section id="projects" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              {/* Image */}
              <div className="w-full h-56 relative">
                <Image
                  src={project.image}
                  alt={project.name}
                  layout="fill"
                  objectFit="cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2 text-blue-600">
                  {project.name}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900"
                  >
                    <FaGithub /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    <FaExternalLinkAlt /> Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
