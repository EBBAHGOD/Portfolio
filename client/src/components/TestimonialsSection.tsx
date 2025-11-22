import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'John Almandine',
      role: 'CEO, TechCorp',
      content: 'I enjoyed working with Samuel. He is very talented and professional designer. I recommend him for any web design project.',
      avatar: '',
      initials: 'JA',
    },
    {
      name: 'Natasha Romanoff',
      role: 'Product Manager',
      content: 'Outstanding work! Samuel delivered exactly what we needed and exceeded our expectations. His attention to detail is remarkable.',
      avatar: '',
      initials: 'NR',
    },
    {
      name: 'Sarah Johnson',
      role: 'Startup Founder',
      content: 'Working with Samuel was a game-changer for our business. He transformed our ideas into beautiful, functional applications.',
      avatar: '',
      initials: 'SJ',
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            People talk <span className="text-primary">about us</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I got a job that helps me learn. And with good people. That
            's already everything I could have asked for.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative hover-elevate transition-all">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
