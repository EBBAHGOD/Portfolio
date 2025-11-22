import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import profileImage from '@assets/generated_images/professional_developer_headshot.png';
import { BrushstrokeDecoration } from './BrushstrokeDecoration';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-background pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <Badge variant="outline" className="mb-6 border-primary/50 text-primary">
                10+ Years Experience
              </Badge>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
                Crafting Apps, Automations, and{' '}
                <span className="text-primary">Seamless User Experiences</span>
              </h1>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Full-stack developer specializing in mobile and web applications with a passion for creating intuitive, high-performance solutions.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-6">
              <div>
                <div className="text-5xl font-bold text-foreground mb-2" data-testid="text-projects">
                  285+
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">
                  Projects
                </div>
              </div>
              <div>
                <div className="text-5xl font-bold text-foreground mb-2" data-testid="text-clients">
                  190+
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">
                  Clients
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-[400px] h-[400px]">
              <BrushstrokeDecoration />
              <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-8 border-primary shadow-2xl">
                <img
                  src={profileImage}
                  alt="Samuel Ebbah"
                  className="w-full h-full object-cover"
                  data-testid="img-profile"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-12 lg:mt-16">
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
            className="text-lg px-8"
            data-testid="button-contact"
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
}
