import { Link } from "wouter";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
import { Phone, Mail, MapPin, Shield, Award } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[hsl(222,47%,11%)] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-[hsl(35,100%,55%)] flex items-center justify-center">
                <span className="text-[hsl(222,47%,11%)] font-extrabold text-base leading-none">A</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-extrabold text-white text-lg tracking-tight">ASY</span>
                <span className="text-[10px] font-semibold text-[hsl(35,100%,65%)] uppercase tracking-widest">Finance</span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              ASY Finance Ltd. is a registered NBFC providing trusted financial solutions to millions of Indians since 2010. RBI Registered.
            </p>
            <div className="flex items-center gap-3">
              {[FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  data-testid={`link-social-${i}`}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[hsl(35,100%,55%)] hover:text-[hsl(222,47%,11%)] transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-[hsl(35,100%,65%)] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Personal Loan", href: "/loans" },
                { label: "Home Loan", href: "/loans" },
                { label: "Business Loan", href: "/loans" },
                { label: "Fixed Deposit", href: "/loans" },
                { label: "EMI Calculator", href: "/loans" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} data-testid={`link-footer-${item.label.toLowerCase().replace(/\s/g, "-")}`}>
                    <span className="text-sm text-white/60 hover:text-[hsl(35,100%,65%)] transition-colors cursor-pointer">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-[hsl(35,100%,65%)] mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Careers", href: "/about" },
                { label: "Press & Media", href: "/about" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} data-testid={`link-footer-${item.label.toLowerCase().replace(/\s/g, "-")}`}>
                    <span className="text-sm text-white/60 hover:text-[hsl(35,100%,65%)] transition-colors cursor-pointer">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-[hsl(35,100%,65%)] mb-5">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-[hsl(35,100%,55%)] mt-0.5 shrink-0" />
                <span className="text-sm text-white/60">1800-103-2292 (Toll Free)</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-[hsl(35,100%,55%)] mt-0.5 shrink-0" />
                <span className="text-sm text-white/60">support@asyfinance.in</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[hsl(35,100%,55%)] mt-0.5 shrink-0" />
                <span className="text-sm text-white/60">ASY Finance Tower, Pune – 411001, Maharashtra</span>
              </li>
            </ul>
            <div className="mt-6 flex items-center gap-2">
              <Shield size={14} className="text-[hsl(35,100%,55%)]" />
              <span className="text-xs text-white/50">RBI Registered NBFC</span>
              <Award size={14} className="text-[hsl(35,100%,55%)] ml-2" />
              <span className="text-xs text-white/50">ISO 27001</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} ASY Finance Ltd. All rights reserved.
          </p>
          <p className="text-xs text-white/30 text-center">
            Lending is subject to credit appraisal. T&amp;C apply. ASY Finance Ltd. is regulated by the Reserve Bank of India.
          </p>
        </div>
      </div>
    </footer>
  );
}
