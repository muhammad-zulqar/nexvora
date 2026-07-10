import Services from "../components/Services";

const ServicesPage = () => {
  return (
    <>
      <section className="px-6 py-20">

        <div className="max-w-7xl mx-auto">

          <p className="section-kicker mb-3">
            Services
          </p>

          <h1 className="text-5xl font-bold mb-5">
            Choose the right digital service for your business
          </h1>

          <p className="text-gray-400 text-lg max-w-3xl leading-8">
            NexVora helps with the core pieces a modern business needs: a clear website, sharp visual identity, and marketing designs that feel consistent.
          </p>

        </div>

      </section>
      <Services />
    </>
  );
};

export default ServicesPage;
