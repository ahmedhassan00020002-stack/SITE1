import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/p.svg";

const navLinks = [
  { name: "Services", hash: "#services" },
  { name: "How We Work", hash: "#approach" },
  { name: "About", hash: "#founder" },
  { name: "Contact", hash: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveHash(hash);
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-glass-strong border-b border-border/50" : "bg-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
        <Link to="/" className="transition-opacity duration-200 opacity-90 hover:opacity-100">
          <img src={logo} alt="Nautilus" className="h-7 md:h-8 w-auto logo-light" />
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.hash}
              onClick={handleNav(link.hash)}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 ${activeHash === link.hash ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-foreground p-2">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-glass-strong border-b border-border/50 overflow-hidden">
            <div className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((link) => (
                <a key={link.name} href={link.hash} onClick={handleNav(link.hash)} className={`text-sm font-medium py-2 transition-colors duration-200 ${activeHash === link.hash ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
