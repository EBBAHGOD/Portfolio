export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-muted-foreground text-sm">
            <span style={{ fontFamily: 'Poppins, sans-serif', fontStyle: 'italic' }} className="font-bold text-foreground">
              Samuel Ebbah Boadi Junior
            </span>{' '}
            ©2025. All Rights Reserved
          </div>
          <div className="text-muted-foreground text-sm">
            Design by Samuel Ebbah
          </div>
        </div>
      </div>
    </footer>
  );
}
