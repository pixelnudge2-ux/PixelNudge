const ServiceCard = ({ title, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl cursor-pointer transition duration-300"
    >
      <h3 className="text-xl font-semibold text-primary-500">{title}</h3>
      <p className="text-gray-600 mt-2">
        Click to explore more about this service.
      </p>
    </div>
  );
};

export default ServiceCard;