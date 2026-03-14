import { Helmet } from "react-helmet-async";
import { Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { PageTransition, FadeIn } from "@/components/PageTransition";
import { useState } from "react";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully",
        description: "Thank you for reaching out. Our team will get back to you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Contact Us | QOutsource Mate</title>
        <meta name="description" content="Get in touch with QOutsource Mate for global outsourcing and accounting solutions." />
      </Helmet>

      <section className="pt-32 pb-24 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">Get In Touch</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Have questions about our services? Our team is ready to help you find the right financial outsourcing solution.
              </p>
            </div>
          </FadeIn>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Contact Info Sidebar */}
            <div className="w-full lg:w-1/3">
              <FadeIn delay={0.1}>
                <div className="bg-[#0F172A] text-white p-8 md:p-10 rounded-3xl shadow-xl">
                  <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                  
                  <div className="space-y-8">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-sky-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-1 font-medium">Email Us</p>
                        <a href="mailto:info@qoutsource.com" className="block text-white hover:text-sky-300 transition-colors">info@qoutsource.com</a>
                        <a href="mailto:sales@qoutsource.com" className="block text-white hover:text-sky-300 transition-colors mt-1">sales@qoutsource.com</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-sky-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-1 font-medium">Location</p>
                        <p className="text-white leading-relaxed">Ahmedabad, Gujarat<br/>India</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-sky-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-1 font-medium">Business Hours</p>
                        <p className="text-white">Monday – Friday<br/>9:00 AM – 7:00 PM (IST)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Contact Form */}
            <div className="w-full lg:w-2/3">
              <FadeIn delay={0.2}>
                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-border">
                  <h3 className="text-2xl font-bold text-foreground mb-8">Send us a message</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input 
                          id="name" 
                          required 
                          placeholder="John Doe" 
                          className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          required 
                          placeholder="john@company.com" 
                          className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary/20"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input 
                        id="subject" 
                        required 
                        placeholder="How can we help you?" 
                        className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary/20"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        required 
                        placeholder="Tell us about your requirements..." 
                        className="min-h-[150px] resize-y bg-slate-50 border-slate-200 focus-visible:ring-primary/20 p-4"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full sm:w-auto h-14 px-8 rounded-xl text-base shadow-md hover:shadow-lg transition-all"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      {!isSubmitting && <Send className="w-4 h-4 ml-2" />}
                    </Button>
                  </form>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
