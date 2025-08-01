import { ExternalLink, Code, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProjectsSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-gradient-primary">
            Our Work in Action
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore our featured projects that showcase the perfect blend of innovative technology and creative excellence.
          </p>
        </div>

        {/* Featured Project */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="glass-card p-8 lg:p-12 rounded-2xl hover-lift hover-glow">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Project Info */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-accent font-semibold">Featured Project</span>
                </div>
                
                <h3 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-gradient-primary">
                  Suvastra
                </h3>
                
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  An intelligent fashion platform that bridges the gap between AI precision and creative style. This innovative platform exemplifies our mission to merge cutting-edge technology with human creativity, delivering personalized fashion experiences.
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm border border-primary/30">
                    AI & Machine Learning
                  </span>
                  <span className="px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm border border-secondary/30">
                    Web Development
                  </span>
                  <span className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm border border-accent/30">
                    Cloud Technology
                  </span>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="glow" 
                    size="lg"
                    className="group"
                    onClick={() => window.open('https://suvastra.cloud', '_blank')}
                  >
                    Visit Live Project
                    <ExternalLink className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={scrollToContact}
                  >
                    Learn More
                  </Button>
                </div>
              </div>

              {/* Project Visual */}
              <div className="relative group">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl border border-border/50 flex items-center justify-center relative overflow-hidden">
                  {/* Mockup placeholder */}
                  <div className="text-center">
                    <Code className="w-16 h-16 text-accent mb-4 mx-auto" />
                    <p className="text-muted-foreground">suvastra.cloud</p>
                    <p className="text-sm text-muted-foreground/70">AI Fashion Platform</p>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="glass" className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                      View Project
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {[].map((index) => (
            <div key={index} className="glass-card p-6 rounded-xl hover-lift">
              <div className="aspect-video bg-gradient-to-br from-muted/20 to-muted/40 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center">
                  <Code className="w-8 h-8 text-muted-foreground mb-2 mx-auto" />
                  <p className="text-sm text-muted-foreground">Coming Soon</p>
                </div>
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2">
                Exciting Project #{index}
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Another innovative solution in development. Stay tuned for updates!
              </p>
              <div className="flex items-center text-accent text-sm">
                <span>In Development</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio CTA */}
        <div className="text-center">
          <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-4 text-gradient-primary">
              Want to See Your Project Here?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's create something amazing together. Our portfolio is constantly growing with innovative projects across various industries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="gradient" 
                size="lg" 
                onClick={scrollToContact}
                className="group"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="glass" size="lg">
                View All Projects
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;