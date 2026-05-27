import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle, Users, IndianRupee, MapPin, Star,
  Home as HomeIcon, Briefcase, TrendingUp, ShieldCheck,
  Clock, HeadphonesIcon, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const stats = [
  { value: "3.8M+", label: "Happy Customers", icon: Users },
  { value: "₹62,000 Cr+", label: "Total Disbursed", icon: IndianRupee },
  { value: "550+", label: "Cities Covered", icon: MapPin },
  { value: "99.2%", label: "Customer Satisfaction", icon: Star },
];

const products = [
  {
    icon: Users,
    title: "Personal Loan",
    desc: "Instant funds for any personal need — from medical emergencies to dream vacations.",
    rate: "from 11% p.a.",
    amount: "Up to ₹40 Lakhs",
    color: "hsl(199,89%,48%)",
    bg: "hsl(199,89%,97%)",
  },
  {
    icon: HomeIcon,
    title: "Home Loan",
    desc: "Make your dream home a reality with our flexible and affordable home loan plans.",
    rate: "from 8.5% p.a.",
    amount: "Up to ₹5 Crore",
    color: "hsl(142,76%,36%)",
    bg: "hsl(142,76%,97%)",
  },
  {
    icon: Briefcase,
    title: "Business Loan",
    desc: "Fuel your business growth with collateral-free loans for SMEs and entrepreneurs.",
    rate: "from 14% p.a.",
    amount: "Up to ₹80 Lakhs",
    color: "hsl(35,100%,50%)",
    bg: "hsl(35,100%,96%)",
  },
  {
    icon: TrendingUp,
    title: "Fixed Deposit",
    desc: "Earn higher returns with our industry-leading FD rates — safe, secure, and rewarding.",
    rate: "Up to 8.85% p.a.",
    amount: "Min. ₹15,000",
    color: "hsl(271,81%,56%)",
    bg: "hsl(271,81%,97%)",
  },
];

const steps = [
  { step: "01", title: "Apply Online", desc: "Fill out a simple form in under 5 minutes from any device." },
  { step: "02", title: "Quick Approval", desc: "Our AI-powered system reviews your application in real time." },
  { step: "03", title: "Document Verification", desc: "Upload KYC documents digitally — no physical visits needed." },
  { step: "04", title: "Money in Your Account", desc: "Funds disbursed directly to your bank account within 24 hours." },
];

const testimonials = [
  {
    name: "Priya Sharma",
    city: "Mumbai",
    rating: 5,
    text: "Got my personal loan approved in just 4 hours! The process was entirely digital and the team was extremely helpful.",
  },
  {
    name: "Rajesh Kumar",
    city: "Bengaluru",
    rating: 5,
    text: "ASY Finance helped me expand my business when I needed it most. Transparent terms and zero hidden charges.",
  },
  {
    name: "Anita Verma",
    city: "Delhi",
    rating: 5,
    text: "Fixed deposit rates are phenomenal. I've been investing with ASY Finance for 3 years now. Completely trustworthy.",
  },
];

const features = [
  { icon: ShieldCheck, title: "100% Secure", desc: "Bank-grade encryption for all transactions" },
  { icon: Clock, title: "24-Hour Disbursal", desc: "Fast processing from approval to account credit" },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Dedicated customer care available round the clock" },
  { icon: Award, title: "RBI Regulated", desc: "Fully compliant, trusted, and regulated NBFC" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-[hsl(222,47%,10%)] via-[hsl(222,47%,14%)] to-[hsl(222,47%,18%)] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[hsl(35,100%,55%)] opacity-[0.06] blur-3xl" />
          <div className="absolute bottom-0 -left-32 w-[400px] h-[400px] rounded-full bg-[hsl(199,89%,48%)] opacity-[0.07] blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[hsl(35,100%,55%)]/15 border border-[hsl(35,100%,55%)]/30 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[hsl(35,100%,55%)] animate-pulse" />
              <span className="text-[hsl(35,100%,65%)] text-xs font-semibold uppercase tracking-wider">India's Trusted NBFC</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
            >
              Financial Freedom,{" "}
              <span className="text-[hsl(35,100%,55%)]">Simplified</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-white/60 max-w-lg leading-relaxed"
            >
              From personal loans to fixed deposits — ASY Finance gives you the tools to live life on your terms. Fast approvals, zero paperwork hassle, complete transparency.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-[hsl(35,100%,55%)] hover:bg-[hsl(35,100%,48%)] text-[hsl(222,47%,11%)] font-bold px-8 h-12 text-base shadow-lg border-0 w-full sm:w-auto"
              >
                <Link href="/loans" data-testid="button-hero-apply">
                  Apply Now
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 font-semibold px-8 h-12 text-base bg-transparent w-full sm:w-auto"
              >
                <Link href="/loans" data-testid="button-hero-eligibility">Check Eligibility</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              {["Instant Approval", "Zero Foreclosure Charges", "100% Digital Process"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle size={15} className="text-[hsl(35,100%,55%)]" />
                  <span className="text-sm text-white/70 font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — floating card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-5">
              <p className="text-white/50 text-xs font-semibold uppercase tracking-wider">Quick Loan Check</p>
              <div className="space-y-3">
                {[
                  { label: "Personal Loan", rate: "11% p.a.", icon: Users },
                  { label: "Home Loan", rate: "8.5% p.a.", icon: HomeIcon },
                  { label: "Business Loan", rate: "14% p.a.", icon: Briefcase },
                  { label: "Fixed Deposit", rate: "8.85% p.a.", icon: TrendingUp },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={16} className="text-[hsl(35,100%,55%)]" />
                      <span className="text-sm font-semibold text-white">{item.label}</span>
                    </div>
                    <span className="text-xs font-bold text-[hsl(35,100%,65%)]">{item.rate}</span>
                  </div>
                ))}
              </div>
              <Button
                asChild
                className="w-full bg-[hsl(35,100%,55%)] hover:bg-[hsl(35,100%,48%)] text-[hsl(222,47%,11%)] font-bold border-0 shadow-none"
              >
                <Link href="/loans" data-testid="button-hero-card-apply">
                  Check Eligibility
                  <ArrowRight size={14} className="ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[hsl(35,100%,55%)] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <p className="text-3xl font-extrabold text-[hsl(222,47%,11%)]">{stat.value}</p>
                <p className="text-sm font-semibold text-[hsl(222,47%,25%)] mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 bg-[hsl(222,47%,97%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">Our Products</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
              Everything Financial, In One Place
            </h2>
            <p className="mt-4 text-[hsl(215,16%,47%)] max-w-2xl mx-auto">
              Whether you're borrowing, growing, or saving — ASY Finance has a product designed for your life stage.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={p.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`card-product-${p.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <Card className="h-full p-6 border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white flex flex-col">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: p.bg }}
                  >
                    <p.icon size={22} style={{ color: p.color }} />
                  </div>
                  <h3 className="font-bold text-[hsl(222,47%,11%)] text-base mb-2">{p.title}</h3>
                  <p className="text-sm text-[hsl(215,16%,47%)] leading-relaxed mb-4">{p.desc}</p>
                  <div className="mt-auto space-y-1 border-t border-border pt-4">
                    <p className="text-xs font-bold text-[hsl(35,100%,45%)]">{p.rate}</p>
                    <p className="text-xs text-[hsl(215,16%,60%)]">{p.amount}</p>
                  </div>
                  <Link
                    href="/loans"
                    className="mt-4 flex items-center gap-1 text-xs font-bold text-[hsl(222,47%,11%)] hover:text-[hsl(35,100%,45%)] transition-colors"
                  >
                    Learn More <ArrowRight size={12} />
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">Simple Process</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
              Get Your Loan in 4 Easy Steps
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-[hsl(214,32%,91%)] z-0" />
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative z-10 flex flex-col items-center text-center"
                data-testid={`step-${step.step}`}
              >
                <div className="w-16 h-16 rounded-2xl bg-[hsl(222,47%,11%)] flex items-center justify-center mb-5 shadow-lg">
                  <span className="text-[hsl(35,100%,55%)] font-extrabold text-xl">{step.step}</span>
                </div>
                <h4 className="font-bold text-[hsl(222,47%,11%)] text-base mb-2">{step.title}</h4>
                <p className="text-sm text-[hsl(215,16%,47%)] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="flex justify-center mt-12"
          >
            <Button
              asChild
              size="lg"
              className="bg-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,18%)] text-white font-bold px-10 h-12 text-base border-0 shadow-md"
            >
              <Link href="/loans" data-testid="button-hiw-apply">
                Start Your Application
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="py-16 bg-[hsl(222,47%,11%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex items-start gap-4"
                data-testid={`feature-${f.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="w-10 h-10 rounded-xl bg-[hsl(35,100%,55%)]/15 flex items-center justify-center shrink-0">
                  <f.icon size={18} className="text-[hsl(35,100%,55%)]" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{f.title}</h4>
                  <p className="text-xs text-white/50 mt-1">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[hsl(222,47%,97%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
              Trusted by Millions
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`testimonial-${i}`}
              >
                <Card className="p-6 border border-border bg-white hover:shadow-md transition-shadow">
                  <div className="flex mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="text-[hsl(35,100%,50%)] fill-[hsl(35,100%,50%)]" />
                    ))}
                  </div>
                  <p className="text-sm text-[hsl(215,16%,37%)] leading-relaxed mb-5 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[hsl(222,47%,11%)] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{t.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[hsl(222,47%,11%)]">{t.name}</p>
                      <p className="text-xs text-[hsl(215,16%,60%)]">{t.city}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[hsl(35,100%,55%)] py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="mt-4 text-[hsl(222,47%,25%)] text-lg">
            Join 3.8 million Indians who chose ASY Finance. Apply today — it takes under 5 minutes.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,18%)] text-white font-bold px-10 h-12 text-base border-0 shadow-md w-full sm:w-auto"
            >
              <Link href="/loans" data-testid="button-cta-apply">
                Apply Now <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[hsl(222,47%,11%)]/30 text-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,11%)]/10 font-semibold px-10 h-12 text-base bg-transparent w-full sm:w-auto"
            >
              <Link href="/contact" data-testid="button-cta-contact">Talk to an Expert</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
