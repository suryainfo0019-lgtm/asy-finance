import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, TrendingDown, Info, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type LoanType = "personal" | "home" | "business";

interface BankRate {
  bank: string;
  abbr: string;
  color: string;
  personal: { min: number; max: number };
  home: { min: number; max: number };
  business: { min: number; max: number };
  processing: string;
  maxTenure: string;
  isASY?: boolean;
  highlight?: string;
}

const banks: BankRate[] = [
  {
    bank: "ASY Finance",
    abbr: "ASY",
    color: "hsl(222,47%,11%)",
    personal: { min: 11.0, max: 24.0 },
    home: { min: 8.5, max: 15.0 },
    business: { min: 14.0, max: 26.0 },
    processing: "Up to 3.93%",
    maxTenure: "84 months",
    isASY: true,
    highlight: "Instant Online Approval",
  },
  {
    bank: "State Bank of India",
    abbr: "SBI",
    color: "hsl(199,89%,38%)",
    personal: { min: 11.15, max: 15.3 },
    home: { min: 8.5, max: 10.15 },
    business: { min: 11.2, max: 16.3 },
    processing: "Up to 1.5%",
    maxTenure: "72 months",
    highlight: "Lowest Home Loan Rate",
  },
  {
    bank: "HDFC Bank",
    abbr: "HDFC",
    color: "hsl(214,89%,38%)",
    personal: { min: 10.75, max: 24.0 },
    home: { min: 8.75, max: 9.65 },
    business: { min: 12.5, max: 22.5 },
    processing: "Up to 2.5%",
    maxTenure: "60 months",
    highlight: "Lowest Personal Loan Rate",
  },
  {
    bank: "ICICI Bank",
    abbr: "ICICI",
    color: "hsl(25,100%,42%)",
    personal: { min: 10.85, max: 19.0 },
    home: { min: 8.75, max: 9.8 },
    business: { min: 13.0, max: 19.0 },
    processing: "Up to 2%",
    maxTenure: "72 months",
    highlight: "Best for Salaried",
  },
  {
    bank: "Axis Bank",
    abbr: "AXIS",
    color: "hsl(356,85%,43%)",
    personal: { min: 11.25, max: 22.0 },
    home: { min: 8.75, max: 9.65 },
    business: { min: 14.25, max: 18.5 },
    processing: "Up to 2%",
    maxTenure: "60 months",
  },
  {
    bank: "Kotak Mahindra Bank",
    abbr: "KOTAK",
    color: "hsl(41,90%,38%)",
    personal: { min: 10.99, max: 24.0 },
    home: { min: 8.75, max: 9.75 },
    business: { min: 16.0, max: 26.0 },
    processing: "Up to 2.5%",
    maxTenure: "60 months",
  },
  {
    bank: "Punjab National Bank",
    abbr: "PNB",
    color: "hsl(215,60%,30%)",
    personal: { min: 11.4, max: 16.95 },
    home: { min: 8.45, max: 10.25 },
    business: { min: 12.0, max: 17.0 },
    processing: "Up to 1%",
    maxTenure: "84 months",
    highlight: "Lowest Home Loan Overall",
  },
  {
    bank: "Bank of Baroda",
    abbr: "BOB",
    color: "hsl(0,70%,38%)",
    personal: { min: 11.4, max: 18.75 },
    home: { min: 8.4, max: 10.6 },
    business: { min: 11.85, max: 16.85 },
    processing: "Up to 2%",
    maxTenure: "84 months",
  },
  {
    bank: "Bajaj Finance",
    abbr: "BAJAJ",
    color: "hsl(199,100%,30%)",
    personal: { min: 11.0, max: 35.0 },
    home: { min: 8.7, max: 15.0 },
    business: { min: 14.0, max: 30.0 },
    processing: "Up to 3.93%",
    maxTenure: "84 months",
  },
];

const loanTypeLabels: Record<LoanType, string> = {
  personal: "Personal Loan",
  home: "Home Loan",
  business: "Business Loan",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4, ease: "easeOut" },
  }),
};

function RateBar({ value, min, max }: { value: number; min: number; max: number }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="w-full bg-[hsl(214,32%,91%)] rounded-full h-1.5 mt-1">
      <div
        className="h-1.5 rounded-full bg-[hsl(35,100%,55%)]"
        style={{ width: `${Math.min(100, Math.max(8, pct))}%` }}
      />
    </div>
  );
}

export default function Compare() {
  const [loanType, setLoanType] = useState<LoanType>("personal");

  const sorted = [...banks].sort(
    (a, b) => a[loanType].min - b[loanType].min
  );

  const lowestRate = sorted[0][loanType].min;
  const highestRate = sorted[sorted.length - 1][loanType].min;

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
          <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,65%)] mb-3">Bank Comparison</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Compare Loan Interest Rates
          </h1>
          <p className="mt-5 text-white/60 text-lg max-w-2xl mx-auto">
            We believe in transparency. Here's how our rates compare against major Indian banks — so you can choose what's best for you.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-[hsl(35,100%,55%)]/15 border border-[hsl(35,100%,55%)]/30 rounded-full px-4 py-1.5">
            <Info size={13} className="text-[hsl(35,100%,65%)]" />
            <span className="text-[hsl(35,100%,65%)] text-xs font-medium">Rates as of May 2026. Subject to change. Contact bank for exact rates.</span>
          </div>
        </motion.div>
      </section>

      {/* Loan Type Tabs */}
      <section className="bg-white border-b border-border sticky top-[64px] md:top-[80px] z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-3 overflow-x-auto no-scrollbar">
            {(Object.keys(loanTypeLabels) as LoanType[]).map((type) => (
              <button
                key={type}
                data-testid={`tab-${type}`}
                onClick={() => setLoanType(type)}
                className={cn(
                  "px-5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all",
                  loanType === type
                    ? "bg-[hsl(222,47%,11%)] text-white shadow-sm"
                    : "text-[hsl(222,47%,40%)] hover:bg-[hsl(222,47%,96%)]"
                )}
              >
                {loanTypeLabels[type]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Stats */}
      <section className="bg-[hsl(222,47%,97%)] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 sm:gap-8">
            <div className="text-center">
              <p className="text-xs text-[hsl(215,16%,55%)] font-medium uppercase tracking-wide">Lowest Rate</p>
              <p className="text-2xl font-extrabold text-[hsl(142,76%,36%)] mt-1">{lowestRate}%</p>
              <p className="text-xs text-[hsl(215,16%,55%)]">p.a. onwards</p>
            </div>
            <div className="text-center border-x border-border">
              <p className="text-xs text-[hsl(215,16%,55%)] font-medium uppercase tracking-wide">Banks Compared</p>
              <p className="text-2xl font-extrabold text-[hsl(222,47%,11%)] mt-1">{banks.length}</p>
              <p className="text-xs text-[hsl(215,16%,55%)]">Lenders</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-[hsl(215,16%,55%)] font-medium uppercase tracking-wide">Rate Range</p>
              <p className="text-2xl font-extrabold text-[hsl(222,47%,11%)] mt-1">{(highestRate - lowestRate).toFixed(2)}%</p>
              <p className="text-xs text-[hsl(215,16%,55%)]">Spread</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[hsl(222,47%,11%)]">
              {loanTypeLabels[loanType]} — Sorted by Lowest Rate
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-[hsl(215,16%,55%)]">
              <TrendingDown size={13} className="text-[hsl(142,76%,36%)]" />
              Best rate first
            </div>
          </div>

          <div className="space-y-3">
            {sorted.map((bank, i) => {
              const rate = bank[loanType];
              const isLowest = rate.min === lowestRate;
              return (
                <motion.div
                  key={bank.bank}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={fadeUp}
                  data-testid={`row-bank-${bank.abbr.toLowerCase()}`}
                >
                  <Card
                    className={cn(
                      "p-5 border transition-all duration-200 hover:shadow-md",
                      bank.isASY
                        ? "border-[hsl(35,100%,55%)] bg-[hsl(35,100%,99%)]"
                        : "border-border bg-white"
                    )}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      {/* Rank + Bank Name */}
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white text-xs font-extrabold"
                          style={{ backgroundColor: bank.color }}
                        >
                          {i + 1}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-extrabold text-[hsl(222,47%,11%)] text-sm">
                              {bank.bank}
                            </span>
                            {bank.isASY && (
                              <Badge className="bg-[hsl(35,100%,55%)] text-[hsl(222,47%,11%)] text-[10px] font-bold border-0 px-2 py-0">
                                Our Rate
                              </Badge>
                            )}
                            {isLowest && !bank.isASY && (
                              <Badge className="bg-[hsl(142,76%,93%)] text-[hsl(142,76%,30%)] text-[10px] font-bold border-0 px-2 py-0">
                                Lowest Rate
                              </Badge>
                            )}
                            {bank.highlight && (
                              <span className="text-[10px] text-[hsl(215,16%,55%)] hidden sm:inline">
                                {bank.highlight}
                              </span>
                            )}
                          </div>
                          <RateBar value={rate.min} min={lowestRate} max={highestRate + 1} />
                        </div>
                      </div>

                      {/* Rate */}
                      <div className="flex items-center gap-6 sm:gap-10 shrink-0">
                        <div className="text-center">
                          <p className="text-[10px] text-[hsl(215,16%,55%)] uppercase tracking-wide font-medium">Starting Rate</p>
                          <p
                            className={cn(
                              "text-xl font-extrabold",
                              isLowest ? "text-[hsl(142,76%,36%)]" : "text-[hsl(222,47%,11%)]"
                            )}
                          >
                            {rate.min}%
                          </p>
                          <p className="text-[10px] text-[hsl(215,16%,60%)]">p.a.</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] text-[hsl(215,16%,55%)] uppercase tracking-wide font-medium">Up To</p>
                          <p className="text-xl font-extrabold text-[hsl(215,16%,40%)]">{rate.max}%</p>
                          <p className="text-[10px] text-[hsl(215,16%,60%)]">p.a.</p>
                        </div>
                        <div className="text-center hidden md:block">
                          <p className="text-[10px] text-[hsl(215,16%,55%)] uppercase tracking-wide font-medium">Processing</p>
                          <p className="text-sm font-bold text-[hsl(222,47%,25%)]">{bank.processing}</p>
                        </div>
                        <div className="text-center hidden md:block">
                          <p className="text-[10px] text-[hsl(215,16%,55%)] uppercase tracking-wide font-medium">Max Tenure</p>
                          <p className="text-sm font-bold text-[hsl(222,47%,25%)]">{bank.maxTenure}</p>
                        </div>
                        {isLowest && (
                          <div className="hidden sm:flex items-center gap-1 bg-[hsl(142,76%,94%)] rounded-lg px-2.5 py-1.5">
                            <TrendingDown size={13} className="text-[hsl(142,76%,36%)]" />
                            <span className="text-xs font-bold text-[hsl(142,76%,30%)]">Best</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Table */}
      <section className="py-16 bg-[hsl(222,47%,97%)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-2">Full Comparison</p>
            <h2 className="text-2xl font-extrabold text-[hsl(222,47%,11%)]">All Loan Types Side-by-Side</h2>
          </motion.div>

          <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
            <table className="w-full text-sm" data-testid="table-comparison">
              <thead>
                <tr className="bg-[hsl(222,47%,11%)] text-white">
                  <th className="text-left px-5 py-4 font-bold text-xs uppercase tracking-wider">Bank / NBFC</th>
                  <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider">Personal Loan</th>
                  <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider">Home Loan</th>
                  <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider">Business Loan</th>
                  <th className="text-center px-4 py-4 font-bold text-xs uppercase tracking-wider hidden lg:table-cell">Processing Fee</th>
                </tr>
              </thead>
              <tbody>
                {banks.map((bank, i) => (
                  <motion.tr
                    key={bank.bank}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    data-testid={`table-row-${bank.abbr.toLowerCase()}`}
                    className={cn(
                      "border-t border-border transition-colors",
                      bank.isASY
                        ? "bg-[hsl(35,100%,98%)]"
                        : i % 2 === 0 ? "bg-white" : "bg-[hsl(222,47%,99%)]"
                    )}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[9px] font-extrabold shrink-0"
                          style={{ backgroundColor: bank.color }}
                        >
                          {bank.abbr.slice(0, 3)}
                        </div>
                        <div>
                          <p className="font-bold text-[hsl(222,47%,11%)]">{bank.bank}</p>
                          {bank.isASY && (
                            <p className="text-[10px] text-[hsl(35,100%,45%)] font-semibold">You are here</p>
                          )}
                        </div>
                      </div>
                    </td>
                    {(["personal", "home", "business"] as LoanType[]).map((type) => {
                      const r = bank[type];
                      const allMins = banks.map((b) => b[type].min);
                      const isMin = r.min === Math.min(...allMins);
                      return (
                        <td key={type} className="px-4 py-4 text-center">
                          <span
                            className={cn(
                              "font-extrabold text-base",
                              isMin ? "text-[hsl(142,76%,36%)]" : "text-[hsl(222,47%,20%)]"
                            )}
                          >
                            {r.min}%
                          </span>
                          <span className="text-[hsl(215,16%,60%)] text-xs"> – {r.max}%</span>
                          {isMin && (
                            <div className="flex justify-center mt-0.5">
                              <span className="text-[9px] font-bold text-[hsl(142,76%,36%)] bg-[hsl(142,76%,94%)] px-1.5 py-0.5 rounded">
                                LOWEST
                              </span>
                            </div>
                          )}
                        </td>
                      );
                    })}
                    <td className="px-4 py-4 text-center hidden lg:table-cell">
                      <span className="text-xs text-[hsl(215,16%,50%)] font-medium">{bank.processing}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-[hsl(215,16%,60%)] flex items-start gap-2">
            <Info size={12} className="shrink-0 mt-0.5" />
            Interest rates shown are indicative and based on publicly available data as of May 2026. Actual rates depend on your credit profile, income, and lender's assessment. Always verify directly with the bank before applying.
          </p>
        </div>
      </section>

      {/* Tips section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-2">Smart Tips</p>
            <h2 className="text-2xl font-extrabold text-[hsl(222,47%,11%)]">How to Get the Lowest Rate</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { tip: "Maintain a CIBIL score above 750 for best rates across all lenders." },
              { tip: "Compare total cost (rate + processing fee), not just the interest rate." },
              { tip: "Opt for shorter tenure to save on total interest paid over the loan period." },
              { tip: "Check for prepayment charges — zero-prepayment loans save money in the long run." },
            ].map((t, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`tip-${i}`}
              >
                <Card className="p-5 border border-border bg-white hover:shadow-md transition-shadow h-full">
                  <CheckCircle size={18} className="text-[hsl(35,100%,50%)] mb-3" />
                  <p className="text-sm text-[hsl(215,16%,37%)] leading-relaxed">{t.tip}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
