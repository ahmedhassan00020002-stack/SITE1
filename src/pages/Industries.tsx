import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { Building2, ShoppingCart, HeartPulse, Factory, Landmark, Radio } from "lucide-react";

const industries = [
  { icon: Building2, name: "Real Estate", desc: "AI-driven property valuation, smart building management, and predictive market analytics." },
  { icon: ShoppingCart, name: "Retail & E-commerce", desc: "Personalization engines, demand forecasting, and omnichannel optimization strategies." },
  { icon: HeartPulse, name: "Healthcare & Pharma", desc: "Clinical decision support, drug discovery acceleration, and operational efficiency." },
  { icon: Factory, name: "Manufacturing", desc: "Predictive maintenance, supply chain optimization, and quality control automation." },
  { icon: Landmark, name: "Financial Services", desc: "Risk modeling, fraud detection, algorithmic trading, and regulatory compliance." },
  { icon: Radio, name: "Telecommunications", desc: "Network optimization, churn prediction, and personalized service delivery." },
];

const Industries = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <PageWrapper>
      <section className="pt-32 pb-24 hero-gradient">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Industries</span> We Serve
            </h1>
            <p className="text-lg text-muted-foreground">
              Deep domain expertise across verticals that demand precision, intelligence, and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm transition-all duration-500 hover:border-glow/30 hover:box-glow hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/30 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-all duration-500">
                  <ind.icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-500" style={{ color: "hsl(213 100% 60%)" }} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{ind.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{ind.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Industries;
