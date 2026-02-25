import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { Search, Lightbulb, ListOrdered, Rocket, RefreshCw } from "lucide-react";

const steps = [
  { icon: Search, title: "Diagnose", desc: "Comprehensive analysis of your current operations, technology stack, and market position." },
  { icon: Lightbulb, title: "Identify", desc: "Uncover high-impact opportunities where AI can deliver transformative business value." },
  { icon: ListOrdered, title: "Prioritize", desc: "Rank initiatives by ROI potential, feasibility, and strategic alignment." },
  { icon: Rocket, title: "Implement", desc: "Deploy solutions with precision engineering, change management, and stakeholder alignment." },
  { icon: RefreshCw, title: "Optimize", desc: "Continuous measurement, iteration, and scaling for sustained performance gains." },
];

const Approach = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <PageWrapper>
      <section className="pt-32 pb-24 hero-gradient">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Approach</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              A proven five-stage methodology that transforms complexity into clarity and strategy into results.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border/50" />

            <div className="space-y-12">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative flex gap-6 pl-2"
                >
                  {/* Node */}
                  <div className="relative z-10 w-10 h-10 rounded-full border-2 border-glow/40 bg-background flex items-center justify-center shrink-0">
                    <step.icon className="w-4 h-4" style={{ color: "hsl(213 100% 60%)" }} />
                  </div>
                  <div className="pb-2">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-accent tracking-widest uppercase">Step {i + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Approach;
