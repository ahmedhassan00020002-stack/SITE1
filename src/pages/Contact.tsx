import PageWrapper from "@/components/PageWrapper";
import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Building, User, MessageSquare, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageWrapper>
      <section className="pt-32 pb-24 hero-gradient">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Let's discuss how AI can transform your business. Our team is ready to listen.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-2xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-12 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm"
            >
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <Send className="w-7 h-7" style={{ color: "hsl(213 100% 60%)" }} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Sent</h3>
              <p className="text-muted-foreground">Thank you for reaching out. We'll be in touch within 24 hours.</p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {[
                { name: "name" as const, label: "Name", icon: User, type: "text" },
                { name: "email" as const, label: "Email", icon: Mail, type: "email" },
                { name: "company" as const, label: "Company", icon: Building, type: "text" },
              ].map((field) => (
                <div key={field.name} className="relative group">
                  <field.icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors duration-300" />
                  <input
                    type={field.type}
                    placeholder={field.label}
                    required
                    value={form[field.name]}
                    onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 rounded-lg bg-card/60 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 focus:shadow-[0_0_20px_hsl(213_100%_60%/0.15)] transition-all duration-300"
                  />
                </div>
              ))}

              <div className="relative group">
                <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors duration-300" />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full pl-12 pr-4 py-4 rounded-lg bg-card/60 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 focus:shadow-[0_0_20px_hsl(213_100%_60%/0.15)] transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-lg bg-accent text-accent-foreground font-semibold tracking-wide transition-all duration-300 hover:shadow-[0_0_30px_hsl(213_100%_60%/0.4)]"
              >
                Send Message
              </button>
            </motion.form>
          )}
        </div>
      </section>
    </PageWrapper>
  );
};

export default Contact;
