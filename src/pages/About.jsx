import WhyChoose from "../components/WhyChoose";
import pixelnudgelogo from "../assets/pixelnudgelogo.jpg";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const values = [
    { icon: "💡", title: "Innovation", desc: "We embrace new ideas and technologies to deliver cutting-edge solutions" },
    { icon: "🤝", title: "Integrity", desc: "Honest communication and transparent processes in everything we do" },
    { icon: "🎯", title: "Excellence", desc: "We set high standards and consistently exceed client expectations" },
    { icon: "🚀", title: "Growth", desc: "Committed to helping our clients and team grow continuously" },
  ];

  const milestones = [
    { year: "2019", title: "Founded", desc: "Started with a vision to transform digital growth" },
    { year: "2021", title: "50+ Clients", desc: "Reached our first major client milestone" },
    { year: "2023", title: "Global Reach", desc: "Expanded services to clients across 15+ countries" },
    { year: "2025", title: "150+ Projects", desc: "Continuing to scale with innovative solutions" },
  ];

  const team = [
    { name: "Alex Carter", role: "Founder & CEO", initials: "AC" },
    { name: "Jessica Lee", role: "Creative Director", initials: "JL" },
    { name: "Ryan Patel", role: "Head of Strategy", initials: "RP" },
    { name: "Maya Singh", role: "Lead Developer", initials: "MS" },
  ];

  return (
    <div className="bg-white overflow-hidden">

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50/60 py-20 md:py-24 px-6 md:px-16 text-center overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary-200 rounded-full opacity-20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-primary-300 rounded-full opacity-15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white text-primary-500 text-sm font-medium px-4 py-1.5 rounded-full mb-5 border border-primary-100 shadow-sm">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            Who We Are
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">
              Pixel Nudge
            </span>
          </h1>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            We are a results-driven digital agency helping businesses grow through
            strategy, creativity, and technology. Every pixel, every campaign — crafted with purpose.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            <div className="bg-white px-4 py-2 rounded-full border border-primary-100 text-gray-700 shadow-sm">
              Quality work
            </div>
            <div className="bg-white px-4 py-2 rounded-full border border-primary-100 text-gray-700 shadow-sm">
              We grow when you grow.
            </div>
            <div className="bg-white px-4 py-2 rounded-full border border-primary-100 text-gray-700 shadow-sm">
              Design. Build. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="py-16 md:py-20 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          {/* TEXT */}
          <div>
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 leading-tight">
              Our Story
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed">
              Pixel Nudge was founded with a simple goal — to help businesses
              grow in the digital world using smart strategies and modern
              technology. What started as a small team with big dreams has grown into a trusted partner for brands worldwide.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We combine SEO, marketing, and development to create powerful
              solutions that deliver measurable results. Our passion lies in turning complex challenges into elegant, growth-driven outcomes.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-primary-50 rounded-xl border border-primary-100">
                <div className="text-2xl font-extrabold text-primary-500">Modern</div>
                <div className="text-xs text-gray-500 mt-1 font-medium">Technologies</div>
              </div>
              <div className="text-center p-4 bg-primary-50 rounded-xl border border-primary-100">
                <div className="text-2xl font-extrabold text-primary-500">Innovative</div>
                <div className="text-xs text-gray-500 mt-1 font-medium">Solution</div>
              </div>
              <div className="text-center p-4 bg-primary-50 rounded-xl border border-primary-100">
                <div className="text-2xl font-extrabold text-primary-500">Performance</div>
                <div className="text-xs text-gray-500 mt-1 font-medium">Scalability</div>
              </div>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative group">
            <div className="absolute -inset-3 bg-gradient-to-br from-primary-200/50 to-primary-300/40 rounded-3xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-primary-50 to-primary-100/60 h-80 rounded-2xl flex items-center justify-center overflow-hidden border border-primary-100 shadow-lg">
              <img
                src={pixelnudgelogo}
                alt="Pixel Nudge Logo"
                className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white px-5 py-3 rounded-xl shadow-lg border border-gray-100 hidden md:block">
              <div className="text-xs text-gray-400">Est.</div>
              <div className="text-lg font-extrabold text-primary-500">2019</div>
            </div>
          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:bg-primary-500 group-hover:scale-110 transition-all duration-300">
              <span className="group-hover:grayscale group-hover:brightness-200 transition-all duration-300">🎯</span>
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900">Our Mission</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              To empower businesses with innovative digital solutions that drive measurable growth, deliver exceptional user experiences, and create lasting value for our clients and their customers.
            </p>
          </div>

          <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-8 rounded-2xl text-white shadow-sm hover:shadow-lg transition-all duration-300 group">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-all duration-300 backdrop-blur-sm">
              🔭
            </div>
            <h3 className="text-2xl font-extrabold">Our Vision</h3>
            <p className="mt-3 text-primary-100 leading-relaxed">
              To be the most trusted digital growth partner for ambitious brands, setting new standards in creativity, strategy, and technology — one nudge at a time.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-16 md:py-20 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-widest">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">Our Core Values</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              The principles that guide every decision, every project, and every relationship we build
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div
                key={i}
                className="group bg-white p-6 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className="w-16 h-16 mx-auto bg-primary-50 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:bg-primary-500 group-hover:scale-110 transition-all duration-300">
                  <span className="group-hover:grayscale group-hover:brightness-200 transition-all duration-300">{v.icon}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary-500 transition-colors duration-300">{v.title}</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE / MILESTONES */}
      <section className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">Milestones</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              A look back at the moments that shaped who we are today
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 relative">
            <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-primary-200 via-blue-400 to-primary-200" />

            {milestones.map((m, i) => (
              <div key={i} className="relative group">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-primary-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center">
                  <div className="w-14 h-14 mx-auto bg-primary-500 text-white rounded-full flex items-center justify-center font-extrabold text-sm mb-3 relative z-10 border-4 border-white shadow group-hover:scale-110 transition-transform duration-300">
                    {m.year}
                  </div>
                  <h3 className="font-bold text-gray-900">{m.title}</h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* WHY CHOOSE */}
      <WhyChoose />

      {/* CTA */}
      <section className="py-16 md:py-20 px-6 md:px-16 bg-gradient-to-br from-primary-500 to-primary-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary-400 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-700 rounded-full opacity-20 blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Let's Build Something Great Together
          </h2>
          <p className="mt-4 text-primary-100 text-lg max-w-lg mx-auto">
            Partner with us to take your business to the next level. We're excited to hear your story and help bring your vision to life.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/quote")}
              className="group bg-white text-primary-500 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              Get Started <span className="inline-block ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              Contact Us
            </button>
          </div>

          <div className="mt-8 flex justify-center items-center gap-6 text-primary-100 text-sm flex-wrap">
            <span>✓ Free consultation</span>
            <span>✓ Tailored solutions</span>
            <span>✓ Proven results</span>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
