import { Helmet } from "react-helmet-async";
import { BarChart, BookOpen, Users, FileCheck, ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";

const services = [
  {
    id: "accounting",
    title: "Accounting Services",
    icon: BarChart,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-100",
    features: [
      "Financial statement preparation",
      "Profit and loss statements",
      "Cash flow reports",
      "Management accounting & advisory"
    ]
  },
  {
    id: "bookkeeping",
    title: "Bookkeeping Services",
    icon: BookOpen,
    color: "text-sky-600",
    bgColor: "bg-sky-50",
    borderColor: "border-sky-100",
    features: [
      "Daily transaction recording",
      "Bank & credit card reconciliation",
      "Cloud bookkeeping (QuickBooks, Xero)",
      "Financial record organization"
    ]
  },
  {
    id: "payroll",
    title: "Payroll Management",
    icon: Users,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-100",
    features: [
      "End-to-end payroll processing",
      "EPF / ESI / TDS compliance",
      "Detailed salary reporting",
      "Automated payroll systems setup"
    ]
  },
  {
    id: "taxation",
    title: "Taxation & Compliance",
    icon: FileCheck,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-100",
    features: [
      "GST / VAT / Sales Tax filing",
      "Corporate income tax compliance",
      "Strategic tax planning",
      "Complete audit preparation"
    ]
  }
];

export default function Services() {
  return (
    <PageTransition>
      <Helmet>
        <title>Our Services | QOutsource Mate</title>
        <meta name="description" content="Explore our comprehensive accounting, bookkeeping, payroll, and taxation services." />
      </Helmet>

      {/* Header */}
      <section className="pt-32 pb-16 bg-slate-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              End-to-end financial operations designed to reduce costs, ensure compliance, and give you clear visibility into your business health.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {services.map((service) => (
                <StaggerItem key={service.id}>
                  <div className={`h-full rounded-3xl p-8 lg:p-10 border ${service.borderColor} bg-white shadow-xl shadow-slate-200/50 hover:-translate-y-1 transition-transform duration-300`}>
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${service.bgColor} ${service.color}`}>
                      <service.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-6">{service.title}</h3>
                    <ul className="space-y-4 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className={`w-5 h-5 shrink-0 ${service.color}`} />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-6">Need a custom solution?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We can tailor our services to match your exact business requirements, software stack, and reporting needs.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-full h-14 px-8 text-base">
                Discuss Your Requirements
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
