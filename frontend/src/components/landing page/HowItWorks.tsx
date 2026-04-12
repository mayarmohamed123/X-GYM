import { motion } from "framer-motion";
import { UserPlus, ClipboardList, TrendingUp } from "lucide-react";

const steps = [
  { icon: UserPlus, num: "01", title: "سجل الجيم الخاص بك", desc: "أنشئ حسابك وأضف بيانات الجيم في دقائق" },
  { icon: ClipboardList, num: "02", title: "أضف الأعضاء والاشتراكات", desc: "أدخل بيانات الأعضاء وحدد خطط الاشتراك" },
  { icon: TrendingUp, num: "03", title: "تابع الجيم بسهولة", desc: "راقب الإيرادات والحضور والاشتراكات من لوحة التحكم" },
];

const HowItWorks = () => {
  return (
    <section className="py-32 border-t border-border" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          كيف يعمل النظام
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center p-6"
            >
              <div className="font-mono text-4xl font-bold text-primary/20 mb-4">{s.num}</div>
              <div className="w-14 h-14 rounded-md bg-secondary flex items-center justify-center mx-auto mb-4">
                <s.icon size={24} strokeWidth={1.5} className="text-primary" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
