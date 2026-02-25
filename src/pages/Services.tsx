import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { Brain, BarChart3, Cpu, Palette, TrendingUp, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Strategy & Roadmaps",
    desc: "We build enterprise-grade AI strategies that align with your business goals, market position, and operational reality.",
    features: ["AI Maturity Assessment", "Technology Selection", "ROI Forecasting", "Implementation Roadmap"],
  },
  {
    icon: BarChart3,
    title: "Business Diagnostics & Growth Analysis",
    desc: "Our diagnostic frameworks identify hidden bottlenecks, revenue leaks, and untapped growth opportunities.",
    features: ["Revenue Diagnostics", "Process Optimization", "Market Gap Analysis", "Growth Strategy"],
  },
  {
    icon: Cpu,
    title: "AI Implementation & Integration",
    desc: "End-to-end deployment of AI and ML solutions, seamlessly integrated into your existing technology stack.",
    features: ["Custom AI Models", "System Integration", "Data Pipeline Design", "Performance Monitoring"],
  },
  {
    icon: Palette,
    title: "Digital & Brand Transformation",
    desc: "Reimagine your brand for the digital age with data-driven strategies and compelling digital experiences.",
    features: ["Digital Strategy", "Brand Positioning", "UX Optimization", "Content Intelligence"],
  },
  {
    icon: TrendingUp,
    title: "Performance Intelligence",
    desc: "Real-time dashboards, predictive analytics, and actionable KPIs to track, measure, and continuously optimize.",
    features: ["Custom Dashboards", "Predictive Analytics", "KPI Frameworks", "Continuous Optimization"],
  },
];

const Services = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <PageWrapper>
      <section className="pt-32 pb-24 hero-gradient">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive AI and business advisory solutions designed to deliver measurable, sustainable results.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="py-20">
        <div className="container mx-auto px-4 md:px-8 space-y-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-8 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm transition-all duration-500 hover:border-glow/30 hover:box-glow"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-14 h-14 rounded-lg bg-primary/30 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors duration-500">
                  <s.icon className="w-7 h-7" style={{ color: "hsl(213 100% 60%)" }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-muted-foreground mb-4">{s.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.features.map((f) => (
                      <span key={f} className="text-xs px-3 py-1 rounded-full border border-border/50 text-muted-foreground">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors duration-300 self-center shrink-0 opacity-0 group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
};

export default Services;
