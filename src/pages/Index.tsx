import PageWrapper from "@/components/PageWrapper";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import FeaturesSection from "@/components/FeaturesSection";

import CtaSection from "@/components/CtaSection";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { Search, Lightbulb, Wrench, Rocket, RefreshCw, Briefcase, Building2, ShoppingCart, Home, User, Mail, Building, MessageSquare, Send } from "lucide-react";
import { useState } from "react";


const industries = [
  { icon: Briefcase, name: "Professional Services Firms", desc: "Streamline operations, automate client workflows, and scale advisory capacity." },
  { icon: Rocket, name: "Growth-Stage Startups", desc: "Build AI-native operations from day one. Move fast with systems that scale." },
  { icon: ShoppingCart, name: "Ecommerce Operators", desc: "Optimize conversion, automate fulfillment decisions, and predict demand." },
  { icon: Home, name: "Real Estate Agencies", desc: "AI-driven lead scoring, automated valuations, and market intelligence." },
];

const steps = [
  { icon: Search, title: "Diagnose", desc: "We audit your workflows, bottlenecks, and decision gaps." },
  { icon: Lightbulb, title: "Design", desc: "We architect AI systems tailored to your revenue model." },
  { icon: Wrench, title: "Build", desc: "We implement and integrate directly into your stack." },
  { icon: Rocket, title: "Deploy", desc: "We train your team and operationalize usage." },
  { icon: RefreshCw, title: "Optimize", desc: "We refine systems based on real performance data." },
];

const IndustriesSection = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="industries" ref={ref as React.RefObject<HTMLElement>} className="py-28 md:py-36">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Who We Work With</h2>
          <p className="text-muted-foreground max-w-xl">Focused segments where we deliver the highest impact.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industries.map((ind, i) => (
            <motion.div key={ind.name} initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }} className="p-6 rounded-lg border border-border/50 bg-card/30 transition-colors duration-200 hover:border-primary/40">
              <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center mb-4">
                <ind.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{ind.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ApproachSection = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="approach" ref={ref as React.RefObject<HTMLElement>} className="py-28 md:py-36 section-gradient">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
          <p className="text-muted-foreground max-w-xl">A clear five-step process from diagnostic to deployed system.</p>
        </motion.div>
        <div className="space-y-8">
          {steps.map((step, i) => (
            <motion.div key={step.title} initial={{ opacity: 0, x: -15 }} animate={isVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex gap-5">
              <div className="w-10 h-10 rounded-md border border-border bg-card/50 flex items-center justify-center shrink-0">
                <step.icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Step {i + 1}</span>
                <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="founder" ref={ref as React.RefObject<HTMLElement>} className="py-28 md:py-36">
      <div className="section-divider mx-auto max-w-5xl mb-28" />
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Nautilus</h2>
          <p className="text-muted-foreground font-mono text-sm tracking-wide">Business Management Expertise × Applied AI Execution</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-6 max-w-3xl">
          <p className="text-sm text-foreground/90 leading-relaxed">
            Nautilus is a business performance advisory firm operating at the intersection of management strategy and applied artificial intelligence.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We work with leadership teams to identify where AI can materially improve financial and operational performance — not as experimentation, but as structured execution embedded directly into business workflows.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our team combines expertise in business management, operational optimization, and AI systems implementation. Strategy translates into measurable impact inside real operating environments.
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed font-medium border-l-2 border-primary/60 pl-6 py-1">
            Too many organizations approach AI as a tool acquisition exercise. We approach it as a performance lever.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const PhilosophySection = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-28 md:py-36 section-gradient">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Belief</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AI is not a trend. It is operational leverage. Companies that integrate it intelligently will outperform those who experiment passively.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const InsightsSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const posts = [
    { title: "Why Most AI Initiatives Fail Inside Companies", category: "AI Strategy" },
    { title: "From Prompting to Systems: The Real Shift", category: "Implementation" },
    { title: "The ROI Framework for AI Implementation", category: "Business Intelligence" },
  ];
  return (
    <section id="insights" ref={ref as React.RefObject<HTMLElement>} className="py-28 md:py-36">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Insights</h2>
          <p className="text-muted-foreground max-w-xl">Perspectives on building AI systems that actually work.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article key={post.title} initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }} className="p-6 rounded-lg border border-border/50 bg-card/30 transition-colors duration-200 hover:border-primary/40 cursor-pointer">
              <span className="text-xs text-muted-foreground/70 uppercase tracking-widest">{post.category}</span>
              <h3 className="text-base font-semibold mt-2 leading-snug">{post.title}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <section id="contact" className="py-28 md:py-36 section-gradient">
      <div className="container mx-auto px-4 md:px-8 max-w-2xl">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start With a Strategic Diagnostic Call</h2>
          <p className="text-muted-foreground">In 30 minutes, we identify your highest-leverage AI opportunity.</p>
        </div>
        {submitted ? (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-12 rounded-lg border border-border/50 bg-card/30">
            <div className="w-14 h-14 rounded-md bg-muted flex items-center justify-center mx-auto mb-4"><Send className="w-6 h-6 text-primary" /></div>
            <h3 className="text-xl font-bold mb-2">Message Sent</h3>
            <p className="text-sm text-muted-foreground">We'll be in touch within 24 hours.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { name: "name" as const, label: "Name", icon: User, type: "text" },
              { name: "email" as const, label: "Email", icon: Mail, type: "email" },
              { name: "company" as const, label: "Company", icon: Building, type: "text" },
            ].map((field) => (
              <div key={field.name} className="relative">
                <field.icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type={field.type} placeholder={field.label} required value={form[field.name]} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="w-full pl-12 pr-4 py-3.5 rounded-md bg-card/60 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-muted-foreground transition-all duration-300 text-sm" />
              </div>
            ))}
            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-muted-foreground" />
              <textarea placeholder="Tell us about your challenge" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full pl-12 pr-4 py-3.5 rounded-md bg-card/60 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-muted-foreground transition-all duration-300 resize-none text-sm" />
            </div>
            <button type="submit" className="w-full py-3.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm tracking-wide transition-colors duration-200 hover:bg-primary/85">
              Schedule Strategy Session
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

const Index = () => (
  <PageWrapper>
    <HeroSection />
    <TrustBar />
    <FeaturesSection />
    
    <IndustriesSection />
    <ApproachSection />
    <AboutSection />
    <PhilosophySection />
    <InsightsSection />
    <CtaSection />
    <ContactSection />
  </PageWrapper>
);

export default Index;
