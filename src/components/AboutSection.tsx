import { Target, Eye, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: "Our Motivation",
      content: "At Modamorph Tech, we believe every innovative idea deserves a powerful digital identity. Our motivation stems from empowering entrepreneurs and startups to grow by giving their creative thoughts a professional platform that drives results."
    },
    {
      icon: Eye,
      title: "Our Vision",
      content: "We aim to revolutionize industries through scalable AI technologies while making comprehensive web transformation accessible and affordable for every business, regardless of size."
    },
    {
      icon: Users,
      title: "Our Approach",
      content: "We don't believe in one-size-fits-all solutions. Every project we undertake is custom-built from the ground up, tailored to your unique vision, market positioning, and specific business objectives."
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl transform -translate-y-1/2"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform -translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-gradient-primary">
            Our Story & Vision
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Driven by innovation and powered by expertise, we're here to transform your digital dreams into reality.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="text-center group"
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              >
                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl lg:text-2xl font-heading font-bold mb-4 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.content}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="glass-card p-8 lg:p-12 rounded-2xl mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient-accent mb-2">50+</div>
              <div className="text-sm lg:text-base text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient-accent mb-2">100%</div>
              <div className="text-sm lg:text-base text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient-accent mb-2">24/7</div>
              <div className="text-sm lg:text-base text-muted-foreground">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient-accent mb-2">2+</div>
              <div className="text-sm lg:text-base text-muted-foreground">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="glass-card p-8 lg:p-12 rounded-2xl">
            <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-6 text-gradient-primary">
              Empowering Innovation Through Technology
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We're not just developers and designers – we're digital architects who understand that behind every great business is a story waiting to be told. Our mission is to bridge the gap between your vision and the digital world, creating solutions that not only look stunning but deliver real business value.
            </p>
            <Button 
              variant="gradient" 
              size="lg" 
              onClick={scrollToContact}
              className="group"
            >
              Start Your Journey With Us
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;