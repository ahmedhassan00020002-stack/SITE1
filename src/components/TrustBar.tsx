import { motion } from "framer-motion";

const TrustBar = () => (
  <section className="py-12">
    <div className="section-divider mx-auto max-w-5xl" />
    <div className="container mx-auto px-4 md:px-8 pt-10">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-center text-sm text-muted-foreground tracking-wide"
      >
        Built for operators, founders, and performance-driven teams.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="flex flex-wrap justify-center gap-8 mt-6"
      >
        {["Case Studies", "Partner Logos", "Industry Focus"].map((item) => (
          <span
            key={item}
            className="text-xs uppercase tracking-widest text-muted-foreground/50 border border-border/50 px-4 py-2 rounded-md"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  </section>
);

export default TrustBar;
