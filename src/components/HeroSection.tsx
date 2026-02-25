import { motion } from "framer-motion";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
    <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-4xl pt-24">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
      >
        We Integrate AI Into Business Strategy — Where It Improves{" "}
        <span className="text-primary">Performance</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-4"
      >
        We design and implement real AI-driven workflows for growing companies — from automation to decision intelligence.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="text-sm text-muted-foreground/70 max-w-xl mb-10"
      >
        No hype. No abstract strategy decks. Only measurable systems built for execution.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center justify-center px-7 py-3.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm tracking-wide transition-colors duration-200 hover:bg-primary/85"
        >
          Book a Strategy Call
        </a>
        <a
          href="#approach"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#approach")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center justify-center px-7 py-3.5 rounded-md border border-primary/60 text-foreground font-medium text-sm tracking-wide transition-colors duration-200 hover:border-primary hover:text-primary"
        >
          See How We Work
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
