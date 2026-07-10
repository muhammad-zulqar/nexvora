const services = [
  {
    title: "Logo Design",
    desc: "Clean logo concepts with colors, typography direction, and practical brand usage.",
    accent: "NV"
  },
  {
    title: "Poster Design",
    desc: "Promotional posters for offers, events, product launches, and social campaigns.",
    accent: "AD"
  },
  {
    title: "Website Development",
    desc: "Responsive business websites with clear sections, strong calls to action, and fast loading.",
    accent: "WEB"
  },
  {
    title: "E-Commerce Store",
    desc: "Product-focused store pages, catalog layouts, and checkout-ready user journeys.",
    accent: "SHOP"
  },
  {
    title: "Portfolio Website",
    desc: "Polished portfolio websites for creators, professionals, agencies, and personal brands.",
    accent: "PRO"
  },
  {
    title: "Business Branding",
    desc: "Visual identity direction that keeps your website, posts, and marketing consistent.",
    accent: "ID"
  }
];

const Services = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="max-w-3xl mb-12">
          <p className="section-kicker mb-3">
            Services
          </p>

          <h2 className="text-4xl font-bold mb-4">
            Everything your business needs to look professional online
          </h2>

          <p className="text-gray-400 text-lg">
            Choose one service or combine website, design, and branding into a complete digital presence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="soft-card group p-6 rounded-xl hover:border-sky-400/60 transition"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 text-primary font-bold flex items-center justify-center mb-6">
                {service.accent}
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {service.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
