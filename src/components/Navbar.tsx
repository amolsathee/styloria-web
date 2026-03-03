import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.svg";

const navLinks = [
  { label: "Home", href: "/#home", isHash: true },
  { label: "Services", href: "/#services", isHash: true },
  { label: "Bridal", href: "/#bridal", isHash: true },
  { label: "Gallery", href: "/gallery", isHash: false },
  { label: "Offers", href: "/offers", isHash: false },
  { label: "Contact", href: "/#contact", isHash: true },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Styloria" className="h-10 md:h-14 w-auto" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.isHash ? (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-body font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className="text-base font-body font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
          <a
            href="#booking"
            className="gradient-primary text-primary-foreground px-6 py-2.5 rounded-full text-base font-semibold hover:opacity-90 transition-opacity"
          >
            Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((link) =>
                link.isHash ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="py-3 px-4 rounded-lg text-foreground/70 hover:bg-secondary hover:text-primary transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="py-3 px-4 rounded-lg text-foreground/70 hover:bg-secondary hover:text-primary transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="gradient-primary text-primary-foreground px-6 py-3 rounded-full text-center font-semibold mt-2"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
