import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Scissors, Sparkles, Heart, Flower2 } from "lucide-react";

const categories = [
  {
    id: "hair",
    label: "💇‍♀️ Hair",
    icon: Scissors,
    services: [
      { name: "Haircut", price: "₹499" },
      { name: "Hair Spa", price: "₹1,299" },
      { name: "Hair Smoothening", price: "₹4,999" },
      { name: "Hair Coloring", price: "₹2,499" },
      { name: "Keratin Treatment", price: "₹5,999" },
    ],
  },
  {
    id: "makeup",
    label: "💄 Makeup",
    icon: Sparkles,
    services: [
      { name: "Party Makeup", price: "₹2,999" },
      { name: "Engagement Makeup", price: "₹4,999" },
      { name: "Bridal HD Makeup", price: "₹9,999" },
      { name: "Airbrush Bridal", price: "₹12,999" },
    ],
  },
  {
    id: "nails",
    label: "💅 Nails",
    icon: Heart,
    services: [
      { name: "Manicure", price: "₹799" },
      { name: "Pedicure", price: "₹999" },
      { name: "Nail Extensions", price: "₹1,999" },
      { name: "Gel Polish", price: "₹699" },
    ],
  },
  {
    id: "skin",
    label: "🌸 Skin & Facial",
    icon: Flower2,
    services: [
      { name: "Cleanup", price: "₹899" },
      { name: "Fruit Facial", price: "₹1,299" },
      { name: "Gold Facial", price: "₹1,999" },
      { name: "Hydra Facial", price: "₹3,999" },
    ],
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("hair");

  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-body font-medium text-primary tracking-widest uppercase text-base mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Our <span className="text-gradient-primary italic">Services</span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-6 py-3 rounded-full text-base font-semibold transition-all ${
                activeTab === cat.id
                  ? "gradient-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Service cards */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {activeCategory.services.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div>
                <h3 className="text-lg font-heading font-semibold mb-1">{service.name}</h3>
                <p className="text-2xl font-bold text-gradient-primary">{service.price}</p>
              </div>
              <a
                href="#booking"
                className="mt-4 border border-primary/30 text-primary text-center py-2.5 rounded-full text-base font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Book Now
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
