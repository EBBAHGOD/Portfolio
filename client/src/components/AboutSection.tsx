import { Card } from '@/components/ui/card';
import { Code2, Smartphone, Zap } from 'lucide-react';
import profileImage from '@assets/generated_images/professional_developer_headshot.png';

export default function AboutSection() {
  const stats = [
    { icon: Smartphone, label: 'Mobile Apps', value: '20+' },
    { icon: Code2, label: 'Web Apps', value: '50+' },
    { icon: Zap, label: 'Companies', value: '12+' },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden border-4 border-primary">
              <img
                src={profileImage}
                alt="Samuel Ebbah"
                className="w-full h-full object-cover"
                data-testid="img-profile"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              About <span className="text-primary">Me</span>
            </h2>

            <div className="w-20 h-1 bg-primary rounded-full" />

            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-bio">
              I am a passionate Web and Mobile App Developer dedicated to creating innovative solutions that transform businesses. With expertise in modern web technologies, I specialize in building scalable applications that solve real-world problems.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey in development has led me to work with diverse companies across multiple industries, helping them automate workflows, build internal tools, and simplify complex processes. I'm skilled in WordPress, PowerApps, and cutting-edge web technologies.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat, index) => (
                <Card key={index} className="p-6 text-center hover-elevate transition-all">
                  <stat.icon className="w-8 h-8 mx-auto text-primary mb-3" />
                  <div className="text-3xl font-bold text-foreground" data-testid={`text-stat-${stat.label.toLowerCase().replace(' ', '-')}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
