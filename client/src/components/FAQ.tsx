const faqs = [
  {
    question: "How long does a website take to complete?",
    answer:
      "A simple starter website usually takes 3-5 days. A business or e-commerce website can take 7-15 days depending on pages, content, features, and revisions.",
  },
  {
    question: "How does payment work?",
    answer:
      "For most projects, work can start with an advance payment and the remaining amount can be paid before final delivery. The exact payment plan depends on project size.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Basic revisions are included so the final design can match your business needs. Bigger changes outside the original scope may require extra time or cost.",
  },
  {
    question: "Do you provide support after delivery?",
    answer:
      "Yes. NexVora can help with small fixes, guidance, and launch support after delivery. Long-term maintenance can be discussed separately.",
  },
  {
    question: "Can you help with hosting and domain setup?",
    answer:
      "Yes. If you already have a domain or hosting, it can be connected. If not, NexVora can guide you through choosing and setting up the right option.",
  },
  {
    question: "Will I get logo files after design?",
    answer:
      "Yes. Logo delivery can include common usable formats for social media, website use, and printing depending on the package selected.",
  },
];

const FAQ = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
        <div>
          <p className="section-kicker mb-3">
            FAQ
          </p>

          <h2 className="text-4xl font-bold mb-4">
            Questions before starting a project
          </h2>

          <p className="text-gray-400 text-lg leading-8">
            Quick answers about timelines, payment, revisions, support, hosting, and design delivery.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="soft-card rounded-xl p-6 group"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-5">
                <span className="text-lg font-semibold">
                  {faq.question}
                </span>

                <span className="text-primary text-2xl leading-none group-open:rotate-45 transition">
                  +
                </span>
              </summary>

              <p className="text-gray-400 leading-7 mt-4">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
