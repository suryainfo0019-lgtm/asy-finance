import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Users, Home as HomeIcon, Briefcase, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const loanProducts = [
  {
    icon: Users,
    title: "Personal Loan",
    tagline: "For every personal need",
    rate: "11% – 24% p.a.",
    amount: "₹20,000 – ₹40 Lakhs",
    tenure: "12 – 84 months",
    processing: "Up to 3.93%",
    color: "hsl(199,89%,48%)",
    bg: "hsl(199,89%,97%)",
    features: [
      "No collateral required",
      "Instant digital approval",
      "Flexible repayment",
      "Minimal documentation",
    ],
  },
  {
    icon: HomeIcon,
    title: "Home Loan",
    tagline: "Build your dream home",
    rate: "8.5% – 15% p.a.",
    amount: "₹20 Lakhs – ₹5 Crore",
    tenure: "Up to 30 years",
    processing: "Up to 1%",
    color: "hsl(142,76%,36%)",
    bg: "hsl(142,76%,97%)",
    features: [
      "Balance transfer facility",
      "Top-up loan available",
      "Tax benefits under IT Act",
      "Doorstep service",
    ],
  },
  {
    icon: Briefcase,
    title: "Business Loan",
    tagline: "Grow your enterprise",
    rate: "14% – 26% p.a.",
    amount: "₹2 Lakhs – ₹80 Lakhs",
    tenure: "12 – 60 months",
    processing: "Up to 2%",
    color: "hsl(35,100%,50%)",
    bg: "hsl(35,100%,96%)",
    features: [
      "Collateral-free loan",
      "For SMEs & self-employed",
      "Quick disbursal in 48 hrs",
      "Customisable EMIs",
    ],
  },
  {
    icon: TrendingUp,
    title: "Fixed Deposit",
    tagline: "Grow your savings safely",
    rate: "Up to 8.85% p.a.",
    amount: "Min. ₹15,000",
    tenure: "12 – 60 months",
    processing: "No charges",
    color: "hsl(271,81%,56%)",
    bg: "hsl(271,81%,97%)",
    features: [
      "Higher than bank FD rates",
      "CRISIL AA+ rated",
      "Loan against FD",
      "Auto-renewal option",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
  }),
};

function EMICalculator() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(12);
  const [tenure, setTenure] = useState(24);

  const monthlyRate = rate / 100 / 12;
  const emi =
    monthlyRate === 0
      ? principal / tenure
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
        (Math.pow(1 + monthlyRate, tenure) - 1);
  const totalAmount = emi * tenure;
  const totalInterest = totalAmount - principal;

  const fmt = (n: number) =>
    "₹" + Math.round(n).toLocaleString("en-IN");

  return (
    <section className="py-24 bg-[hsl(222,47%,97%)]" id="emi-calculator">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">EMI Calculator</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
            Plan Your Repayments
          </h2>
          <p className="mt-3 text-[hsl(215,16%,47%)]">Adjust the sliders to estimate your monthly EMI</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-8 border border-border bg-white shadow-sm">
            <div className="grid lg:grid-cols-2 gap-10">
              {/* Controls */}
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Loan Amount</label>
                    <span data-testid="value-principal" className="text-sm font-bold text-[hsl(222,47%,11%)]">{fmt(principal)}</span>
                  </div>
                  <Slider
                    data-testid="slider-principal"
                    min={50000}
                    max={4000000}
                    step={50000}
                    value={[principal]}
                    onValueChange={(v) => setPrincipal(v[0])}
                  />
                  <div className="flex justify-between mt-1 text-xs text-[hsl(215,16%,60%)]">
                    <span>₹50,000</span><span>₹40,00,000</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Interest Rate (p.a.)</label>
                    <span data-testid="value-rate" className="text-sm font-bold text-[hsl(222,47%,11%)]">{rate}%</span>
                  </div>
                  <Slider
                    data-testid="slider-rate"
                    min={8}
                    max={28}
                    step={0.5}
                    value={[rate]}
                    onValueChange={(v) => setRate(v[0])}
                  />
                  <div className="flex justify-between mt-1 text-xs text-[hsl(215,16%,60%)]">
                    <span>8%</span><span>28%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Tenure (months)</label>
                    <span data-testid="value-tenure" className="text-sm font-bold text-[hsl(222,47%,11%)]">{tenure} mo</span>
                  </div>
                  <Slider
                    data-testid="slider-tenure"
                    min={6}
                    max={84}
                    step={6}
                    value={[tenure]}
                    onValueChange={(v) => setTenure(v[0])}
                  />
                  <div className="flex justify-between mt-1 text-xs text-[hsl(215,16%,60%)]">
                    <span>6 mo</span><span>84 mo</span>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="bg-[hsl(222,47%,11%)] rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">Monthly EMI</p>
                  <p data-testid="value-emi" className="text-4xl font-extrabold text-[hsl(35,100%,55%)]">{fmt(emi)}</p>
                </div>
                <div className="mt-8 space-y-4">
                  {[
                    { label: "Principal Amount", value: fmt(principal), color: "white" },
                    { label: "Total Interest", value: fmt(totalInterest), color: "hsl(35,100%,65%)" },
                    { label: "Total Payable", value: fmt(totalAmount), color: "white" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center border-t border-white/10 pt-3">
                      <span className="text-sm text-white/60">{row.label}</span>
                      <span className="text-sm font-bold" style={{ color: row.color }}>{row.value}</span>
                    </div>
                  ))}
                </div>
                <Button
                  asChild
                  className="mt-8 w-full bg-[hsl(35,100%,55%)] hover:bg-[hsl(35,100%,48%)] text-[hsl(222,47%,11%)] font-bold border-0 shadow-none"
                >
                  <Link href="/contact" data-testid="button-emi-apply">
                    Apply for This Loan <ArrowRight size={14} className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

export default function Loans() {
  return (
    <div className="overflow-x-hidden pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[hsl(222,47%,10%)] to-[hsl(222,47%,18%)] py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,65%)] mb-3">Our Products</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Loans & Financial Products
          </h1>
          <p className="mt-5 text-white/60 text-lg">
            Transparent rates. No hidden charges. Designed around your life.
          </p>
        </motion.div>
      </section>

      {/* Product Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-8">
            {loanProducts.map((p, i) => (
              <motion.div
                key={p.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`card-loan-${p.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <Card className="p-8 border border-border hover:shadow-lg transition-all duration-300 bg-white h-full">
                  <div className="flex items-start gap-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: p.bg }}
                    >
                      <p.icon size={26} style={{ color: p.color }} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-[hsl(222,47%,11%)] text-xl">{p.title}</h3>
                      <p className="text-sm text-[hsl(215,16%,47%)] mt-1">{p.tagline}</p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {[
                      { label: "Interest Rate", value: p.rate },
                      { label: "Loan Amount", value: p.amount },
                      { label: "Tenure", value: p.tenure },
                      { label: "Processing Fee", value: p.processing },
                    ].map((d) => (
                      <div key={d.label} className="bg-[hsl(222,47%,97%)] rounded-xl p-3">
                        <p className="text-xs text-[hsl(215,16%,60%)]">{d.label}</p>
                        <p className="text-sm font-bold text-[hsl(222,47%,11%)] mt-0.5">{d.value}</p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[hsl(215,16%,37%)]">
                        <CheckCircle size={14} style={{ color: p.color }} className="shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className="mt-6 w-full bg-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,18%)] text-white font-bold border-0 shadow-none"
                    data-testid={`button-apply-${p.title.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    <Link href="/contact">
                      Apply Now <ArrowRight size={14} className="ml-2" />
                    </Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <EMICalculator />
    </div>
  );
}
