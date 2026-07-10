const trustSignals = [
  {
    title: "100% Responsive",
    desc: "Layouts are planned for mobile, tablet, and desktop screens.",
  },
  {
    title: "Delivery Timeline",
    desc: "Clear project timing before work starts, based on scope and content.",
  },
  {
    title: "Support Included",
    desc: "Basic guidance and launch support after delivery.",
  },
  {
    title: "Secure Payment",
    desc: "Payment steps are discussed clearly before project confirmation.",
  },
  {
    title: "Revision Policy",
    desc: "Essential revisions are included to align the final result with your goal.",
  },
];

const TrustSignals = () => {
  return (
    <section className="px-6 py-12">
      <div className="max-w-7xl mx-auto soft-card rounded-2xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>
            <p className="section-kicker mb-3">
              Trust Signals
            </p>

            <h2 className="text-3xl font-bold">
              Built with the practical details clients care about
            </h2>
          </div>

          <p className="text-gray-400 max-w-xl leading-7">
            NexVora focuses on clarity, responsiveness, delivery expectations, support, payment transparency, and useful revision handling.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {trustSignals.map((signal) => (
            <div
              key={signal.title}
              className="rounded-xl bg-white/[0.03] border border-white/10 p-5"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 text-primary font-bold flex items-center justify-center mb-4">
                ✓
              </div>

              <h3 className="font-semibold mb-2">
                {signal.title}
              </h3>

              <p className="text-sm text-gray-400 leading-6">
                {signal.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
