const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Clear project flow",
      desc: "You get a simple process: understand the business, design the direction, then build the final experience.",
    },
    {
      title: "Business-first design",
      desc: "Every section is planned around trust, service clarity, and helping visitors take the next action.",
    },
    {
      title: "Launch-ready support",
      desc: "The work is shaped for real use across phones, desktops, social links, and customer enquiries.",
    },
  ];

  return (
    <section className="py-20 px-6">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">

        <div>
          <p className="section-kicker mb-3">
            Why NexVora
          </p>

          <h2 className="text-4xl font-bold mb-5">
            A cleaner way to turn your idea into a useful website
          </h2>

          <p className="text-gray-400 text-lg leading-8">
            A good business website should not just look nice. It should explain your offer, build trust quickly, and make it easy for people to contact you.
          </p>
        </div>

        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <div key={reason.title} className="soft-card rounded-xl p-6 flex gap-5">
              <span className="h-10 w-10 rounded-lg bg-white/5 text-primary font-bold flex items-center justify-center shrink-0">
                0{index + 1}
              </span>

              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {reason.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;
