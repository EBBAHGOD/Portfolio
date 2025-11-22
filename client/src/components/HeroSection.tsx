import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-foreground via-foreground to-card pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-8 animate-in fade-in duration-700">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-background leading-tight">
            <span className="text-primary">Crafting Apps, Automations,</span>
            <br />
            <span className="text-background">and Seamless User Experiences</span>
          </h1>

          <p className="text-xl sm:text-2xl text-background/80 max-w-3xl mx-auto font-medium">
            20+ Mobile Apps | 50+ Web Apps | 12+ Companies
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              variant="default"
              onClick={() => scrollToSection('portfolio')}
              className="text-lg px-8 group"
              data-testid="button-view-work"
            >
              View My Work
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="text-lg px-8 bg-background/10 backdrop-blur-sm text-background border-background/30 hover:bg-background/20"
              data-testid="button-contact"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
