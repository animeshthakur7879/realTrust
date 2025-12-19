import { Shield, Zap, Users, Award } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: "Trusted & Reliable",
    description: "We deliver on our promises with quality-first approach and transparent communication.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Agile development process ensures your project is delivered on time, every time.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our experienced developers and designers bring years of industry expertise.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for excellence in software development and innovative solutions.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Why Choose Us?
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            We Deliver Excellence
          </h2>
          <p className="text-muted-foreground text-lg">
            Partner with us for cutting-edge software solutions that drive your business forward.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
