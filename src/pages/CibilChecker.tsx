import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, CheckCircle, AlertCircle, XCircle,
  TrendingUp, ShieldCheck, CreditCard, Clock, Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Step = "form" | "result";
type ScoreBand = "excellent" | "good" | "fair" | "poor";

interface FormData {
  name: string;
  age: string;
  income: string;
  employment: string;
  existingLoans: string;
  creditCards: string;
  missedPayments: string;
  loanTenure: string;
}

interface ScoreResult {
  score: number;
  band: ScoreBand;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  eligible: boolean;
  maxLoan: string;
  rate: string;
  message: string;
  tips: string[];
}

const employmentOptions = [
  { value: "salaried-govt", label: "Salaried — Government" },
  { value: "salaried-private", label: "Salaried — Private Company" },
  { value: "self-employed", label: "Self-Employed / Business Owner" },
  { value: "freelancer", label: "Freelancer / Consultant" },
  { value: "retired", label: "Retired" },
];

const loanOptions = [
  { value: "0", label: "No existing loans" },
  { value: "1", label: "1 active loan" },
  { value: "2", label: "2 active loans" },
  { value: "3+", label: "3 or more loans" },
];

const cardOptions = [
  { value: "0", label: "No credit cards" },
  { value: "1", label: "1 credit card" },
  { value: "2-3", label: "2–3 credit cards" },
  { value: "4+", label: "4 or more" },
];

const missedOptions = [
  { value: "none", label: "Never missed a payment" },
  { value: "1-2", label: "1–2 times in last 2 years" },
  { value: "3-5", label: "3–5 times" },
  { value: "frequent", label: "Frequently" },
];

function computeScore(form: FormData): ScoreResult {
  let score = 600;

  const income = parseInt(form.income) || 0;
  if (income >= 100000) score += 60;
  else if (income >= 50000) score += 40;
  else if (income >= 25000) score += 20;
  else if (income >= 15000) score += 5;
  else score -= 20;

  if (form.employment === "salaried-govt") score += 50;
  else if (form.employment === "salaried-private") score += 35;
  else if (form.employment === "self-employed") score += 20;
  else if (form.employment === "freelancer") score += 10;
  else if (form.employment === "retired") score += 15;

  if (form.existingLoans === "0") score += 30;
  else if (form.existingLoans === "1") score += 15;
  else if (form.existingLoans === "2") score -= 10;
  else score -= 40;

  if (form.creditCards === "1") score += 20;
  else if (form.creditCards === "2-3") score += 10;
  else if (form.creditCards === "4+") score -= 15;

  if (form.missedPayments === "none") score += 50;
  else if (form.missedPayments === "1-2") score -= 30;
  else if (form.missedPayments === "3-5") score -= 70;
  else score -= 120;

  const age = parseInt(form.age) || 30;
  if (age >= 25 && age <= 45) score += 10;
  else if (age > 45 && age <= 55) score += 5;

  score = Math.min(900, Math.max(300, score));
  score = Math.round(score / 5) * 5;

  let band: ScoreBand;
  let label: string;
  let color: string;
  let bgColor: string;
  let borderColor: string;
  let eligible: boolean;
  let maxLoan: string;
  let rate: string;
  let message: string;
  let tips: string[];

  if (score >= 750) {
    band = "excellent";
    label = "Excellent";
    color = "hsl(142,76%,36%)";
    bgColor = "hsl(142,76%,96%)";
    borderColor = "hsl(142,76%,80%)";
    eligible = true;
    maxLoan = "₹40 Lakhs";
    rate = "11% p.a.";
    message = "Outstanding! You qualify for our best rates and highest loan amounts.";
    tips = [
      "You're in the top credit bracket — negotiate for even lower rates.",
      "Consider a balance transfer to reduce existing loan interest.",
      "Keep your credit utilization below 30% to maintain this score.",
      "Avoid multiple loan applications at once to protect your score.",
    ];
  } else if (score >= 700) {
    band = "good";
    label = "Good";
    color = "hsl(199,89%,38%)";
    bgColor = "hsl(199,89%,96%)";
    borderColor = "hsl(199,89%,70%)";
    eligible = true;
    maxLoan = "₹25 Lakhs";
    rate = "13.5% p.a.";
    message = "Good credit! You are eligible for most loans with competitive rates.";
    tips = [
      "Pay all EMIs on time for 6 months to push into the excellent range.",
      "Reduce your credit card utilization below 30%.",
      "Avoid new credit enquiries for the next 3 months.",
      "Close any dormant credit cards with missed payment history.",
    ];
  } else if (score >= 650) {
    band = "fair";
    label = "Fair";
    color = "hsl(35,100%,45%)";
    bgColor = "hsl(35,100%,96%)";
    borderColor = "hsl(35,100%,70%)";
    eligible = true;
    maxLoan = "₹10 Lakhs";
    rate = "18% p.a.";
    message = "Fair score — you may qualify for loans but at higher interest rates.";
    tips = [
      "Set up auto-pay for all EMIs to never miss a payment again.",
      "Clear any overdue amounts immediately — they hurt your score most.",
      "Don't close old credit accounts; their history helps your score.",
      "Check your credit report for errors and dispute any inaccuracies.",
    ];
  } else {
    band = "poor";
    label = "Poor";
    color = "hsl(0,72%,51%)";
    bgColor = "hsl(0,72%,97%)";
    borderColor = "hsl(0,72%,80%)";
    eligible = false;
    maxLoan = "Not eligible currently";
    rate = "—";
    message = "Your score needs improvement. Focus on rebuilding credit before applying.";
    tips = [
      "Settle all overdue/NPA accounts as your top priority.",
      "Get a secured credit card against your FD to rebuild credit history.",
      "Never miss an EMI — payment history is 35% of your score.",
      "Wait 6–12 months of clean payment history before reapplying.",
    ];
  }

  return { score, band, label, color, bgColor, borderColor, eligible, maxLoan, rate, message, tips };
}

function ScoreGauge({ score }: { score: number }) {
  const pct = ((score - 300) / 600) * 100;
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (pct / 100) * circumference * 0.75;

  let gaugeColor = "hsl(0,72%,51%)";
  if (score >= 750) gaugeColor = "hsl(142,76%,36%)";
  else if (score >= 700) gaugeColor = "hsl(199,89%,38%)";
  else if (score >= 650) gaugeColor = "hsl(35,100%,45%)";

  return (
    <div className="relative flex items-center justify-center w-40 h-40 mx-auto">
      <svg className="absolute inset-0 w-full h-full -rotate-[135deg]" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(214,32%,91%)" strokeWidth="10"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`} strokeLinecap="round" />
        <motion.circle
          cx="60" cy="60" r="54" fill="none" stroke={gaugeColor} strokeWidth="10"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="text-center z-10">
        <motion.p
          className="text-3xl font-extrabold"
          style={{ color: gaugeColor }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {score}
        </motion.p>
        <p className="text-xs text-[hsl(215,16%,55%)] font-medium">out of 900</p>
      </div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function CibilChecker() {
  const [step, setStep] = useState<Step>("form");
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [form, setForm] = useState<FormData>({
    name: "", age: "", income: "", employment: "",
    existingLoans: "", creditCards: "", missedPayments: "", loanTenure: "",
  });

  const set = (key: keyof FormData, val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.age || isNaN(+form.age) || +form.age < 18 || +form.age > 70) e.age = "Enter age between 18–70";
    if (!form.income || isNaN(+form.income) || +form.income < 1) e.income = "Enter monthly income";
    if (!form.employment) e.employment = "Select employment type";
    if (!form.existingLoans) e.existingLoans = "Select an option";
    if (!form.creditCards) e.creditCards = "Select an option";
    if (!form.missedPayments) e.missedPayments = "Select an option";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCheck = () => {
    if (!validate()) return;
    setResult(computeScore(form));
    setStep("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setStep("form");
    setResult(null);
    setForm({ name: "", age: "", income: "", employment: "", existingLoans: "", creditCards: "", missedPayments: "", loanTenure: "" });
    setErrors({});
  };

  return (
    <div className="overflow-x-hidden pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[hsl(222,47%,10%)] to-[hsl(222,47%,18%)] py-20 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,65%)] mb-3">Free Tool</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">CIBIL Score Estimator</h1>
          <p className="mt-5 text-white/60 text-lg">
            Answer a few questions and get an estimated credit score range, loan eligibility, and personalised tips — instantly.
          </p>
          <p className="mt-3 text-white/30 text-xs">
            This is an estimate only. Your actual CIBIL score is maintained by TransUnion CIBIL and may differ.
          </p>
        </motion.div>
      </section>

      <AnimatePresence mode="wait">
        {step === "form" ? (
          <motion.section
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="py-16 bg-[hsl(222,47%,97%)]"
          >
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="p-8 border border-border bg-white shadow-sm">
                <h2 className="text-xl font-extrabold text-[hsl(222,47%,11%)] mb-6">Tell us about yourself</h2>

                <div className="space-y-6">
                  {/* Name + Age */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Full Name *</Label>
                      <Input data-testid="input-cibil-name" placeholder="Rahul Sharma" value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        className={errors.name ? "border-destructive" : ""} />
                      {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Age *</Label>
                      <Input data-testid="input-cibil-age" placeholder="32" type="number" value={form.age}
                        onChange={(e) => set("age", e.target.value)}
                        className={errors.age ? "border-destructive" : ""} />
                      {errors.age && <p className="text-xs text-destructive">{errors.age}</p>}
                    </div>
                  </div>

                  {/* Income */}
                  <div className="space-y-1.5">
                    <Label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Monthly Income (₹) *</Label>
                    <Input data-testid="input-cibil-income" placeholder="e.g. 60000" type="number" value={form.income}
                      onChange={(e) => set("income", e.target.value)}
                      className={errors.income ? "border-destructive" : ""} />
                    {errors.income && <p className="text-xs text-destructive">{errors.income}</p>}
                  </div>

                  {/* Employment */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Employment Type *</Label>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {employmentOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          data-testid={`option-employment-${opt.value}`}
                          onClick={() => set("employment", opt.value)}
                          className={cn(
                            "text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all",
                            form.employment === opt.value
                              ? "border-[hsl(222,47%,11%)] bg-[hsl(222,47%,97%)] text-[hsl(222,47%,11%)] font-bold"
                              : "border-border text-[hsl(215,16%,45%)] hover:border-[hsl(222,47%,40%)] hover:bg-[hsl(222,47%,98%)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {errors.employment && <p className="text-xs text-destructive">{errors.employment}</p>}
                  </div>

                  {/* Existing Loans */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Active Loans *</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {loanOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          data-testid={`option-loans-${opt.value}`}
                          onClick={() => set("existingLoans", opt.value)}
                          className={cn(
                            "px-3 py-3 rounded-xl border text-xs font-semibold text-center transition-all",
                            form.existingLoans === opt.value
                              ? "border-[hsl(222,47%,11%)] bg-[hsl(222,47%,97%)] text-[hsl(222,47%,11%)]"
                              : "border-border text-[hsl(215,16%,45%)] hover:border-[hsl(222,47%,40%)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {errors.existingLoans && <p className="text-xs text-destructive">{errors.existingLoans}</p>}
                  </div>

                  {/* Credit Cards */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Credit Cards *</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {cardOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          data-testid={`option-cards-${opt.value}`}
                          onClick={() => set("creditCards", opt.value)}
                          className={cn(
                            "px-3 py-3 rounded-xl border text-xs font-semibold text-center transition-all",
                            form.creditCards === opt.value
                              ? "border-[hsl(222,47%,11%)] bg-[hsl(222,47%,97%)] text-[hsl(222,47%,11%)]"
                              : "border-border text-[hsl(215,16%,45%)] hover:border-[hsl(222,47%,40%)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {errors.creditCards && <p className="text-xs text-destructive">{errors.creditCards}</p>}
                  </div>

                  {/* Missed Payments */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-[hsl(222,47%,25%)]">Missed Loan / Credit Card Payments *</Label>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {missedOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          data-testid={`option-missed-${opt.value}`}
                          onClick={() => set("missedPayments", opt.value)}
                          className={cn(
                            "text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all",
                            form.missedPayments === opt.value
                              ? "border-[hsl(222,47%,11%)] bg-[hsl(222,47%,97%)] text-[hsl(222,47%,11%)] font-bold"
                              : "border-border text-[hsl(215,16%,45%)] hover:border-[hsl(222,47%,40%)]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {errors.missedPayments && <p className="text-xs text-destructive">{errors.missedPayments}</p>}
                  </div>

                  <Button
                    data-testid="button-check-score"
                    size="lg"
                    onClick={handleCheck}
                    className="w-full bg-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,18%)] text-white font-bold border-0 shadow-md h-12 text-base"
                  >
                    Check My Score Estimate
                    <ChevronRight size={18} className="ml-2" />
                  </Button>

                  <p className="text-xs text-center text-[hsl(215,16%,60%)]">
                    Your data is not stored. This is a free indicative tool — no credit enquiry is made.
                  </p>
                </div>
              </Card>
            </div>
          </motion.section>
        ) : (
          result && (
            <motion.section
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="py-16 bg-[hsl(222,47%,97%)]"
            >
              <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
                {/* Score Card */}
                <Card
                  data-testid="card-score-result"
                  className="p-8 border-2 text-center"
                  style={{ borderColor: result.borderColor, backgroundColor: result.bgColor }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-1"
                    style={{ color: result.color }}>
                    {form.name}'s Estimated Score
                  </p>
                  <ScoreGauge score={result.score} />
                  <div className="mt-4">
                    <span
                      className="inline-block px-4 py-1.5 rounded-full text-sm font-extrabold"
                      style={{ backgroundColor: result.color, color: "white" }}
                    >
                      {result.label}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium" style={{ color: result.color }}>
                    {result.message}
                  </p>

                  {/* Score range reference */}
                  <div className="mt-6 grid grid-cols-4 gap-1 text-center">
                    {[
                      { range: "300–649", label: "Poor", c: "hsl(0,72%,51%)" },
                      { range: "650–699", label: "Fair", c: "hsl(35,100%,45%)" },
                      { range: "700–749", label: "Good", c: "hsl(199,89%,38%)" },
                      { range: "750–900", label: "Excellent", c: "hsl(142,76%,36%)" },
                    ].map((b) => (
                      <div key={b.label} className="text-center">
                        <div className="h-1.5 rounded-full mb-1.5" style={{ backgroundColor: b.c }} />
                        <p className="text-[9px] font-bold" style={{ color: b.c }}>{b.label}</p>
                        <p className="text-[9px] text-[hsl(215,16%,60%)]">{b.range}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Eligibility */}
                <Card className="p-6 border border-border bg-white shadow-sm" data-testid="card-eligibility">
                  <h3 className="font-extrabold text-[hsl(222,47%,11%)] text-base mb-4">Loan Eligibility at ASY Finance</h3>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {[
                      { icon: result.eligible ? CheckCircle : XCircle, label: "Eligible", value: result.eligible ? "Yes" : "Not Yet", iconColor: result.eligible ? "hsl(142,76%,36%)" : "hsl(0,72%,51%)" },
                      { icon: CreditCard, label: "Max Loan", value: result.maxLoan, iconColor: "hsl(222,47%,40%)" },
                      { icon: TrendingUp, label: "Starting Rate", value: result.rate, iconColor: "hsl(35,100%,45%)" },
                    ].map((item) => (
                      <div key={item.label} className="text-center bg-[hsl(222,47%,97%)] rounded-xl p-3">
                        <item.icon size={20} className="mx-auto mb-1.5" style={{ color: item.iconColor }} />
                        <p className="text-[10px] text-[hsl(215,16%,55%)] font-medium">{item.label}</p>
                        <p className="text-sm font-extrabold text-[hsl(222,47%,11%)] mt-0.5">{item.value}</p>
                      </div>
                    ))}
                  </div>
                  {result.eligible ? (
                    <Button
                      asChild
                      className="w-full bg-[hsl(35,100%,55%)] hover:bg-[hsl(35,100%,48%)] text-[hsl(222,47%,11%)] font-bold border-0 shadow-none"
                      data-testid="button-apply-after-score"
                    >
                      <a href="/contact">Apply Now at ASY Finance</a>
                    </Button>
                  ) : (
                    <div className="flex items-start gap-3 bg-[hsl(0,72%,97%)] border border-[hsl(0,72%,85%)] rounded-xl p-4">
                      <AlertCircle size={16} className="text-[hsl(0,72%,51%)] shrink-0 mt-0.5" />
                      <p className="text-xs text-[hsl(0,72%,40%)]">
                        Focus on improving your score for 6–12 months. We'd love to help you when you're ready.
                      </p>
                    </div>
                  )}
                </Card>

                {/* Tips */}
                <Card className="p-6 border border-border bg-white shadow-sm" data-testid="card-tips">
                  <h3 className="font-extrabold text-[hsl(222,47%,11%)] text-base mb-4">
                    Personalised Tips to Improve Your Score
                  </h3>
                  <ul className="space-y-3">
                    {result.tips.map((tip, i) => (
                      <motion.li
                        key={i}
                        custom={i}
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        className="flex items-start gap-3"
                        data-testid={`tip-result-${i}`}
                      >
                        <div className="w-6 h-6 rounded-full bg-[hsl(222,47%,11%)] flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-[hsl(35,100%,55%)] text-[10px] font-extrabold">{i + 1}</span>
                        </div>
                        <p className="text-sm text-[hsl(215,16%,37%)] leading-relaxed">{tip}</p>
                      </motion.li>
                    ))}
                  </ul>
                </Card>

                {/* Score factors */}
                <Card className="p-6 border border-border bg-white shadow-sm">
                  <h3 className="font-extrabold text-[hsl(222,47%,11%)] text-base mb-4">What Affects Your CIBIL Score?</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Payment History", pct: 35, icon: Clock, desc: "On-time EMI & card payments" },
                      { label: "Credit Utilization", pct: 30, icon: CreditCard, desc: "How much of your credit limit you use" },
                      { label: "Credit History Length", pct: 15, icon: ShieldCheck, desc: "Age of your oldest credit account" },
                      { label: "Credit Mix", pct: 10, icon: TrendingUp, desc: "Balance of secured and unsecured loans" },
                      { label: "New Enquiries", pct: 10, icon: Users, desc: "Recent loan or card applications" },
                    ].map((f) => (
                      <div key={f.label} className="flex items-center gap-3">
                        <f.icon size={15} className="text-[hsl(35,100%,50%)] shrink-0" />
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="text-xs font-semibold text-[hsl(222,47%,25%)]">{f.label}</span>
                            <span className="text-xs font-bold text-[hsl(35,100%,45%)]">{f.pct}%</span>
                          </div>
                          <div className="w-full bg-[hsl(214,32%,91%)] rounded-full h-1.5">
                            <div
                              className="h-1.5 rounded-full bg-[hsl(222,47%,11%)]"
                              style={{ width: `${f.pct * 2.5}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-[hsl(215,16%,60%)] mt-0.5">{f.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Button
                  data-testid="button-check-again"
                  variant="outline"
                  onClick={handleReset}
                  className="w-full border-[hsl(222,47%,30%)] text-[hsl(222,47%,25%)] hover:bg-[hsl(222,47%,97%)] font-semibold"
                >
                  Check Again with Different Details
                </Button>
              </div>
            </motion.section>
          )
        )}
      </AnimatePresence>
    </div>
  );
}
