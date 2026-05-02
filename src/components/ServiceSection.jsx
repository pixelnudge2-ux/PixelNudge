import { Link } from "react-router-dom";

const ServiceSection = ({
  title,
  desc,
  points,
  reverse,
  slug,
  image
}) => {
  return (
    <div
      className={`group relative flex flex-col md:flex-row items-center gap-12 md:gap-16 my-16 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >

      {/* TEXT */}
      <div className="flex-1 relative">
        {/* Accent bar */}
        <div className="absolute -left-4 top-2 hidden md:block h-12 w-1 rounded-full bg-gradient-to-b from-primary-500 to-indigo-500"></div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
          <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            {title}
          </span>
        </h2>

        <p className="mt-5 text-gray-600 text-base md:text-lg leading-relaxed">
          {desc}
        </p>

        <ul className="mt-7 space-y-3">
          {points.map((p, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-gray-700 group/item"
            >
              <span className="flex-shrink-0 mt-0.5 inline-flex items-center justify-center h-6 w-6 rounded-full bg-gradient-to-br from-primary-500 to-indigo-500 text-white text-xs font-bold shadow-sm shadow-primary-200 transition-transform duration-300 group-hover/item:scale-110">
                ✓
              </span>
              <span className="leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>

      </div>

      {/* IMAGE */}
      <div className="flex-1 w-full">
        <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-primary-100/60 ring-1 ring-gray-200/60 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary-200/70 group-hover:ring-primary-200">
          {/* Gradient frame accent */}
          <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-blue-400/0 via-indigo-400/0 to-purple-400/0 opacity-0 group-hover:opacity-30 blur transition-opacity duration-500 pointer-events-none"></div>

          <img
            src={image}
            alt={title}
            className="relative w-full h-72 md:h-80 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Subtle overlay on hover */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </div>

    </div>
  );
};

export default ServiceSection;