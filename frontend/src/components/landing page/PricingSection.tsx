import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    monthly: 250,
    yearly: 2500,
    popular: false,
    features: ["حتى 200 عضو", "إدارة الاشتراكات", "تقارير أساسية"],
    cta: "اشترك الآن",
  },
  {
    name: "Pro",
    monthly: 450,
    yearly: 4500,
    popular: true,
    features: ["أعضاء غير محدود", "تقارير كاملة", "إدارة المدربين", "دعم فني مميز"],
    cta: "اشترك الآن",
  },
  {
    name: "Enterprise",
    monthly: null,
    yearly: null,
    popular: false,
    features: ["فروع متعددة", "تطبيق موبايل", "تخصيص النظام", "مدير حساب مخصص"],
    cta: "تواصل معنا",
  },
];

const PricingSection = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-32 border-t border-border" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">الأسعار</h2>
          <p className="text-muted-foreground text-lg mb-8">اختر الباقة المناسبة لجيمك</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-secondary p-1 rounded-md">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-sm text-sm font-medium transition-all duration-300 ${
                !yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              شهري
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-sm text-sm font-medium transition-all duration-300 ${
                yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              سنوي (خصم 17%)
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`relative p-6 rounded-md border transition-colors ${
                plan.popular
                  ? "border-primary/50 carbon-pattern"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 right-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-sm">
                  ⭐ الأكثر استخداماً
                </div>
              )}

              <h3 className="font-display font-bold text-xl mb-2">{plan.name}</h3>

              {plan.monthly ? (
                <div className="mb-6">
                  <span className="font-mono text-3xl font-bold text-primary">
                    {yearly ? plan.yearly : plan.monthly}
                  </span>
                  <span className="text-muted-foreground text-sm mr-1">
                    جنيه / {yearly ? "سنة" : "شهر"}
                  </span>
                </div>
              ) : (
                <div className="mb-6">
                  <span className="font-display text-2xl font-bold text-muted-foreground">سعر مخصص</span>
                </div>
              )}

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check size={16} strokeWidth={1.5} className="text-primary shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
