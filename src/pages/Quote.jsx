const Quote = () => {
  const features = [
    { icon: "⚡", title: "Quick Response", desc: "We respond within 24 hours" },
    { icon: "🎯", title: "Tailored Strategy", desc: "Custom solutions for your goals" },
    { icon: "💯", title: "No Commitment", desc: "Free consultation, zero obligation" },
  ];

  return (
    <div className="bg-gradient-to-br from-white via-primary-50/30 to-white min-h-screen relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full opacity-30 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-200 rounded-full opacity-20 blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="relative z-10 px-6 md:px-16 py-16 md:py-20">

        {/* HEADING */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white text-primary-500 text-sm font-medium px-4 py-1.5 rounded-full mb-5 border border-primary-100 shadow-sm">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            Let's Work Together
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
            Get a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">
              Free Quote
            </span>
          </h1>

          <p className="mt-5 text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Tell us about your requirements and our team will get in touch with you.
            At Pixel Nudge, we focus on delivering data-driven digital solutions
            that help your business grow and scale efficiently.
          </p>

          {/* Feature highlights */}
          <div className="mt-8 grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {features.map((f, i) => (
              <div key={i} className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-primary-100/50 shadow-sm">
                <div className="text-2xl mb-1">{f.icon}</div>
                <div className="font-bold text-gray-900 text-sm">{f.title}</div>
                <div className="text-gray-500 text-xs mt-1">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT - 2 column layout */}
        <div className="max-w-6xl mx-auto mt-12 grid lg:grid-cols-5 gap-8">

          {/* LEFT - INFO SIDEBAR */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* What happens next card */}
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-7 rounded-2xl text-white shadow-lg shadow-primary-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary-400 rounded-full opacity-30 blur-2xl -translate-y-1/2 translate-x-1/2" />
              
              <h3 className="text-xl font-extrabold relative z-10">What Happens Next?</h3>
              <p className="text-primary-100 text-sm mt-2 relative z-10">After you submit, here's what to expect:</p>
              
              <div className="mt-5 space-y-3 relative z-10">
                {[
                  { num: "1", text: "We review your request within 24 hours" },
                  { num: "2", text: "Our team reaches out to discuss your goals" },
                  { num: "3", text: "You receive a tailored proposal & quote" },
                ].map((step, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-7 h-7 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {step.num}
                    </div>
                    <p className="text-primary-50 text-sm leading-relaxed pt-0.5">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct contact */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900">Prefer Direct Contact?</h3>
              <p className="text-gray-500 text-sm mt-2">Reach out to us directly through these channels:</p>
              
              <a href="mailto:pixel.nudge2@gmail.com" className="mt-4 flex items-center gap-3 p-3 bg-primary-50 rounded-xl border border-primary-100 hover:bg-primary-100 transition-colors duration-300 group">
                <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  ✉️
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-gray-500">Email us at</div>
                  <div className="text-primary-500 font-semibold text-sm truncate group-hover:text-primary-600">pixel.nudge2@gmail.com</div>
                </div>
              </a>

              <div className="mt-3 flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  ⏱
                </div>
                <div>
                  <div className="text-xs text-gray-500">Response time</div>
                  <div className="text-gray-900 font-semibold text-sm">Within 24 hours</div>
                </div>
              </div>
            </div>

            {/* Trust badge */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="flex justify-center text-yellow-400 text-lg">★★★★★</div>
              <p className="text-gray-900 font-semibold text-sm mt-1">Trusted by 150+ Clients</p>
              <p className="text-gray-500 text-xs mt-1">Rated 5.0 for quality & results</p>
            </div>
          </div>

          {/* RIGHT - FORM */}
          <div className="lg:col-span-3">
            <form
              action="https://formspree.io/f/xqenawng"
              method="POST"
              className="bg-white p-8 md:p-10 rounded-2xl space-y-5 shadow-xl shadow-primary-500/5 border border-gray-100 relative overflow-hidden"
            >
              {/* Form header accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-primary-500 to-primary-600" />

              <div className="mb-2">
                <h2 className="text-2xl font-extrabold text-gray-900">Project Details</h2>
                <p className="text-gray-500 text-sm mt-1">Fill out the form below — it only takes a minute</p>
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address <span className="text-primary-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">✉</div>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* PHONE */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number <span className="text-primary-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">📞</div>
                  <input
                    type="text"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* SERVICE */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Service Needed <span className="text-primary-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🎯</div>
                  <select
                    name="service"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all duration-300 appearance-none cursor-pointer"
                  >
                    <option value="">Select a service</option>
                    <option>SEO</option>
                    <option>Digital Marketing</option>
                    <option>Custom Software Development</option>
                    <option>Meta Ads</option>
                    <option>PPC Advertising</option>
                    <option>Social Media Management</option>
                    <option>Content Creation</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">▼</div>
                </div>
              </div>

              {/* DAY */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preferred Day to Discuss <span className="text-primary-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">📅</div>
                  <input
                    type="text"
                    name="day"
                    placeholder="e.g. Monday, Tuesday..."
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="group w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300 hover:-translate-y-0.5 mt-2"
              >
                Submit Request
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>

              <p className="text-center text-xs text-gray-400 pt-2">
                🔒 Your information is safe with us and will never be shared
              </p>
            </form>
          </div>
        </div>

        {/* BOTTOM TRUST STRIP */}
        <div className="max-w-6xl mx-auto mt-16 pt-10 border-t border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-extrabold text-primary-500">150+</div>
              <div className="text-gray-500 text-sm mt-1">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-primary-500">98%</div>
              <div className="text-gray-500 text-sm mt-1">Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-primary-500">24h</div>
              <div className="text-gray-500 text-sm mt-1">Response Time</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-primary-500">5+</div>
              <div className="text-gray-500 text-sm mt-1">Years Experience</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Quote;
