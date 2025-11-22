import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, label: 'GitHub', url: '#' },
    { icon: Linkedin, label: 'LinkedIn', url: '#' },
    { icon: Twitter, label: 'Twitter', url: '#' },
  ];

  return (
    <footer className="bg-foreground border-t border-background/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-background/70 text-sm">
            © {currentYear} Samuel Ebbah. All rights reserved.
          </div>

          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className="w-10 h-10 rounded-md bg-background/10 hover:bg-primary/20 border border-background/20 flex items-center justify-center transition-all hover-elevate active-elevate-2"
                aria-label={social.label}
                data-testid={`link-footer-${social.label.toLowerCase()}`}
              >
                <social.icon className="w-4 h-4 text-background" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
