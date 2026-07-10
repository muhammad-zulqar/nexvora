import { Link } from "react-router-dom";

const packages = [
  {
    name: "Starter Website",
    price: "From ₹4,999",
    desc: "Best for new businesses that need a clean online presence.",
    features: [
      "1-3 page responsive website",
      "Basic contact section",
      "Mobile-friendly layout",
      "Simple brand styling",
    ],
  },
  {
    name: "Business Website",
    price: "From ₹9,999",
    desc: "A stronger website for service businesses that need trust and enquiries.",
    features: [
      "5-7 page business website",
      "Service and portfolio sections",
      "Contact/order form setup",
      "SEO-ready page structure",
    ],
    highlighted: true,
  },
  {
    name: "E-Commerce Website",
    price: "From ₹14,999",
    desc: "For businesses that want to display and sell products online.",
    features: [
      "Product listing pages",
      "Store homepage design",
      "Cart-ready user flow",
      "Payment/checkout guidance",
    ],
  },
  {
    name: "Branding Package",
    price: "From ₹3,999",
    desc: "For businesses that need a logo and consistent visual identity.",
    features: [
      "Logo concept design",
      "Color and font direction",
      "Poster/social design style",
      "Brand usage guidance",
    ],
  },
];

const Pricing = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="section-kicker mb-3">
            Pricing
          </p>

          <h2 className="text-4xl font-bold mb-4">
            Simple packages for different business needs
          </h2>

          <p className="text-gray-400 text-lg leading-8">
            Pick a starting package, then share your exact requirements through the order form. Final pricing can change based on pages, features, and design complexity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {packages.map((item) => (
            <div
              key={item.name}
              className={`soft-card rounded-2xl p-6 flex flex-col ${
                item.highlighted ? "border-sky-400/60" : ""
              }`}
            >
              {item.highlighted && (
                <span className="mb-5 w-fit rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-bold text-primary">
                  Popular
                </span>
              )}

              <h3 className="text-2xl font-bold mb-3">
                {item.name}
              </h3>

              <p className="text-3xl font-extrabold text-primary mb-4">
                {item.price}
              </p>

              <p className="text-gray-400 leading-7 mb-6">
                {item.desc}
              </p>

              <div className="space-y-3 mb-8">
                {item.features.map((feature) => (
                  <div key={feature} className="flex gap-3 text-gray-300">
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/order"
                className={`mt-auto rounded-lg px-5 py-3 text-center font-semibold transition ${
                  item.highlighted
                    ? "bg-primary hover:bg-sky-400"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                Choose Package
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
