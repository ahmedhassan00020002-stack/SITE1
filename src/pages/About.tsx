import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";

const About = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <PageWrapper>
      <section className="pt-32 pb-24 hero-gradient">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About <span className="gradient-text">Nautilus</span>
            </h1>
            <p className="text-lg text-muted-foreground font-mono tracking-wide">
              Business Management Expertise × Applied AI Execution
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="space-y-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <p className="text-foreground/90 leading-relaxed">
                Nautilus is a business performance advisory firm operating at the intersection of management strategy and applied artificial intelligence.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We work with leadership teams to identify where AI can materially improve financial and operational performance — not as experimentation, but as structured execution embedded directly into business workflows.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team combines expertise in business management, operational optimization, and AI systems implementation. This integrated structure ensures that strategy translates into measurable impact inside real operating environments.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border-l-2 border-border pl-8 py-2"
            >
              <p className="text-foreground/90 leading-relaxed">
                Too many organizations approach AI as a tool acquisition exercise. We approach it as a performance lever.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-muted-foreground leading-relaxed">
                Every engagement begins with a business diagnostic — analyzing revenue mechanics, cost structures, workflow bottlenecks, and decision gaps. AI is implemented only where it creates structural advantage and measurable return.
              </p>

              <div className="pt-4">
                <p className="text-sm font-mono text-muted-foreground/70 uppercase tracking-widest mb-6">Our Mandate</p>
                <ul className="space-y-3">
                  {[
                    "Improve operational efficiency",
                    "Strengthen revenue performance",
                    "Increase decision precision",
                    "Build scalable execution systems",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-foreground/80">
                      <span className="w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-8 border-t border-border/50"
            >
              <p className="text-foreground/90 leading-relaxed">
                AI is not the product.
              </p>
              <p className="text-foreground font-semibold text-lg mt-1">
                Performance is.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default About;
