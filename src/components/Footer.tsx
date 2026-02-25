const footerLinks = [
  { label: "Services", hash: "#services" },
  { label: "How We Work", hash: "#approach" },
  { label: "Contact", hash: "#contact" },
];

const Footer = () => (
  <footer className="border-t border-primary/40 bg-surface">
    <div className="container mx-auto px-4 md:px-8 py-16">
      <div className="flex flex-col items-center gap-8">
        <img
          alt="Nautilus"
          className="h-10 w-auto logo-light"
          src="/lovable-uploads/26b8e168-5c26-42af-990c-45f39ec53db2.svg"
        />

        <p className="text-sm text-muted-foreground text-center max-w-lg leading-relaxed">
          Nautilus is a boutique AI systems advisory helping growth-focused companies implement practical automation and decision intelligence.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.hash}
              href={link.hash}
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Follow on X" className="text-muted-foreground hover:text-primary transition-colors duration-200">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="Follow on LinkedIn" className="text-muted-foreground hover:text-primary transition-colors duration-200">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>

        <div className="section-divider w-full max-w-xs" />
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Nautilus Advisory. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
