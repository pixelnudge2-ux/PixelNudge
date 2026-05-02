import { useParams } from "react-router-dom";
import services from "../data/services";

const ServiceDetails = () => {
  const { slug } = useParams();

  // find service using slug
  const service = services.find((s) => s.slug === slug);

  if (!service)
    return (
      <h1 className="text-center text-2xl mt-20">
        Service not found
      </h1>
    );

  return (
    <div className="px-6 md:px-16 py-16 max-w-6xl mx-auto">
      
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-primary-500">
        {service.title}
      </h1>

      {/* Tagline */}
      <p className="mt-3 text-xl text-gray-500">
        {service.tagline}
      </p>

      {/* Image */}
      <img
        src={service.image}
        alt={service.title}
        className="mt-8 w-full h-[400px] object-cover rounded-2xl shadow-lg"
      />

      {/* Description */}
      <p className="mt-8 text-lg text-gray-600 leading-relaxed">
        {service.desc}
      </p>

      {/* Points */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">
          What You Get
        </h2>

        <ul className="space-y-3">
          {service.points.map((point, index) => (
            <li
              key={index}
              className="flex items-center gap-3 text-gray-700"
            >
              <span className="text-primary-500">✔</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceDetails;