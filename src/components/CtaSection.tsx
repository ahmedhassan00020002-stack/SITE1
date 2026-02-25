import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";

const CtaSection = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-28">
      <div className="section-divider mx-auto max-w-5xl mb-28" />
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="rounded-lg border border-border/50 bg-card/30 p-12 md:p-16 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Start With a Strategic Diagnostic Call
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto text-sm leading-relaxed">
            In 30 minutes, we identify your highest-leverage AI opportunity. No pitch. Just clarity.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center px-7 py-3.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm tracking-wide transition-colors duration-200 hover:bg-primary/85"
          >
            Schedule Strategy Session
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
