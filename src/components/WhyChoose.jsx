const features = [
  {
    title: "Result-Driven Approach",
    desc: "We focus on measurable growth, not just vanity metrics."
  },
  {
    title: "Full-Service Expertise",
    desc: "From SEO to development, everything is handled under one roof."
  },
  {
    title: "Custom Strategies",
    desc: "Every business gets a tailored plan, not a generic solution."
  },
  {
    title: "Data & Analytics Focus",
    desc: "We use real data to guide decisions and improve performance."
  },
  {
    title: "Experienced Team",
    desc: "Skilled professionals delivering high-quality results."
  },
  {
    title: "Transparent Reporting",
    desc: "Clear insights and regular updates on your growth."
  },
];

const WhyChoose = () => {
  return (
    <section className="bg-white py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Why Choose Pixel Nudge as Your Digital Growth Partner?
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          We combine strategy, technology, and creativity to deliver
          powerful digital solutions that drive real business results.
        </p>

        {/* GRID */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-primary-50 p-6 rounded-2xl hover:shadow-md transition"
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

export default WhyChoose;