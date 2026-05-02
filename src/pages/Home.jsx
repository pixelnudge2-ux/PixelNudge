import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import WhyChoose from "../components/WhyChoose";
import CraftingSuccess from "../components/CraftingSuccess";

const services = [
  "SEO",
  "Digital Marketing",
  "Web Development",
  "Custom Software Development",
  "Social Media Optimization",
  "Conversion Rate Optimization",
];

const Home = () => {
  return (
    <>
      <Hero />
      <WhyChoose />
      <CraftingSuccess />

      {/* SERVICES SECTION */}
      <section className="bg-primary-50 py-16 px-6 md:px-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Services
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} title={service} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;