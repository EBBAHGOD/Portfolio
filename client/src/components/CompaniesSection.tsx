import { Card } from '@/components/ui/card';

export default function CompaniesSection() {
  const companies = [
    'Company A',
    'Company B',
    'Company C',
    'Company D',
    'Company E',
    'Company F',
    'Company G',
    'Company H',
    'Company I',
    'Company J',
    'Company K',
    'Company L',
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Companies I've <span className="text-primary">Worked With</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by leading organizations across diverse industries
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {companies.map((company, index) => (
            <Card
              key={index}
              className="p-8 flex items-center justify-center hover-elevate transition-all cursor-pointer group"
              data-testid={`card-company-${index}`}
            >
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3 mx-auto group-hover:bg-primary/10 transition-colors">
                  <span className="text-2xl font-bold text-primary">
                    {company.charAt(company.length - 1)}
                  </span>
                </div>
                <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {company}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
