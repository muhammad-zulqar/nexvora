import axios from "axios";
import { useEffect, useState } from "react";

type WebsiteRating = {
  id: number;
  name: string;
  business_type: string;
  rating: number;
  review: string;
  created_at: string;
};

const API_URL = "https://nexvora-h2qo.onrender.com/api/ratings";

const emptyForm = {
  name: "",
  businessType: "",
  rating: 5,
  review: "",
};

const Testimonials = () => {
  const [ratings, setRatings] = useState<WebsiteRating[]>([]);
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRatings = async () => {
    try {
      setLoading(true);
      const response = await axios.get<WebsiteRating[]>(API_URL);
      setRatings(response.data);
    } catch (err) {
      setError("Ratings are not available right now. Please make sure the server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRatings();
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await axios.post<WebsiteRating>(API_URL, formData);
      setRatings((currentRatings) => [response.data, ...currentRatings]);
      setFormData(emptyForm);
      setSuccess("Thank you for rating NexVora. Your review is now visible.");
    } catch (err) {
      setError("Could not submit your rating. Please check the form and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
          <div>
            <p className="section-kicker mb-3">
              Client Ratings
            </p>

            <h2 className="text-4xl font-bold mb-4">
              Real reviews from people who visit NexVora
            </h2>

            <p className="text-gray-400 text-lg leading-8 mb-8">
              please share your rates here .
            </p>

            <form
              onSubmit={handleSubmit}
              className="soft-card rounded-2xl p-6 md:p-8 space-y-4"
            >
              <input
                required
                value={formData.name}
                onChange={(event) =>
                  setFormData({ ...formData, name: event.target.value })
                }
                placeholder="Your name"
                className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
              />

              <input
                required
                value={formData.businessType}
                onChange={(event) =>
                  setFormData({ ...formData, businessType: event.target.value })
                }
                placeholder="Business type"
                className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
              />

              <label className="block">
                <span className="block text-sm text-gray-400 mb-2">
                  Rating
                </span>

                <select
                  value={formData.rating}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      rating: Number(event.target.value),
                    })
                  }
                  className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
                >
                  <option value={5}>5 - Excellent</option>
                  <option value={4}>4 - Very good</option>
                  <option value={3}>3 - Good</option>
                  <option value={2}>2 - Needs improvement</option>
                  <option value={1}>1 - Poor</option>
                </select>
              </label>

              <textarea
                required
                rows={5}
                value={formData.review}
                onChange={(event) =>
                  setFormData({ ...formData, review: event.target.value })
                }
                placeholder="Write your feedback"
                className="w-full p-4 bg-[#0b1220] border border-white/10 rounded-lg outline-none focus:border-primary"
              />

              <button
                type="submit"
                disabled={submitting}
                className="bg-primary px-6 py-3 rounded-lg font-semibold hover:bg-sky-400 transition disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Rating"}
              </button>

              {success && (
                <p className="text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-lg p-3">
                  {success}
                </p>
              )}

              {error && (
                <p className="text-red-300 bg-red-400/10 border border-red-400/20 rounded-lg p-3">
                  {error}
                </p>
              )}
            </form>
          </div>

          <div className="space-y-4">
            {loading && (
              <div className="soft-card rounded-xl p-6 text-gray-400">
                Loading ratings...
              </div>
            )}

            {!loading && ratings.length === 0 && (
              <div className="soft-card rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-2">
                  No ratings yet
                </h3>

                <p className="text-gray-400">
                  Be the first visitor to rate the NexVora website experience.
                </p>
              </div>
            )}

            {ratings.map((rating) => (
              <article
                key={rating.id}
                className="soft-card rounded-xl p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-semibold text-lg">
                      {rating.name}
                    </h3>

                    <p className="text-sm text-gray-400">
                      {rating.business_type}
                    </p>
                  </div>

                  <span className="text-primary font-bold bg-primary/10 border border-primary/20 rounded-lg px-3 py-2">
                    {"★".repeat(rating.rating)}
                  </span>
                </div>

                <p className="text-gray-300 leading-7">
                  "{rating.review}"
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
