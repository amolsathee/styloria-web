import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, Clock, User, CheckCircle } from "lucide-react";

const allServices = [
  "Haircut", "Hair Spa", "Hair Smoothening", "Hair Coloring", "Keratin Treatment",
  "Party Makeup", "Engagement Makeup", "Bridal HD Makeup", "Airbrush Bridal",
  "Manicure", "Pedicure", "Nail Extensions", "Gel Polish",
  "Cleanup", "Fruit Facial", "Gold Facial", "Hydra Facial",
];

const beauticians = ["Any Available", "Pooja", "Sonali"];

const BookingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="section-padding" ref={ref}>
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-body font-medium text-primary tracking-widest uppercase text-base mb-3">Schedule Visit</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Book Your <span className="text-gradient-primary italic">Appointment</span>
          </h2>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-3xl p-12 text-center"
          >
            <CheckCircle size={64} className="text-primary mx-auto mb-6" />
            <h3 className="text-2xl font-heading font-bold mb-3">Booking Confirmed!</h3>
            <p className="text-muted-foreground">
              We'll send you a confirmation via SMS & email shortly. See you at Styloria! 💕
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 gradient-primary text-primary-foreground px-8 py-3 rounded-full font-semibold"
            >
              Book Another
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-3xl p-8 md:p-10 space-y-6"
          >
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Phone</label>
                <input
                  required
                  type="tel"
                  placeholder="+91 90114 93241"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                />
              </div>
            </div>

            {/* Service */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">Select Service</label>
              <select
                required
                className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary/30 outline-none transition-all appearance-none"
              >
                <option value="">Choose a service</option>
                {allServices.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    required
                    type="date"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Time</label>
                <div className="relative">
                  <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    required
                    type="time"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Beautician */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">Choose Beautician</label>
              <select className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary/30 outline-none transition-all appearance-none">
                {beauticians.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full gradient-primary text-primary-foreground py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/30"
            >
              Confirm Booking
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
};

export default BookingSection;
