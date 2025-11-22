import { Monitor, Smartphone, Box } from 'lucide-react';

export default function AboutSection() {
  const services = [
    { icon: Monitor, label: 'Website Design', count: '76 Projects' },
    { icon: Smartphone, label: 'Mobile App Design', count: '63 Projects' },
    { icon: Box, label: 'Brand Identity', count: '47 Projects' },
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            {services.map((service, index) => (
              <div key={index} className="flex items-start gap-6 group">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-1">{service.label}</h3>
                  <p className="text-muted-foreground">{service.count}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                What do I <span className="text-primary">help?</span>
              </h2>
              <div className="w-20 h-1 bg-primary rounded-full mb-6" />
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I will help you with finding a solution and solve your problems. We use process design to create digital products. Beside that also help their business.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We use process design to create digital products. Beside that also help their business.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="text-center p-6 bg-card rounded-lg border border-card-border">
                <div className="text-5xl font-bold text-primary mb-2" data-testid="text-projects">
                  285+
                </div>
                <div className="text-sm text-muted-foreground">Project Completed</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-card-border">
                <div className="text-5xl font-bold text-primary mb-2" data-testid="text-clients">
                  190+
                </div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
