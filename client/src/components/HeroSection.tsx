import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import profileImage from '@assets/generated_images/professional_developer_headshot.png';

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
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-4">
                Hey There,
                <br />
                I'm <span className="text-primary">Samuel</span>
              </h1>
              <div className="w-24 h-1 bg-primary rounded-full mb-6" />
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed">
              I design beautifully simple things. And I love what I do.
            </p>

            <p className="text-lg text-muted-foreground" data-testid="text-email">
              samuel.ebbah@example.com
            </p>

            <div className="pt-6">
              <div className="inline-block">
                <div className="text-6xl font-bold text-foreground mb-2" data-testid="text-years">
                  10+
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">
                  Years Experience
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <svg
                className="absolute -left-8 -top-8 w-[120%] h-[120%] -z-10"
                viewBox="0 0 400 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M50 250 Q 100 150, 200 200 T 350 250"
                  stroke="hsl(var(--primary))"
                  strokeWidth="40"
                  strokeLinecap="round"
                  opacity="0.2"
                />
                <path
                  d="M80 300 Q 150 250, 220 280 T 320 320"
                  stroke="hsl(var(--primary))"
                  strokeWidth="35"
                  strokeLinecap="round"
                  opacity="0.15"
                />
              </svg>
              
              <div className="aspect-square rounded-full overflow-hidden border-8 border-primary relative">
                <img
                  src={profileImage}
                  alt="Samuel Ebbah"
                  className="w-full h-full object-cover"
                  data-testid="img-profile"
                />
              </div>
            </div>

            <div className="absolute -bottom-8 -right-8 bg-card p-6 rounded-lg border-2 border-primary shadow-lg">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                  </svg>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                  IDF Certified
                </p>
                <p className="text-sm font-semibold text-foreground">
                  Professional UI/UX Designer
                </p>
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
