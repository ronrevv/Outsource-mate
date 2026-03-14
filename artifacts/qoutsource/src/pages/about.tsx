import { Helmet } from "react-helmet-async";
import { CheckCircle2, Globe, Users, TrendingUp, ShieldCheck } from "lucide-react";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";

export default function About() {
  return (
    <PageTransition>
      <Helmet>
        <title>About Us | QOutsource Mate</title>
        <meta name="description" content="Learn more about QOutsource Mate Global Pvt Ltd and our professional outsourcing services." />
      </Helmet>

      {/* Header */}
      <section className="pt-32 pb-16 bg-slate-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">About QOutsource Mate</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We provide professional outsourcing services designed to help businesses scale efficiently across global markets.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <FadeIn>
                <div className="prose prose-lg text-muted-foreground">
                  <h2 className="text-3xl font-bold text-foreground mb-6">Empowering Global Business Growth</h2>
                  <p className="mb-6">
                    QOutsource Mate Global Pvt Ltd provides professional outsourcing services designed to help businesses scale efficiently. The company focuses on accounting, taxation, payroll processing, and financial management solutions for businesses across different regions.
                  </p>
                  <p className="mb-6">
                    By leveraging top-tier talent and advanced cloud automation, we turn operational bottlenecks into streamlined, cost-effective workflows. Our commitment to quality and compliance ensures you never have to worry about the backend of your business.
                  </p>
                  <ul className="space-y-4 mt-8 list-none pl-0">
                    {[
                      "Global outsourcing services with regional expertise",
                      "Team of expert accounting professionals",
                      "Strict compliance with regional tax regulations",
                      "Automation-driven financial workflows"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                        <span className="font-medium text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
            <div className="w-full lg:w-1/2">
              <FadeIn delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4 pt-8">
                    <img 
                      src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1632&auto=format&fit=crop" 
                      alt="Office discussion" 
                      className="rounded-2xl shadow-lg w-full h-48 object-cover"
                    />
                    <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                      <ShieldCheck className="w-8 h-8 text-primary mb-4" />
                      <h4 className="font-bold text-foreground mb-2">Secure & Compliant</h4>
                      <p className="text-sm text-muted-foreground">Highest standards of data security protocols.</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                      <Globe className="w-8 h-8 text-blue-600 mb-4" />
                      <h4 className="font-bold text-foreground mb-2">Global Reach</h4>
                      <p className="text-sm text-muted-foreground">Serving clients across 15+ international markets.</p>
                    </div>
                    <img 
                      src={`${import.meta.env.BASE_URL}images/office-team.png`}
                      alt="Team working" 
                      className="rounded-2xl shadow-lg w-full h-64 object-cover"
                    />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <StaggerItem>
                <div className="flex justify-center mb-4"><Users className="w-8 h-8 text-blue-400" /></div>
                <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
                <div className="text-slate-400 font-medium">Clients Worldwide</div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex justify-center mb-4"><Globe className="w-8 h-8 text-blue-400" /></div>
                <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
                <div className="text-slate-400 font-medium">Countries Served</div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex justify-center mb-4"><TrendingUp className="w-8 h-8 text-blue-400" /></div>
                <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
                <div className="text-slate-400 font-medium">Client Retention</div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex justify-center mb-4"><ShieldCheck className="w-8 h-8 text-blue-400" /></div>
                <div className="text-4xl md:text-5xl font-bold mb-2">10+</div>
                <div className="text-slate-400 font-medium">Years Experience</div>
              </StaggerItem>
            </div>
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
