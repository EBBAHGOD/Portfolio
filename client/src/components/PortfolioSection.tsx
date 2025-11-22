import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import mobileAppImage from '@assets/generated_images/mobile_app_dashboard_mockup.png';
import webAppImage from '@assets/generated_images/web_application_interface.png';
import automationImage from '@assets/generated_images/automation_workflow_diagram.png';
import wordpressImage from '@assets/generated_images/wordpress_development_interface.png';
import powerappsImage from '@assets/generated_images/powerapps_builder_interface.png';

export default function PortfolioSection() {
  const projects = [
    {
      title: 'E-Commerce Mobile App',
      description: 'Full-featured shopping app with real-time inventory and payment integration',
      image: mobileAppImage,
      tags: ['React Native', 'Node.js', 'Stripe'],
    },
    {
      title: 'Enterprise Dashboard',
      description: 'Analytics platform for business intelligence and data visualization',
      image: webAppImage,
      tags: ['React', 'TypeScript', 'Charts'],
    },
    {
      title: 'Workflow Automation System',
      description: 'Automated business process management with integration capabilities',
      image: automationImage,
      tags: ['Automation', 'API', 'Webhooks'],
    },
    {
      title: 'Corporate WordPress Site',
      description: 'Custom theme and plugin development for enterprise client',
      image: wordpressImage,
      tags: ['WordPress', 'PHP', 'Custom Theme'],
    },
    {
      title: 'PowerApps CRM Solution',
      description: 'Customer relationship management system built on Microsoft PowerApps',
      image: powerappsImage,
      tags: ['PowerApps', 'Dataverse', 'Power Automate'],
    },
    {
      title: 'SaaS Web Application',
      description: 'Multi-tenant platform with subscription management and analytics',
      image: webAppImage,
      tags: ['React', 'PostgreSQL', 'AWS'],
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            My <span className="text-primary">Portfolio</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing some of my recent projects and client work
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer group"
              data-testid={`card-project-${index}`}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`img-project-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-background text-sm">View Project Details</p>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground" data-testid={`text-project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
