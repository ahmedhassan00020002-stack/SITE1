import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";

const cases = [
  {
    result: "60% reduction",
    context: "in manual sales qualification time through AI-based scoring.",
  },
  {
    result: "25+ hours/month saved",
    context: "with an automated reporting system replacing manual data pulls.",
  },
  {
    result: "18% conversion lift",
    context: "using predictive segmentation for campaign targeting.",
  },
];

const MetricsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 section-gradient">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Implementation Results</h2>
          <p className="text-muted-foreground max-w-xl">
            Real outcomes from recent client engagements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-lg border border-border/50 bg-card/30"
            >
              <p className="text-2xl font-bold mb-3">{c.result}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.context}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
