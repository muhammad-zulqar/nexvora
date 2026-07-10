import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-6 py-20 lg:py-28">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">

        <div>
          <p className="section-kicker mb-5">
            Websites, branding, and growth design
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 max-w-4xl">
            Build a cleaner digital presence that helps your business look trusted.
          </h1>

          <p className="text-gray-300 text-lg md:text-xl leading-8 mb-8 max-w-2xl">
            NexVora creates modern websites, logos, posters, and brand systems for businesses that need a sharper online image and a clear way to get customer enquiries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">

            <Link to="/order" className="bg-primary px-6 py-3 rounded-lg font-semibold inline-flex justify-center hover:bg-sky-400 transition">
              Start Your Project
            </Link>

            <Link to="/portfolio" className="border border-white/15 bg-white/5 px-6 py-3 rounded-lg inline-flex justify-center hover:bg-white/10 transition">
              View Sample Work
            </Link>

          </div>

          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl">
            {["Responsive design", "Business focused copy", "Fast launch support"].map((item) => (
              <div key={item} className="soft-card rounded-lg px-4 py-3 text-sm text-gray-300">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="soft-card rounded-2xl p-5 md:p-7">
          <div className="rounded-xl border border-white/10 bg-[#0b1220] p-5 mb-5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-gray-400">Current focus</p>
                <h2 className="text-2xl font-bold mt-1">Business Website</h2>
              </div>

              <span className="text-xs font-bold text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-3 py-1">
                Launch Ready
              </span>
            </div>

            <div className="space-y-3">
              {[
                "Homepage that explains your offer clearly",
                "Service cards built for quick scanning",
                "Contact and order flow for enquiries",
                "Portfolio concepts until real case studies arrive",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-gray-300">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg bg-white/5 p-4">
              <p className="text-2xl font-bold text-primary">6</p>
              <p className="text-xs text-gray-400 mt-1">Services</p>
            </div>

            <div className="rounded-lg bg-white/5 p-4">
              <p className="text-2xl font-bold text-primary">3</p>
              <p className="text-xs text-gray-400 mt-1">Steps</p>
            </div>

            <div className="rounded-lg bg-white/5 p-4">
              <p className="text-2xl font-bold text-primary">24h</p>
              <p className="text-xs text-gray-400 mt-1">Reply Goal</p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
