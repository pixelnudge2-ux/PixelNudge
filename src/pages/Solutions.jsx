import services from "../data/services";
import ServiceSection from "../components/ServiceSection";

const Solutions = () => {
  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-indigo-50 to-purple-50 py-28 px-6 md:px-16 text-center">
        {/* Decorative background blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl"></div>
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-indigo-100/30 blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-block mb-5 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-primary-700 bg-white/70 backdrop-blur-sm border border-primary-200/60 rounded-full shadow-sm">
            What We Offer
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-800 bg-clip-text text-transparent leading-tight">
            Our Solutions
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Powerful digital services designed to scale your business.
          </p>

          {/* Decorative divider */}
          <div className="mt-8 flex items-center justify-center gap-2">
            <span className="h-1 w-12 rounded-full bg-gradient-to-r from-primary-500 to-indigo-500"></span>
            <span className="h-1 w-3 rounded-full bg-indigo-400"></span>
            <span className="h-1 w-1.5 rounded-full bg-indigo-300"></span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative py-24 px-6 md:px-16 space-y-24 max-w-6xl mx-auto">

        {services.map((service, index) => (
          <ServiceSection
            key={service.slug}
            title={service.title}
            desc={service.desc}
            points={service.points}
            slug={service.slug}
            image={service.image}
            reverse={index % 2 !== 0} // alternate layout
          />
        ))}

      </section>

    </div>
  );
};

export default Solutions;