import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Code2, Smartphone, Workflow, Code, Settings } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Building responsive, scalable web applications using modern frameworks and best practices.',
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Creating intuitive mobile experiences for iOS and Android platforms that users love.',
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Streamlining business processes with intelligent automation solutions to save time and reduce errors.',
    },
    {
      icon: Code,
      title: 'WordPress Development',
      description: 'Custom WordPress solutions, themes, and plugins tailored to your specific needs.',
    },
    {
      icon: Settings,
      title: 'PowerApps Solutions',
      description: 'Developing custom business applications using Microsoft PowerApps for enterprise clients.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            My <span className="text-primary">Services</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive development solutions to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover-elevate active-elevate-2 transition-all cursor-pointer group"
              data-testid={`card-service-${index}`}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
