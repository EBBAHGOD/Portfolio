import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Github, Linkedin, Twitter, Mail, Loader } from 'lucide-react';

export default function ContactSection() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');

 const [isLoading, setIsLoading] = useState(false);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error('Failed to send email');
    }

    toast({
      title: 'Message Sent!',
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setEmail('');
  } catch (error) {
    toast({
      title: 'Error',
      description: 'Failed to send message. Please try again.',
      variant: 'destructive',
    });
  } finally {
    setIsLoading(false);
  }
};

  const socialLinks = [
    { icon: Github, label: 'GitHub', url: '' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/samuel-ebbah/' },
    { icon: Twitter, label: 'Twitter', url: '#' },
  ];

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
          Let's make something
          <br />
          <span className="text-primary">amazing togthether.</span>
        </h2>
        <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-8" />

        <p className="text-lg text-muted-foreground mb-12">
          Start by <span className="text-primary font-semibold">saying hi</span>
        </p>

        <Card className="max-w-md mx-auto mb-12">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="flex gap-2">
  <Input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your email"
    required
    disabled={isLoading}
    className="flex-1"
    data-testid="input-email"
  />
  <Button 
    type="submit" 
    variant="default" 
    disabled={isLoading}
    data-testid="button-submit"
  >
    {isLoading ? (
      <Loader className="w-4 h-4 animate-spin" />
    ) : (
      <Mail className="w-4 h-4" />
    )}
  </Button>
</form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Information</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Anaji, Takoradi</p>
              <p data-testid="text-phone">+233 (059) 910 6577</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="w-10 h-10 rounded-full bg-card hover:bg-primary/20 border border-border flex items-center justify-center transition-all hover-elevate active-elevate-2"
                  aria-label={social.label}
                  data-testid={`link-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4 text-foreground" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
