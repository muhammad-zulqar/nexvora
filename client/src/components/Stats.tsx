const Stats = () => {
  const stats = [
    { value: "6+", label: "Creative services" },
    { value: "3", label: "Simple project steps" },
    { value: "24h", label: "Reply goal" },
    { value: "100%", label: "Responsive layouts" },
  ];

  return (
    <section className="px-6 py-10">

      <div className="max-w-7xl mx-auto soft-card rounded-2xl p-6 md:p-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">

        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-white/[0.03] p-5">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</h2>
            <p className="text-gray-400 mt-2">{stat.label}</p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Stats;
