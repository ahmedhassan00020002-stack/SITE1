import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";

const services = [
  {
    title: "AI Workflow Automation",
    desc: "We eliminate repetitive manual processes and replace them with automated AI-powered workflows.",
    examples: ["Lead qualification systems", "Proposal generation", "CRM automation", "Reporting automation"],
  },
  {
    title: "Revenue Intelligence Systems",
    desc: "We implement AI systems that help teams make faster and smarter decisions.",
    examples: ["Predictive sales scoring", "Customer churn analysis", "Demand forecasting", "Marketing performance modeling"],
  },
  {
    title: "AI Implementation & Integration",
    desc: "From tool selection to deployment, we integrate AI into your actual operations.",
    examples: ["Stack evaluation", "API integrations", "Custom GPT workflows", "Internal AI assistants"],
  },
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" ref={ref as React.RefObject<HTMLElement>} className="py-28 md:py-36">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Actually Build</h2>
          <p className="text-muted-foreground max-w-xl">
            Outcome-driven AI systems. Not slide decks.
          </p>
        </motion.div>

        <div className="space-y-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-lg border border-border/50 bg-card/30 transition-colors duration-200 hover:border-primary/40"
            >
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-muted-foreground mb-5 text-sm leading-relaxed">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.examples.map((ex) => (
                  <span key={ex} className="text-xs px-3 py-1.5 rounded-md border border-border/50 text-muted-foreground">
                    {ex}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="section-divider mx-auto max-w-5xl mt-28" />
    </section>
  );
};

export default FeaturesSection;
