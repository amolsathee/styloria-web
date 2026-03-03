import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Gem, Gift, Percent, Users } from "lucide-react";

const offers = [
  {
    icon: Gem,
    title: "Monthly Glow Membership",
    price: "₹1,999/mo",
    desc: "1 Facial + 1 Hair Spa + 10% off all services",
  },
  {
    icon: Gift,
    title: "Bridal Membership",
    price: "₹9,999",
    desc: "Complete pre-bridal care package over 3 months",
  },
  {
    icon: Percent,
    title: "First Visit Offer",
    price: "20% OFF",
    desc: "Flat 20% discount on your first appointment",
  },
  {
    icon: Users,
    title: "Refer & Earn",
    price: "₹500 OFF",
    desc: "Get ₹500 off for every friend you refer",
  },
];

const MembershipSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="membership" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="font-body font-medium text-primary tracking-widest uppercase text-base mb-3">Exclusive</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Membership & <span className="text-gradient-primary italic">Offers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="glass-card rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all group"
            >
              <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                <offer.icon className="text-primary-foreground" size={24} />
              </div>
              <h3 className="text-lg font-heading font-semibold mb-1">{offer.title}</h3>
              <p className="text-2xl font-bold text-gradient-primary mb-3">{offer.price}</p>
              <p className="text-sm text-muted-foreground">{offer.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
