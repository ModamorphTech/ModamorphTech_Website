import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react'; // Removed CheckCircle as it's not directly used in the final render
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => { // Type definition removed for broader compatibility
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    // --- API Integration Start ---
    const API_URL = "https://email-u3zf.onrender.com/send-email"; // Assuming FastAPI runs on localhost:8000

    // IMPORTANT SECURITY WARNING:
    // Sending sender_password from the frontend is highly insecure.
    // In a production application, these credentials should be stored and used
    // ONLY on your backend server, never exposed in client-side code.
    const senderEmail = "modamorphtech@gmail.com"; // The email account that will send the messages
    const senderPassword = "czsl hyjk osbv hcjq"; // <<< REPLACE THIS WITH YOUR ACTUAL APP PASSWORD

    const emailPayload = {
      sender_email: senderEmail,
      sender_password: senderPassword,
      recipient_email: "modamorphtech@gmail.com", // The recipient of the contact form messages
      subject: `New Contact from ${formData.name} (Project: ${formData.projectType || 'Not specified'})`,
      body: `
        Name: ${formData.name}
        Email: ${formData.email}
        Phone: ${formData.phone || 'N/A'}
        Project Type: ${formData.projectType || 'N/A'}

        Message:
        ${formData.message}
      `,
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      if (!response.ok) {
        // Attempt to parse error message from response
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Unknown error occurred');
      }

      const result = await response.json();
      toast.success(result.message || 'Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      });
    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error(`Failed to send message. Error: ${error.message}. Please check your backend server and credentials.`);
    } finally {
      setIsSubmitting(false);
    }
    // --- API Integration End ---
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "modamorphtech@gmail.com",
      action: () => window.open('mailto:modamorphtech@gmail.com')
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9934550016",
      action: () => window.open('tel:+919934550016')
    },
    {
      icon: MapPin,
      label: "Address",
      value: "Katar, Dehri-on-sone, Rohtas, Bihar, India",
      action: () => window.open('https://maps.google.com/?q=Katar, Dehri-on-sone, Rohtas, Bihar, India')
    }
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-gradient-primary">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to transform your vision into reality? Get in touch with us and let's discuss how we can help your business thrive in the digital world.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-8 text-foreground">
              Get In Touch
            </h3>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((info) => { // index removed as it's not used
                const Icon = info.icon;
                return (
                  <div
                    key={info.label}
                    className="flex items-start space-x-4 p-4 glass-card rounded-xl hover-lift cursor-pointer group"
                    onClick={info.action}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{info.label}</h4>
                      <p className="text-muted-foreground group-hover:text-accent transition-colors duration-300">
                        {info.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Contact Info */}
            <div className="glass-card p-6 rounded-xl">
              <h4 className="font-heading font-semibold text-foreground mb-4">
                Alternative Phone
              </h4>
              <p className="text-muted-foreground mb-4">
                You can also reach us at:
              </p>
              <Button 
                variant="outline" 
                className="group"
                onClick={() => window.open('tel:+919304088627')}
              >
                <Phone className="w-4 h-4 mr-2" />
                +91 9304088627
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-6 text-foreground">
              Send Us a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                    className="bg-background/50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    className="bg-background/50"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone (Optional)
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 9876543210"
                    className="bg-background/50"
                  />
                </div>
                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-foreground mb-2">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className="w-full h-10 px-3 py-2 bg-background/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select project type</option>
                    <option value="website-design">Website Design</option>
                    <option value="ai-solutions">AI Solutions</option>
                    <option value="consultation">Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project..."
                  required
                  className="min-h-[120px] bg-background/50"
                />
              </div>
              
              <Button
                type="submit"
                variant="gradient"
                size="lg"
                disabled={isSubmitting}
                className="w-full group"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
