import { Link } from "react-router-dom";

export const sampleProjects = [
  {
    title: "Restaurant Website Concept",
    type: "Website Development",
    desc: "A modern landing page concept with menu highlights, table booking, and contact sections.",
  },
  {
    title: "Clothing Brand Identity",
    type: "Logo Design",
    desc: "A bold fashion logo concept designed for social media, packaging, and store branding.",
  },
  {
    title: "Real Estate Landing Page",
    type: "Business Website",
    desc: "A clean property showcase concept with lead capture, featured listings, and trust sections.",
  },
  {
    title: "Gym Promotion Design",
    type: "Poster Design",
    desc: "A high-energy poster concept for membership offers, events, and online marketing.",
  },
  {
    title: "Online Store Demo",
    type: "E-Commerce Store",
    desc: "A demo shop layout with product cards, cart flow, and a conversion-focused homepage.",
  },
  {
    title: "Personal Portfolio Demo",
    type: "Portfolio Website",
    desc: "A polished portfolio concept for freelancers, creators, and professionals.",
  },
];

const Portfolio = () => {
  return (
    <section className="py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-3xl">
          <p className="section-kicker mb-3">
            Sample Work
          </p>

          <h2 className="text-4xl font-bold mb-4">
            Design Concepts & Demo Projects
          </h2>

          <p className="text-gray-400">
            A preview of the kind of websites, branding, and marketing designs NexVora can create for growing businesses.
          </p>
          </div>

          <Link
            to="/portfolio"
            className="border border-white/15 bg-white/5 rounded-lg px-5 py-3 font-semibold hover:bg-white/10 transition w-fit"
          >
            View Portfolio
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {sampleProjects.map((project) => (

            <div
              key={project.title}
              className="soft-card p-6 rounded-xl hover:border-sky-400/60 transition"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-sm text-primary font-semibold">
                  {project.type}
                </span>

                <span className="text-xs uppercase border border-white/15 rounded-full px-3 py-1 text-gray-300">
                  Concept
                </span>
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-6">
                {project.desc}
              </p>

              <Link
                to="/order"
                className="text-primary font-semibold hover:text-sky-300 transition"
              >
                Start Similar Project
              </Link>
            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Portfolio;
