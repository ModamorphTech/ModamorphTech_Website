import { Globe, Palette, Bot, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: "Bring Your Business Online",
      description: "Launch your digital presence with beautifully crafted, conversion-focused websites tailored to your unique business goals and target audience.",
      features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Mobile-First"],
      color: "from-primary to-primary-light"
    },
    {
      icon: Palette,
      title: "Design Your Thoughts",
      description: "We transform your creative vision into immersive, user-centric web experiences that captivate and engage your customers.",
      features: ["UI/UX Design", "Brand Identity", "User Experience", "Visual Appeal"],
      color: "from-secondary to-secondary-light"
    },
    {
      icon: Bot,
      title: "AI-Powered Solutions",
      description: "Build intelligent, practical AI solutions that solve real-world problems and give your business a competitive edge in the digital marketplace.",
      features: ["Machine Learning", "Data Analytics", "Automation", "Smart Systems"],
      color: "from-accent to-accent-light"
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-gradient-primary">
            How We Transform Your Vision
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From concept to completion, we provide comprehensive digital solutions that drive growth and innovation for businesses of all sizes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group glass-card p-8 rounded-2xl hover-lift hover-glow relative overflow-hidden"
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              >
                {/* Card Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} p-3 mb-6 relative z-10`}>
                  <Icon className="w-full h-full text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl lg:text-2xl font-heading font-bold mb-4 text-foreground group-hover:text-gradient-primary transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 text-xs bg-background/50 text-muted-foreground rounded-full border border-border/50"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button
                    variant="ghost"
                    className="group/btn p-0 h-auto text-accent hover:text-accent-light"
                    onClick={scrollToContact}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 lg:mt-20">
          <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-4 text-gradient-primary">
              Ready to Get Started?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss your project and bring your vision to life with our expert team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="glow" size="lg" onClick={scrollToContact}>
                Start Your Project
              </Button>
              <Button variant="glass" size="lg">
                Free Consultation Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;