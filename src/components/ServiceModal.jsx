import { Link } from "react-router-dom";

const ServiceModal = ({ service, onClose }) => {
  if (!service) return null; // ✅ prevents crash

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl max-w-lg w-full relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-primary-500">
          {service?.title}
        </h2>

        <p className="mt-4 text-gray-600">
          {service?.description}
        </p>

        <Link
          to={`/solutions/${service?.slug}`}
          className="mt-6 inline-block bg-primary-500 text-white px-5 py-2 rounded-lg"
        >
          Read More
        </Link>

      </div>
    </div>
  );
};

export default ServiceModal;