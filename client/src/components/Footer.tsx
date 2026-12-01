import { Link } from "react-router-dom";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
  { to: "/order", label: "Start Project" },
];

const services = [
  "Website Development",
  "E-Commerce Website",
  "Logo Design",
  "Poster Design",
  "Business Branding",
  "Portfolio Website",
];

const socialLinks = [
  { href: "https://wa.me/919330354454", label: "WhatsApp" },
  { href: "https://www.instagram.com/nexv.oratech/", label: "Instagram" },
  {href: "https://www.facebook.com/profile.php?id=61591084059021", label: "Facebook"},
  { href: "https://www.linkedin.com/in/nexvora-technology-6b105444a/", label: "LinkedIn" },
  {href: "https://muhammad-zulqar.github.io/my-portfolio/", label: "MD Zulqarnain Khan - owner of agency "},
];

const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 py-12">

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_0.9fr] gap-10 pb-10">
        <div>
          <h3 className="font-bold text-xl">
            NexVora Technology
          </h3>

          <p className="text-gray-400 mt-3 max-w-md leading-7">
            Websites, branding, posters, and digital design for businesses that want to look more professional online.
          </p>

          <div className="mt-6 space-y-2 text-gray-300">
            <a className="block hover:text-primary transition" href="khanmuhammadzulqarnain34@gmail.com">
              khanmuhammadzulqarnain34@gmail.com
            </a>

            <a className="block hover:text-primary transition" href="tel:+919330354454">
              +91 93303 54454
            </a>

            <a
              className="inline-flex rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-white hover:bg-emerald-400 transition"
              href="https://wa.me/919330354454"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">
            Quick Links
          </h4>

          <div className="space-y-2 text-gray-400">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block hover:text-primary transition"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">
            Services
          </h4>

          <div className="space-y-2 text-gray-400">
            {services.map((service) => (
              <p key={service}>{service}</p>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">
            Social
          </h4>

          <div className="space-y-2 text-gray-400">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-primary transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-sm text-gray-500">
          <p>
            © 2026-2040 NexVora Technology. All rights reserved.
          </p>

          <p>
            Innovate. Build. Elevate.
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
