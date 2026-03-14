import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ArrowRight, Briefcase, GraduationCap, Heart, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";

const benefits = [
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive health coverage for you and your family." },
  { icon: GraduationCap, title: "Continuous Learning", desc: "Sponsored certifications and skill development programs." },
  { icon: MapPin, title: "Flexible Working", desc: "Hybrid work options and modern office facilities in Ahmedabad." }
];

export default function Careers() {
  return (
    <PageTransition>
      <Helmet>
        <title>Careers | QOutsource Mate</title>
        <meta name="description" content="Build your career with us. We provide opportunities for entry-level and experienced finance professionals." />
      </Helmet>

      {/* Header */}
      <section className="pt-32 pb-20 bg-slate-50 border-b border-border text-center">
        <div className="max-w-3xl mx-auto px-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold mb-6">
              <Briefcase className="w-4 h-4" /> We're Hiring!
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">Build Your Career With Us</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              QOutsource provides opportunities for entry-level and experienced professionals to work in global outsourcing services within a collaborative and innovative environment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">Why join QOutsource Mate?</h2>
          </div>
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, idx) => (
                <StaggerItem key={idx}>
                  <div className="text-center p-8 rounded-2xl bg-slate-50 border border-border">
                    <div className="w-14 h-14 mx-auto bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-primary">
                      <benefit.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Open Roles Placeholder */}
      <section className="py-24 bg-slate-50 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <FadeIn>
            <div className="bg-white rounded-3xl p-10 md:p-16 text-center border border-border shadow-xl shadow-black/5">
              <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Looking for your next challenge?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                We are always on the lookout for talented accountants, tax experts, and payroll specialists. Even if you don't see an open role that fits, we'd love to hear from you.
              </p>
              <Link href="/contact">
                <Button size="lg" className="rounded-full h-14 px-8 text-base">
                  Submit Your Resume
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
