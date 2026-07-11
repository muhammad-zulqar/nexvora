import React, { useState } from "react";
import axios from "axios";

const whatsappMessage = encodeURIComponent(
  "Hi NexVora, I want to start a project. Please guide me with the best package."
);
const whatsappNumber = "919330354454";

const Order: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Logo Design",
    budget: "",
    description: "",
  });

  const validateForm = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\-\s()]{7,20}$/;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.budget.trim() ||
      !formData.description.trim()
    ) {
      return "Please fill in name, email, phone, budget, and project description.";
    }

    if (!emailPattern.test(formData.email.trim())) {
      return "Please enter a valid email address.";
    }

    if (!phonePattern.test(formData.phone.trim())) {
      return "Please enter a valid phone number.";
    }

    if (formData.description.trim().length < 20) {
      return "Please describe your project in at least 20 characters.";
    }

    return "";
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      data.append("service", formData.service);
      data.append("budget", formData.budget.trim());
      data.append("description", formData.description.trim());
      if (file) data.append("file", file);

      await axios.post("https://nexvora-h2qo.onrender.com/api/orders", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", service: "Logo Design", budget: "", description: "" });
      setFile(null);
    } catch (err) {
      setError("Failed to submit order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
        <div>
          <p className="section-kicker mb-3">
            Start Project
          </p>

          <h1 className="text-5xl font-bold mb-5">
            Place an order with clear project details
          </h1>

          <p className="text-gray-400 text-lg leading-8 mb-8">
            Share the service, budget, and requirements. Add a reference file if you already have a logo, sketch, content, or design idea.
          </p>

          <div className="soft-card rounded-xl p-6 space-y-5">
            {["Select your service", "Describe your goal", "Attach references", "Receive a project reply"].map((step, index) => (
              <div key={step} className="flex gap-4">
                <span className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 text-primary font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <p className="text-gray-300 pt-1">{step}</p>
              </div>
            ))}

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full justify-center rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white hover:bg-emerald-400 transition"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>

      <form className="soft-card rounded-2xl p-6 md:p-8 space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="block text-sm text-gray-400 mb-2">Reference file</span>
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg"
          />
        </label>

        <input
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Name *"
          className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
        />

        <input
          name="email"
          required
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email *"
          className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
        />

        <input
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone *"
          className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
        />

        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
        >
          <option>Logo Design</option>
          <option>Poster Design</option>
          <option>Website Development</option>
          <option>E-Commerce Website</option>
        </select>

        <input
          name="budget"
          required
          value={formData.budget}
          onChange={handleChange}
          placeholder="Budget *"
          className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
        />

        <textarea
          name="description"
          required
          rows={5}
          value={formData.description}
          onChange={handleChange}
          placeholder="Project Description *"
          className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
        />

        <button className="bg-primary px-6 py-3 rounded-lg font-semibold hover:bg-sky-400 transition disabled:opacity-60" disabled={loading}>
          {loading ? "Submitting..." : "Submit Order"}
        </button>

        {error && <p className="text-red-300 bg-red-400/10 border border-red-400/20 rounded-lg p-3">{error}</p>}
        {success && <p className="text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-lg p-3">Order submitted successfully.</p>}
      </form>
      </div>
    </section>
  );
};

export default Order;
