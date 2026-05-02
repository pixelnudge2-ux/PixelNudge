import Heroimg from "../assets/Heroimg.jpg";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const services = [
    { name: "SEO Optimization", icon: "🔍", desc: "Boost your search rankings and drive organic traffic with proven strategies" },
    { name: "Web Development", icon: "💻", desc: "Modern, fast, and responsive websites built with cutting-edge technology" },
    { name: "Digital Marketing", icon: "📈", desc: "Data-driven campaigns across multiple channels that convert visitors into customers" },
    { name: "Custom Software", icon: "⚙️", desc: "Tailored software solutions designed specifically for your unique business needs" },
    { name: "Social Media Marketing", icon: "📱", desc: "Strategic content and engagement to grow your audience across all platforms" },
    { name: "Performance Tracking", icon: "📊", desc: "Real-time analytics, reporting dashboards, and actionable growth insights" },
  ];

  const stats = [
    { value: "150+", label: "Projects Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "5x", label: "Average ROI" },
    { value: "24/7", label: "Support Available" },
  ];

  const processSteps = [
    { step: "Research", icon: "🔬", num: "01", desc: "Deep dive into your market, competitors, and audience behavior" },
    { step: "Strategy", icon: "🎯", num: "02", desc: "Craft a tailored roadmap aligned with your business goals" },
    { step: "Execution", icon: "🚀", num: "03", desc: "Implement solutions with precision, speed, and quality" },
    { step: "Growth", icon: "🌱", num: "04", desc: "Monitor, optimize, and scale for continuous improvement" },
  ];

  const testimonials = [
    { name: "Raj Sekhar", role: "FreeLancer", text: "Pixel Nudge transformed our online presence. Our traffic increased by 300% in just 3 months!", rating: 5 },
    { name: "Manjunath Gowda", role: "Employee", text: "The team delivered beyond expectations. Professional, creative, and results-oriented.", rating: 5 },
    { name: "Meghana Nair", role: "Manager, Unified Mentor", text: "Best investment we made. Their SEO strategy put us on page 1 for all our target keywords.", rating: 5 },
  ];

  return (
    <div className="bg-white overflow-hidden">

      {/* HERO */}
      <section className="relative py-16 md:py-20 px-6 md:px-16 overflow-hidden bg-gradient-to-br from-white via-primary-50/30 to-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full opacity-20 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-50 rounded-full opacity-30 blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-500 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-primary-100">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              #1 Digital Growth Partner
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
              Grow Your Business with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">
                Pixel Nudge
              </span>
            </h1>

            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              We help brands scale with SEO, digital marketing, and high-performance
              web solutions tailored for growth. From startups to enterprises, we deliver measurable results.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/quote")}
                className="group bg-primary-500 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Get Started <span className="inline-block ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
              <button
                onClick={() => navigate("/solutions")}
                className="border-2 border-primary-500 text-primary-500 px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-50 transition-all duration-300 hover:-translate-y-0.5"
              >
                View Services
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="text-yellow-400 text-base">★★★★★</span>
                <span className="font-medium">4.8 Rating</span>
              </div>
              <div className="w-px h-4 bg-gray-300" />
              <span>We build scalable digital solutions</span>
              <div className="w-px h-4 bg-gray-300" />
              <span>Since 2026</span>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-br from-primary-200/40 to-primary-300/30 rounded-3xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-primary-50 to-primary-100/60 h-80 md:h-[360px] rounded-2xl flex items-center justify-center overflow-hidden border border-primary-100 shadow-lg">
              <img
                src={Heroimg}
                alt="Digital Marketing"
                className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      

      {/* SERVICES */}
      <section className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-widest">What We Do</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">Our Services</h2>
            <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
              Comprehensive digital solutions designed to accelerate your business growth and maximize your online potential
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => (
              <div
                key={i}
                className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 border border-gray-100 hover:border-primary-200 hover:-translate-y-1 cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:bg-primary-500 group-hover:scale-110 transition-all duration-300">
                  <span className="group-hover:grayscale group-hover:brightness-200 transition-all duration-300">{service.icon}</span>
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-primary-500 transition-colors duration-300 text-lg">
                  {service.name}
                </h3>
                <p className="text-gray-500 mt-2 text-sm leading-relaxed">{service.desc}</p>
                <div className="mt-4 text-primary-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Why Us</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">
              Why Choose Pixel Nudge?
            </h2>
            <p className="mt-4 text-gray-500 leading-relaxed">
              We combine creativity with data-driven strategies to deliver exceptional results. Our team of experts works closely with you to understand your goals and craft solutions that drive real, measurable growth.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { title: "Results Driven", desc: "Every strategy is backed by data and focused on measurable outcomes", icon: "🎯" },
                { title: "Expert Team", desc: "Skilled professionals with years of experience across all digital domains", icon: "👥" },
                { title: "End-to-End Solutions", desc: "From planning to execution to optimization — everything under one roof", icon: "🏗️" },
                { title: "Transparent Reporting", desc: "Regular updates, clear metrics, and honest communication at every step", icon: "📋" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl bg-primary-50/50 border border-primary-100/50 hover:bg-primary-50 transition-colors duration-300">
                  <div className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-500 text-sm mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-6 rounded-2xl text-white">
              <div className="text-3xl font-extrabold">Modern</div>
              <div className="text-primary-100 text-sm mt-1">Industry Experience</div>
            </div>
            <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
              <div className="text-3xl font-extrabold text-primary-500">20+</div>
              <div className="text-gray-500 text-sm mt-1">Happy Clients</div>
            </div>
            <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
              <div className="text-3xl font-extrabold text-primary-500">300%</div>
              <div className="text-gray-500 text-sm mt-1">Avg Traffic Growth</div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-6 rounded-2xl text-white">
              <div className="text-3xl font-extrabold">24/7</div>
              <div className="text-primary-100 text-sm mt-1">Dedicated Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-widest">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">Our Process</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              A proven 4-step approach that consistently delivers outstanding results for our clients
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 relative">
            <div className="hidden md:block absolute top-14 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary-200 via-blue-400 to-primary-200" />

            {processSteps.map((item, i) => (
              <div key={i} className="relative group">
                <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-primary-200 hover:-translate-y-1 text-center">
                  <div className="w-14 h-14 mx-auto bg-primary-50 rounded-full flex items-center justify-center text-primary-500 font-extrabold text-lg mb-3 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300 relative z-10 border-4 border-white shadow">
                    {item.num}
                  </div>
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary-500 transition-colors duration-300">
                    {item.step}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">What Our Clients Say</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              Don't just take our word for it — hear from businesses we've helped grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="text-yellow-400 text-sm mb-3">{"★".repeat(t.rating)}</div>
                <p className="text-gray-600 italic leading-relaxed">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-500 font-bold text-sm">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 md:px-16 bg-gradient-to-br from-primary-500 to-primary-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary-400 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-700 rounded-full opacity-20 blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Ready to Grow Your Business?
          </h2>
          <p className="mt-4 text-primary-100 text-lg max-w-lg mx-auto">
            Let's build something powerful together. Get a free consultation and discover how we can help you achieve your goals.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/quote")}
              className="group bg-white text-primary-500 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              Get a Free Quote <span className="inline-block ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
            <button
              onClick={() => navigate("/solutions")}
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Services
            </button>
          </div>

          <div className="mt-8 flex justify-center items-center gap-6 text-primary-100 text-sm">
            <span>✓ No commitment required</span>
            <span>✓ Free consultation</span>
            <span>✓ Response within 24hrs</span>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
