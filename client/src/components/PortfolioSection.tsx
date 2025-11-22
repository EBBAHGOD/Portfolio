import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import mobileAppImage from '@assets/generated_images/mobile_app_dashboard_mockup.png';
import webAppImage from '@assets/generated_images/web_application_interface.png';
import automationImage from '@assets/generated_images/automation_workflow_diagram.png';

export default function PortfolioSection() {
  const projects = [
    {
      title: 'Mobile App Development',
      subtitle: 'E-Commerce Platform',
      image: mobileAppImage,
      accentColor: 'border-red-500/50',
    },
    {
      title: 'Web Application',
      subtitle: 'SaaS Dashboard',
      image: webAppImage,
      accentColor: 'border-red-600/50',
    },
    {
      title: 'Automation System',
      subtitle: 'Workflow Integration',
      image: automationImage,
      accentColor: 'border-red-700/50',
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-16">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              My Latest <span className="text-primary">Works</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary" data-testid="button-explore">
            Explore More Works →
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer group border-2 ${project.accentColor}`}
              data-testid={`card-project-${index}`}
            >
              <CardContent className="p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-foreground mb-1" data-testid={`text-project-title-${index}`}>
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{project.subtitle}</p>
                </div>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted/30 p-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-project-${index}`}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
