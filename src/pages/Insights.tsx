import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Why 80% of AI Projects Fail — And How to Be in the 20%",
    excerpt: "Most AI initiatives stall before reaching production. We reveal the strategic framework that separates successful deployments from expensive experiments.",
    date: "Feb 10, 2026",
    category: "AI Strategy",
  },
  {
    title: "The CEO's Guide to AI ROI in 2026",
    excerpt: "A practical framework for measuring and maximizing the return on your AI investments across the enterprise.",
    date: "Jan 28, 2026",
    category: "Business Intelligence",
  },
  {
    title: "From Data Chaos to Data-Driven: A Transformation Playbook",
    excerpt: "How leading enterprises are restructuring their data ecosystems to fuel AI-powered decision making.",
    date: "Jan 15, 2026",
    category: "Digital Transformation",
  },
  {
    title: "Predictive Analytics in Healthcare: Real-World Impact",
    excerpt: "Case studies showing how AI-driven predictive models are improving patient outcomes and reducing operational costs.",
    date: "Dec 20, 2025",
    category: "Healthcare",
  },
];

const Insights = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <PageWrapper>
      <section className="pt-32 pb-24 hero-gradient">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Thought leadership, case studies, and strategic perspectives from our advisory team.
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm transition-all duration-500 hover:border-glow/30 hover:box-glow cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs px-3 py-1 rounded-full border border-accent/30 text-accent">{post.category}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />{post.date}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors duration-300">{post.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                <span className="text-xs font-medium text-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Read More <ArrowRight className="w-3 h-3" />
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Insights;
