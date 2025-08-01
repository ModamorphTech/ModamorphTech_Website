import { Mail, Phone, MapPin, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' }
  ];

  const services = [
    'Website Design',
    'AI Solutions',
    'Digital Transformation',
    'Custom Development',
    'Consultation'
  ];

  const contactInfo = [
    { icon: Mail, text: 'modamorphtech@gmail.com', href: 'mailto:modamorphtech@gmail.com' },
    { icon: Phone, text: '+91 9934550016', href: 'tel:+919934550016' },
    { icon: MapPin, text: 'Katar, Dehri-on-sone, Rohtas, Bihar, India', href: 'https://maps.google.com/?q=Katar, Dehri-on-sone, Rohtas, Bihar, India' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background-alt border-t border-border/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="pt-16 pb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <img 
                  src={logo} 
                  alt="Modamorph Tech" 
                  className="w-10 h-10 rounded-lg"
                />
                <span className="font-heading font-bold text-xl text-gradient-primary">
                  Modamorph Tech
                </span>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed max-w-md">
                Empowering businesses to bring their innovative ideas to life through scalable digital solutions and intelligent AI technologies.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={index}
                      href={info.href}
                      className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-colors duration-300 group"
                    >
                      <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-sm">{info.text}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-6">Quick Links</h4>
              <nav className="space-y-3">
                {quickLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollToSection(link.href)}
                    className="block text-muted-foreground hover:text-accent transition-colors duration-300 text-sm group"
                  >
                    <div className="flex items-center space-x-2">
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0" />
                      <span>{link.label}</span>
                    </div>
                  </button>
                ))}
              </nav>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-6">Services</h4>
              <div className="space-y-3">
                {services.map((service) => (
                  <div key={service} className="text-muted-foreground text-sm">
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border/20 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-muted-foreground text-sm">
                © {currentYear} Modamorph Tech Pvt. Ltd. All rights reserved.
              </p>
            </div>

            {/* Social Links & Back to Top */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-accent/20 hover:text-accent"
                  onClick={() => window.open('https://www.linkedin.com/company/modamorph-tech', '_blank')}
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-secondary/20 hover:text-secondary"
                  onClick={() => window.open('https://instagram.com/modamorphtech', '_blank')}
                >
                  <Instagram className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="w-px h-6 bg-border/50"></div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={scrollToTop}
                className="group"
              >
                <ArrowRight className="w-4 h-4 rotate-[-90deg] transition-transform group-hover:translate-y-[-2px]" />
                Back to Top
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;