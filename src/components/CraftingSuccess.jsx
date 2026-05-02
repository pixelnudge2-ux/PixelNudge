const features = [
  {
    title: "Strategic Planning",
    desc: "We build data-driven strategies tailored to your business goals."
  },
  {
    title: "SEO Excellence",
    desc: "Improve visibility and rank higher with proven SEO techniques."
  },
  {
    title: "Performance Marketing",
    desc: "Run high-converting campaigns that maximize ROI."
  },
  {
    title: "Custom Development",
    desc: "Scalable web and software solutions built for growth."
  },
  {
    title: "Content That Converts",
    desc: "Engaging content designed to attract and retain customers."
  },
  {
    title: "Analytics & Optimization",
    desc: "Continuous tracking and improvements for better results."
  },
];

const CraftingSuccess = () => {
  return (
    <section className="bg-primary-50 py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Crafting Success with{" "}
          <span className="text-primary-500">Pixel Nudge</span>
        </h2>

        {/* SUBTEXT */}
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          A trusted digital marketing agency in India focused on delivering
          measurable growth through innovative strategies, technology, and creativity.
        </p>

        {/* GRID */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300"
            >
              <h3 className="text-xl font-semibold text-primary-500">
                {item.title}
              </h3>
              <p className="text-gray-600 mt-3">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CraftingSuccess;