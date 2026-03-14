import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ArrowRight, BarChart, BookOpen, Users, FileCheck, CheckCircle2, Building, Globe, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";

const features = [
  { icon: Building, title: "Experienced Professionals", desc: "Our team consists of certified accountants and finance experts." },
  { icon: Zap, title: "Automation-Driven", desc: "We utilize cloud software to automate redundant tasks." },
  { icon: ShieldCheck, title: "Secure Data Handling", desc: "Bank-level encryption ensures your financial data stays safe." },
  { icon: Globe, title: "Global Compliance", desc: "Expertise in regulations across USA, Australia, and India." },
];

export default function Home() {
  return (
    <PageTransition>
      <Helmet>
        <title>Global Accounting & Outsourcing | QOutsource Mate</title>
        <meta name="description" content="Streamline accounting, bookkeeping, and payroll through reliable outsourcing solutions designed for efficiency and compliance." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#0F172A]">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-[#0F172A]/80 to-[#0F172A]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                Trusted by 500+ global businesses
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
                Global Accounting & Outsourcing Solutions
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
                We help businesses streamline accounting, bookkeeping, payroll, and taxation processes through reliable outsourcing solutions designed for efficiency and compliance.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 rounded-full shadow-lg shadow-blue-500/25">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-base h-14 px-8 rounded-full bg-white/5 text-white border-white/20 hover:bg-white/10 hover:text-white">
                    Explore Services
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats/Logos Bar */}
      <section className="py-12 border-b border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-border">
              <StaggerItem>
                <div className="text-3xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground mt-1 font-medium">Active Clients</div>
              </StaggerItem>
              <StaggerItem>
                <div className="text-3xl font-bold text-foreground">15+</div>
                <div className="text-sm text-muted-foreground mt-1 font-medium">Countries Served</div>
              </StaggerItem>
              <StaggerItem>
                <div className="text-3xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground mt-1 font-medium">Client Retention</div>
              </StaggerItem>
              <StaggerItem>
                <div className="text-3xl font-bold text-foreground">10+</div>
                <div className="text-sm text-muted-foreground mt-1 font-medium">Years Experience</div>
              </StaggerItem>
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">Comprehensive Financial Solutions</h2>
              <p className="text-lg text-muted-foreground">Everything you need to manage your business finances seamlessly across borders.</p>
            </div>
          </FadeIn>

          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StaggerItem>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 h-full group">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <BarChart className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Accounting</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">Financial statement preparation, P&L, cash flow reports, and management accounting.</p>
                  <Link href="/services" className="text-primary font-medium text-sm flex items-center hover:underline">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 h-full group">
                  <div className="w-12 h-12 bg-sky-50 text-sky-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Bookkeeping</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">Daily transaction recording, bank reconciliation, and cloud bookkeeping.</p>
                  <Link href="/services" className="text-primary font-medium text-sm flex items-center hover:underline">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 h-full group">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Payroll</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">End-to-end payroll processing, tax compliance, and automated salary reporting.</p>
                  <Link href="/services" className="text-primary font-medium text-sm flex items-center hover:underline">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300 h-full group">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Taxation</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">Global tax compliance, GST filing, IRS compliance, and comprehensive audit prep.</p>
                  <Link href="/services" className="text-primary font-medium text-sm flex items-center hover:underline">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </StaggerItem>
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Why partner with QOutsource Mate?</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We don't just process numbers; we provide strategic financial operations that allow you to focus on growing your core business.
                </p>
                <ul className="space-y-4">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
                        <feature.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{feature.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>
            <div className="w-full lg:w-1/2">
              <FadeIn delay={0.2}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-sky-400/20 rounded-3xl blur-3xl transform rotate-3"></div>
                  <img 
                    src={`${import.meta.env.BASE_URL}images/office-team.png`}
                    alt="Our professional team" 
                    className="relative rounded-3xl shadow-2xl border border-white"
                  />
                  
                  {/* Floating badge */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-xl text-foreground">100%</div>
                      <div className="text-sm text-muted-foreground">Compliance Rate</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Onboarding Process</h2>
              <p className="text-slate-400 text-lg">Four simple steps to seamless financial management.</p>
            </div>
          </FadeIn>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Consultation", desc: "We evaluate your current financial workflows." },
                { step: "02", title: "Analysis", desc: "Design a custom outsourcing strategy for your needs." },
                { step: "03", title: "Integration", desc: "Seamless onboarding and cloud software setup." },
                { step: "04", title: "Management", desc: "Ongoing dedicated support and reporting." }
              ].map((item, idx) => (
                <FadeIn key={item.step} delay={idx * 0.1}>
                  <div className="relative bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 hover:bg-slate-800 transition-colors">
                    <div className="text-blue-400 font-bold text-xl mb-4 bg-slate-900 w-12 h-12 rounded-full flex items-center justify-center border-2 border-slate-700 shadow-xl relative z-10 -mt-12 mx-auto md:mx-0">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-center md:text-left">{item.title}</h3>
                    <p className="text-slate-400 text-sm text-center md:text-left leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop')] mix-blend-overlay opacity-20 bg-cover bg-center"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to streamline your financial operations?</h2>
            <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Join hundreds of businesses that trust QOutsource Mate for their accounting and compliance needs.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 rounded-full h-14 px-8 text-lg font-semibold shadow-xl">
                Get Your Free Consultation
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
