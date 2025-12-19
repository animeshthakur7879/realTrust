import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import heroImage from '@/assets/hero-building.jpg';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern luxury building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 animate-fade-in">
            Consultation, Design & Marketing
          </p>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
            Not Your Average
            <span className="block text-accent">Realtor</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
            We build exceptional software solutions that transform businesses. From car rental apps to cryptocurrency platforms, we bring your vision to life.
          </p>

          <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button variant="hero" size="xl" onClick={scrollToContact}>
              Get Started
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button variant="hero-outline" size="xl">
              <Play className="mr-2" size={20} />
              Watch Video
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-accent">250+</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Projects Completed</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-accent">50+</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Happy Clients</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-accent">15+</p>
              <p className="text-sm text-primary-foreground/70 mt-1">Awards Won</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
