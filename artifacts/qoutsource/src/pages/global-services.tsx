import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";

const regions = [
  {
    country: "USA",
    flag: "🇺🇸",
    description: "Comprehensive financial management aligned with US GAAP and state/federal tax laws.",
    features: [
      "Financial reporting (US GAAP)",
      "IRS tax compliance & filing",
      "Accounts payable and receivable",
      "Payroll processing across all 50 states"
    ]
  },
  {
    country: "Australia",
    flag: "🇦🇺",
    description: "Expert compliance with Australian Taxation Office (ATO) requirements and local accounting standards.",
    features: [
      "Business Activity Statements (BAS)",
      "ATO tax compliance & returns",
      "Accounting and bookkeeping (Xero experts)",
      "Single Touch Payroll (STP) management"
    ]
  },
  {
    country: "India",
    flag: "🇮🇳",
    description: "End-to-end accounting and statutory compliance for Indian private limited and LLP entities.",
    features: [
      "GST compliance & filing",
      "TDS and income tax filing",
      "EPF/ESI and payroll compliance",
      "Statutory audit support"
    ]
  }
];

export default function GlobalServices() {
  return (
    <PageTransition>
      <Helmet>
        <title>Global Services | QOutsource Mate</title>
        <meta name="description" content="Specialized accounting and compliance services for businesses in the USA, Australia, and India." />
      </Helmet>

      {/* Header */}
      <section className="pt-32 pb-16 bg-[#0F172A] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 text-white/5">
          <Globe2 className="w-96 h-96" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-300 text-sm font-medium mb-6">
              International Expertise
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Global Taxation & Compliance</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We navigate the complexities of international tax laws and regional accounting standards so you don't have to.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {regions.map((region) => (
                <StaggerItem key={region.country}>
                  <div className="bg-white rounded-3xl p-8 border border-border shadow-lg shadow-black/5 h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-6xl mb-6">{region.flag}</div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">{region.country}</h2>
                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      {region.description}
                    </p>
                    <div className="mt-auto">
                      <div className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Key Services</div>
                      <ul className="space-y-3">
                        {region.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                            <span className="text-foreground text-sm font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-6">Expanding to a new region?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We help businesses set up their financial operations securely and compliantly in new international markets.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-full h-14 px-8 text-base shadow-xl shadow-primary/20">
                Talk to a Regional Expert
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
