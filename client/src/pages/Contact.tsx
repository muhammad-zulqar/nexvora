import { useState } from "react";
import axios from "axios";

const whatsappMessage = encodeURIComponent(
  "Hi NexVora, I want to discuss a website/design project."
);
const whatsappNumber = "919330354454";

const Contact = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");

  const validateForm = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\-\s()]{7,20}$/;

    if (!name.trim() || !email.trim() || !message.trim()) {
      return "Please fill in your name, email, and message.";
    }

    if (!emailPattern.test(email.trim())) {
      return "Please enter a valid email address.";
    }

    if (phone.trim() && !phonePattern.test(phone.trim())) {
      return "Please enter a valid phone number or leave it empty.";
    }

    if (message.trim().length < 15) {
      return "Please write at least 15 characters so we understand your request.";
    }

    return "";
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    setStatus("idle");
    setFormError("");

    const validationError = validateForm();

    if (validationError) {
      setFormError(validationError);
      return;
    }

    try {

      await axios.post(
        "https://nexvora-h2qo.onrender.com/api/booking",
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }
      );

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");

    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section className="min-h-screen px-6 py-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">

        <div>
          <p className="section-kicker mb-3">
            Contact
          </p>

          <h1 className="text-5xl font-bold mb-5">
            Tell us what you want to build
          </h1>

          <p className="text-gray-400 text-lg leading-8 mb-8">
            Send your idea, business details, or design requirement. NexVora can help shape it into a clear website, brand, or marketing design.
          </p>

          <div className="soft-card rounded-xl p-6 space-y-4">
            <div>
              <p className="text-sm text-gray-400">Best for</p>
              <p className="font-semibold mt-1">Questions, consultations, and quick project discussions</p>
            </div>

            <div className="accent-line" />

            <p className="text-gray-400 leading-7">
              For full project details, use the order form. For general questions, this contact form is perfect.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full justify-center rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white hover:bg-emerald-400 transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="soft-card rounded-2xl p-6 md:p-8 space-y-4"
        >

          <input
            type="text"
            required
            placeholder="Name *"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
          />

          <input
            type="email"
            required
            placeholder="Email *"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
          />

          <textarea
            required
            placeholder="Message *"
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            rows={6}
            className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
          />

          <button
            type="submit"
            className="bg-primary px-6 py-3 rounded-lg font-semibold hover:bg-sky-400 transition"
          >
            Send Request
          </button>

          {formError && (
            <p className="text-amber-200 bg-amber-400/10 border border-amber-400/20 rounded-lg p-3">
              {formError}
            </p>
          )}

          {status === "success" && (
            <p className="text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-lg p-3">
              Request submitted successfully. We will review your message soon.
            </p>
          )}

          {status === "error" && (
            <p className="text-red-300 bg-red-400/10 border border-red-400/20 rounded-lg p-3">
              Something went wrong. Please check the server and try again.
            </p>
          )}

        </form>

      </div>
    </section>
  );
};

export default Contact;
