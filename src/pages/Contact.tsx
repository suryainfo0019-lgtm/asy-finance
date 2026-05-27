import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "1800-103-2292",
    sub: "Toll Free | Mon–Sat, 9 AM–7 PM",
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "support@asyfinance.in",
    sub: "We respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Headquarters",
    detail: "ASY Finance Tower",
    sub: "Bund Garden Road, Pune – 411001, Maharashtra",
  },
  {
    icon: Clock,
    title: "Working Hours",
    detail: "Mon – Saturday",
    sub: "9:00 AM to 7:00 PM IST",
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

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit mobile number";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="overflow-x-hidden pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[hsl(222,47%,10%)] to-[hsl(222,47%,18%)] py-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,65%)] mb-3">Get In Touch</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            We're Here to Help
          </h1>
          <p className="mt-5 text-white/60 text-lg">
            Questions about a loan? Need help with your application? Our team is ready for you.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-[hsl(222,47%,97%)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                data-testid={`card-contact-${c.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <Card className="p-6 border border-border bg-white text-center hover:shadow-md transition-shadow h-full">
                  <div className="w-12 h-12 rounded-xl bg-[hsl(222,47%,11%)] flex items-center justify-center mx-auto mb-4">
                    <c.icon size={18} className="text-[hsl(35,100%,55%)]" />
                  </div>
                  <h4 className="font-bold text-[hsl(222,47%,11%)] text-sm mb-1">{c.title}</h4>
                  <p className="font-semibold text-[hsl(222,47%,20%)] text-sm">{c.detail}</p>
                  <p className="text-xs text-[hsl(215,16%,60%)] mt-1">{c.sub}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(35,100%,45%)] mb-3">Contact Form</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[hsl(222,47%,11%)]">
              Send Us a Message
            </h2>
            <p className="mt-3 text-[hsl(215,16%,47%)]">
              Fill out the form below and our team will get back to you within one business day.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-8 border border-border bg-white shadow-sm">
              {submitted ? (
                <div
                  data-testid="success-message"
                  className="flex flex-col items-center text-center py-12 gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[hsl(142,76%,94%)] flex items-center justify-center">
                    <CheckCircle size={32} className="text-[hsl(142,76%,36%)]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[hsl(222,47%,11%)]">Message Sent!</h3>
                  <p className="text-[hsl(215,16%,47%)] max-w-sm">
                    Thank you for reaching out. Our team will contact you at <strong>{form.email}</strong> within 24 hours.
                  </p>
                  <Button
                    data-testid="button-send-another"
                    onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", message: "" }); }}
                    variant="outline"
                    className="mt-4"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="input-name" className="text-sm font-semibold text-[hsl(222,47%,25%)]">
                        Full Name *
                      </Label>
                      <Input
                        id="input-name"
                        data-testid="input-name"
                        placeholder="Rahul Gupta"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={errors.name ? "border-destructive" : ""}
                      />
                      {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="input-phone" className="text-sm font-semibold text-[hsl(222,47%,25%)]">
                        Mobile Number *
                      </Label>
                      <Input
                        id="input-phone"
                        data-testid="input-phone"
                        placeholder="9876543210"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={errors.phone ? "border-destructive" : ""}
                      />
                      {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="input-email" className="text-sm font-semibold text-[hsl(222,47%,25%)]">
                      Email Address *
                    </Label>
                    <Input
                      id="input-email"
                      data-testid="input-email"
                      placeholder="rahul@example.com"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="input-message" className="text-sm font-semibold text-[hsl(222,47%,25%)]">
                      Message *
                    </Label>
                    <Textarea
                      id="input-message"
                      data-testid="input-message"
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={errors.message ? "border-destructive" : ""}
                    />
                    {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    data-testid="button-submit-contact"
                    size="lg"
                    className="w-full bg-[hsl(222,47%,11%)] hover:bg-[hsl(222,47%,18%)] text-white font-bold border-0 shadow-md h-12"
                  >
                    Send Message
                  </Button>

                  <p className="text-xs text-center text-[hsl(215,16%,60%)]">
                    By submitting, you agree to our Privacy Policy. We do not share your data with third parties.
                  </p>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
