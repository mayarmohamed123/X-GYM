import { motion } from "framer-motion";
import { Users, CreditCard, QrCode, BarChart3, Wallet, Dumbbell } from "lucide-react";

const features = [
  { icon: Users, title: "إدارة الأعضاء", desc: "بيانات كاملة لكل عضو مع سجل الحضور والاشتراكات" },
  { icon: CreditCard, title: "إدارة الاشتراكات", desc: "تنبيه انتهاء الاشتراك وتجديد تلقائي" },
  { icon: QrCode, title: "تسجيل الدخول", desc: "تسجيل حضور بـ QR Code أو باركود" },
  { icon: BarChart3, title: "التقارير", desc: "تقارير مالية كاملة ومفصلة" },
  { icon: Wallet, title: "المدفوعات", desc: "متابعة الإيرادات والمصروفات بدقة" },
  { icon: Dumbbell, title: "إدارة المدربين", desc: "تنظيم الكلاسات والجداول الزمنية" },
];

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-32 border-t border-border" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">مميزات النظام</h2>
          <p className="text-muted-foreground text-lg">كل ما تحتاجه لإدارة جيمك في مكان واحد</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group p-6 rounded-md bg-card border border-border hover:border-primary/50 transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-md bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <f.icon size={20} strokeWidth={1.5} className="text-primary" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
