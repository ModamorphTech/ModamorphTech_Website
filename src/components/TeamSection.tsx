import { Mail, Linkedin, Instagram, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TeamSection = () => {
  const team = [
    {
      name: "Prashant Singh",
      role: "Co-Founder & Director",
      email: "prashantsingh2277@gmail.com",
      linkedin: "https://www.linkedin.com/in/prashant-singh-118604230/",
      instagram: "@prashant_singh_8084",
      bio: "Visionary leader with expertise in AI technologies and digital transformation. Passionate about bringing innovative ideas to life."
    },
    {
      name: "Kanhaiya Jha",
      role: "Co-Founder & Director", 
      email: "knj9304@gmail.com",
      linkedin: "https://www.linkedin.com/in/kanhaiya-jha-b86491244/",
      instagram: "@kn77.97",
      bio: "Technical expert specializing in web development and user experience design. Committed to delivering exceptional digital solutions."
    }
  ];

  return (
    <section id="team" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-gradient-primary">
            Meet Our Leadership Team
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The visionary minds behind Modamorph Tech, dedicated to transforming your digital dreams into reality.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto mb-16">
          {team.map((member, index) => (
            <div
              key={member.name}
              className="glass-card p-8 rounded-2xl text-center hover-lift hover-glow group"
              style={{
                animationDelay: `${index * 0.2}s`
              }}
            >
              {/* Profile Image Placeholder */}
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <User className="w-16 h-16 text-white" />
              </div>

              {/* Member Info */}
              <h3 className="text-xl lg:text-2xl font-heading font-bold mb-2 text-foreground">
                {member.name}
              </h3>
              <p className="text-accent font-semibold mb-4">
                {member.role}
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {member.bio}
              </p>

              {/* Social Links */}
              <div className="flex justify-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="group/btn hover:bg-primary/20 hover:text-primary"
                  onClick={() => window.open(`mailto:${member.email}`)}
                >
                  <Mail className="w-5 h-5 transition-transform group-hover/btn:scale-110" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="group/btn hover:bg-accent/20 hover:text-accent"
                  onClick={() => window.open(member.linkedin, '_blank')}
                >
                  <Linkedin className="w-5 h-5 transition-transform group-hover/btn:scale-110" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="group/btn hover:bg-secondary/20 hover:text-secondary"
                  onClick={() => window.open(`https://instagram.com/${member.instagram.replace('@', '')}`, '_blank')}
                >
                  <Instagram className="w-5 h-5 transition-transform group-hover/btn:scale-110" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Company Values */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-lg">I</span>
            </div>
            <h4 className="font-heading font-semibold text-foreground mb-2">Innovation</h4>
            <p className="text-sm text-muted-foreground">
              Pushing boundaries with cutting-edge technology and creative solutions.
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary-light rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <h4 className="font-heading font-semibold text-foreground mb-2">Excellence</h4>
            <p className="text-sm text-muted-foreground">
              Delivering exceptional quality in every project we undertake.
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent-light rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <h4 className="font-heading font-semibold text-foreground mb-2">Trust</h4>
            <p className="text-sm text-muted-foreground">
              Building lasting relationships through transparency and reliability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;