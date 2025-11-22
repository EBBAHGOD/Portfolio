import { Card, CardContent } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export default function ExperienceSection() {
  const experiences = [
    {
      role: 'Self-Employed, Brisbane',
      period: 'May 2016 - Oct 2021',
      title: 'Visual Designer',
      description: 'A visual designer dsigns for a variety of platoforms, may include internet and internet sites, games, movies, kiosks and wearbies. In short, they create the concepts.',
    },
    {
      role: 'New Man Services',
      period: 'Jan 17 - Now 2019',
      title: 'UI/UX Designer',
      description: 'Use tracking design to bridge marketing gaps. UI/UX software engineers work to craft interfaces that speak to users.',
    },
    {
      role: 'Global Solution',
      period: 'Feb 2015 - May 2016',
      title: 'Sr. Product Designer',
      description: 'East Product Photography Courses. Get a better photographer ideas. Create. Grow. Share. Full Access. Support 24/7.',
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            My Work <span className="text-primary">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-0 md:pl-20">
                <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" />

                <Card className="hover-elevate transition-all">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{exp.role}</p>
                        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                          <Briefcase className="w-5 h-5 text-primary" />
                          {exp.title}
                        </h3>
                      </div>
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full whitespace-nowrap">
                        {exp.period}
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
