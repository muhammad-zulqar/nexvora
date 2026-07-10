import { sampleProjects } from "../components/Portfolio";
import { Link } from "react-router-dom";

const PortfolioPage = () => {
  return (
    <section className="py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="max-w-3xl mb-12">
          <p className="section-kicker mb-3">
            Portfolio
          </p>

          <h1 className="text-5xl font-bold mb-5">
            Sample Work & Creative Concepts
          </h1>

          <p className="text-gray-400 text-lg">
            These demo projects show the direction, quality, and business-focused thinking behind NexVora services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {sampleProjects.map((project) => (
            <div
              key={project.title}
              className="soft-card p-6 rounded-xl"
            >
              <span className="inline-block text-sm text-primary font-semibold mb-5">
                {project.type}
              </span>

              <h2 className="text-2xl font-semibold mb-3">
                {project.title}
              </h2>

              <p className="text-gray-400 mb-6">
                {project.desc}
              </p>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase border border-white/15 rounded-full px-3 py-1 text-gray-300">
                  Concept Project
                </span>

                <Link
                  to="/order"
                  className="text-primary font-semibold"
                >
                  Order Similar
                </Link>
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default PortfolioPage;
