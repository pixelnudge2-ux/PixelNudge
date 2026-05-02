import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-300 pt-20 pb-8 px-6 md:px-16 overflow-hidden">

      {/* Decorative background accents */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-primary-600/10 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl"></div>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 via-primary-500/40"></div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-4 gap-10 md:gap-12">

        {/* BRAND */}
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-primary-100 to-primary-200 bg-clip-text text-transparent">
            Pixel Nudge
          </h2>
          <p className="mt-4 text-gray-400 leading-relaxed">
            A results-driven digital agency helping businesses grow through
            SEO, marketing, and high-performance web solutions.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <span className="h-1 w-10 rounded-full bg-gradient-to-r from-primary-500 to-primary-600"></span>
            <span className="h-1 w-2 rounded-full bg-primary-400"></span>
            <span className="h-1 w-1 rounded-full bg-primary-300"></span>
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="relative text-lg font-semibold text-white pb-3 mb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-10 after:rounded-full after:bg-gradient-to-r after:from-primary-500 after:to-primary-600">
            Services
          </h3>
          <ul className="space-y-3">
            <li>
              <Link
                to="/solutions/seo"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                SEO
              </Link>
            </li>
            <li>
              <Link
                to="/solutions/digital-marketing"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                Digital Marketing
              </Link>
            </li>
            <li>
              <Link
                to="/solutions/web-development"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                Web Development
              </Link>
            </li>
            <li>
              <Link
                to="/solutions/custom-software"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                Custom Software
              </Link>
            </li>
            <li>
              <Link
                to="/solutions/ppc"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                PPC Advertising
              </Link>
            </li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="relative text-lg font-semibold text-white pb-3 mb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-10 after:rounded-full after:bg-gradient-to-r after:from-primary-500 after:to-primary-600">
            Company
          </h3>
          <ul className="space-y-3">
            <li>
              <Link
                to="/"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                About
              </Link>
            </li>
            <li>
              <Link
                to="/solutions"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                Solutions
              </Link>
            </li>
            <li>
              <Link
                to="/quote"
                className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                <span className="h-1 w-1 rounded-full bg-gray-600 group-hover:bg-primary-400 group-hover:w-3 transition-all duration-300"></span>
                Get Quote
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="relative text-lg font-semibold text-white pb-3 mb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-10 after:rounded-full after:bg-gradient-to-r after:from-primary-500 after:to-primary-600">
            Contact
          </h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-3 hover:text-white transition-colors duration-300">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-7 w-7 rounded-lg bg-white/5 border border-white/10">
                ✉️
              </span>
              <span className="break-all">pixel.nudge2@gmail.com</span>
            </li>
            <li className="flex items-start gap-3 hover:text-white transition-colors duration-300">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-7 w-7 rounded-lg bg-white/5 border border-white/10">
                📞
              </span>
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-start gap-3 hover:text-white transition-colors duration-300">
              <span className="flex-shrink-0 inline-flex items-center justify-center h-7 w-7 rounded-lg bg-white/5 border border-white/10">
                📍
              </span>
              <span>India</span>
            </li>
          </ul>

          {/* SOCIAL */}
          <div className="flex gap-3 mt-6">
            <span className="cursor-pointer inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-primary-500 hover:to-indigo-500 hover:border-transparent hover:text-white hover:-translate-y-0.5 transition-all duration-300">
              🌐
            </span>
            <span className="cursor-pointer inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-pink-500 hover:to-rose-500 hover:border-transparent hover:text-white hover:-translate-y-0.5 transition-all duration-300">
              📷
            </span>
            <span className="cursor-pointer inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-sky-600 hover:to-blue-700 hover:border-transparent hover:text-white hover:-translate-y-0.5 transition-all duration-300">
              💼
            </span>
          </div>
        </div>

      </div>

      {/* DIVIDER */}
      <div className="relative max-w-7xl mx-auto border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center text-gray-500 text-sm">
        <p>
          © {new Date().getFullYear()} <span className="text-gray-300 font-medium">Pixel Nudge</span>. All rights reserved.
        </p>
        <p className="text-gray-600">
          Crafted with <span className="text-rose-400">♥</span> for growth-driven brands.
        </p>
      </div>

    </footer>
  );
};

export default Footer;