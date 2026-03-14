import { Link } from "wouter";
import { Building2, Facebook, Linkedin, Mail, MapPin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B1120] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-white/10 p-2 rounded-xl">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                QOutsource<span className="text-blue-400">Mate</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Global accounting and outsourcing solutions designed to help growing businesses scale efficiently through reliable financial workflows.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Company</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-sm hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="text-sm hover:text-blue-400 transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-blue-400 transition-colors">Contact Support</Link></li>
              <li><a href="#" className="text-sm hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-sm hover:text-blue-400 transition-colors">Accounting</Link></li>
              <li><Link href="/services" className="text-sm hover:text-blue-400 transition-colors">Bookkeeping</Link></li>
              <li><Link href="/services" className="text-sm hover:text-blue-400 transition-colors">Payroll Management</Link></li>
              <li><Link href="/global-services" className="text-sm hover:text-blue-400 transition-colors">Global Taxation</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <a href="mailto:info@qoutsource.com" className="hover:text-white transition-colors">info@qoutsource.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <a href="mailto:sales@qoutsource.com" className="hover:text-white transition-colors">sales@qoutsource.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0" />
                <span>Ahmedabad, Gujarat<br/>India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center md:flex md:justify-between md:items-center">
          <p className="text-sm text-slate-500 mb-4 md:mb-0">
            © {new Date().getFullYear()} QOutsource Mate Global Pvt Ltd. All rights reserved.
          </p>
          <div className="flex justify-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
