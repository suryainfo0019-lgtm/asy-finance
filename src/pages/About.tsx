import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Target, Eye, Heart, Users, Award, Globe, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const milestones = [
  { year: "2010", title: "Founded in Pune", desc: "ASY Finance Ltd. was incorporated with a mission to democratize credit for every Indian." },
  { year: "2013", title: "RBI Registration", desc: "Received full NBFC registration from the Reserve Bank of India." },
  { year: "2016", title: "1 Million Customers", desc: "Crossed the milestone of 1 million satisfied customers across India." },
  { year: "2019", title: "Digital Transformation", desc: "Launched fully paperless digital loan journey — 100% online processing." },
  { year: "2022", title: "CRISIL AA+ Rating", desc: "Received CRISIL AA+ credit rating, affirming financial strength and stability." },
  { year: "2024", title: "3.8M+ Customers", desc: "Expanded to 550+ cities with over 3.8 million active customers." },
];

const values = [
  { icon: Target, title: "Mission", desc: "To make financial services accessible, affordable, and transparent for every Indian." },
  { icon: Eye, title: "Vision", desc: "A financially inclusive India where credit and savings are within reach of all." },
  { icon: Heart, title: "Values", desc: "Integrity, customer-first thinking, innovation, and unwavering compliance." },
];

const leadership = [
  { name: "Ashwin Sharma", role: "Managing Director & CEO", initials: "AS" },
  { name: "Sunita Yadav", role: "Chief Financial Officer", initials: "SY" },
  { name: "Yash Mehta", role: "Chief Technology Officer", initials: "YM" },
];

const keyNumbers = [
  { icon: Users, value: "3.8M+", label: "Active Customers" },
  { icon: Globe, value: "550+", label: "Cities & Towns" },
  { icon: TrendingUp, value: "₹62,000 Cr+", label: "Loans Disbursed" },
  { icon: Award, value: "14", label: "Years of Trust" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.45, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <div className="overflow-x-hidden pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[hsl(222,47%,10%)] to-[hsl(222,47%,18%)] py-24 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,65%)] mb-3">Our Story</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Trusted by Millions,<br />Built for India
          </h1>
          <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            ASY Finance was founded with one conviction: that access to fair financial services should not be a privilege. Today, we serve 3.8 million customers across India.
          </p>
        </motion.div>
      </section>

      {/* Key Numbers */}
      <section className="bg-[hsl(35,100%,55%)] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {keyNumbers.map((n, i) => (
              <motion.div
                key={n.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
                data-testid={`stat-about-${n.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <p className="text-3xl font-extrabold text-[hsl(222,47%,11%)]">{n.value}</p>
                <p className="text-sm font-semibold text-[hsl(222,47%,25%)] mt-1">{n.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">Our Foundation</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
              Purpose-Driven Finance
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`card-value-${v.title.toLowerCase()}`}
              >
                <Card className="p-8 border border-border text-center hover:shadow-md transition-shadow bg-white h-full">
                  <div className="w-14 h-14 rounded-2xl bg-[hsl(222,47%,11%)] flex items-center justify-center mx-auto mb-5">
                    <v.icon size={24} className="text-[hsl(35,100%,55%)]" />
                  </div>
                  <h3 className="font-extrabold text-[hsl(222,47%,11%)] text-lg mb-3">{v.title}</h3>
                  <p className="text-sm text-[hsl(215,16%,47%)] leading-relaxed">{v.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[hsl(222,47%,97%)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">Our Journey</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
              14 Years of Growth
            </h2>
          </motion.div>
          <div className="space-y-0">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-6 group"
                data-testid={`milestone-${m.year}`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[hsl(222,47%,11%)] flex items-center justify-center shrink-0 group-hover:bg-[hsl(35,100%,55%)] transition-colors">
                    <span className="text-xs font-bold text-white group-hover:text-[hsl(222,47%,11%)]">
                      {m.year.slice(2)}
                    </span>
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-px flex-1 bg-[hsl(214,32%,87%)] my-1" />
                  )}
                </div>
                <div className="pb-8">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[hsl(35,100%,45%)]">{m.year}</span>
                    <h4 className="font-extrabold text-[hsl(222,47%,11%)] text-base">{m.title}</h4>
                  </div>
                  <p className="text-sm text-[hsl(215,16%,47%)] mt-1 leading-relaxed">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">Leadership</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
              The Team Behind ASY Finance
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-6">
            {leadership.map((l, i) => (
              <motion.div
                key={l.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`card-leader-${l.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                <Card className="p-8 border border-border text-center hover:shadow-md transition-shadow bg-white">
                  <div className="w-20 h-20 rounded-2xl bg-[hsl(222,47%,11%)] flex items-center justify-center mx-auto mb-5">
                    <span className="text-2xl font-extrabold text-[hsl(35,100%,55%)]">{l.initials}</span>
                  </div>
                  <h4 className="font-extrabold text-[hsl(222,47%,11%)] text-base">{l.name}</h4>
                  <p className="text-xs text-[hsl(215,16%,60%)] mt-1 font-medium">{l.role}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[hsl(35,100%,55%)] py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl font-extrabold text-[hsl(222,47%,11%)]">
            Be Part of the ASY Finance Family
          </h2>
          <p className="mt-4 text-[hsl(222,47%,25%)]">
            Join millions of Indians who trust ASY Finance for their financial journey.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,18%)] text-white font-bold px-10 h-12 text-base border-0 shadow-md"
          >
            <Link href="/loans" data-testid="button-about-cta">
              Explore Products <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
