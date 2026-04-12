import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    text: "النظام وفر علينا وقت كبير وسهل متابعة الاشتراكات بشكل ممتاز",
    name: "كابتن محمد",
    role: "Gym Owner - القاهرة",
  },
  {
    text: "أفضل نظام إدارة استخدمته، التقارير المالية ساعدتنا في اتخاذ قرارات أفضل",
    name: "كابتن أحمد",
    role: "Gym Owner - الإسكندرية",
  },
  {
    text: "الدعم الفني ممتاز والنظام سهل الاستخدام جداً حتى للموظفين الجدد",
    name: "كابتن سارة",
    role: "Gym Manager - الجيزة",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-32 border-t border-border" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          آراء العملاء
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-md bg-card border border-border"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={16} strokeWidth={1.5} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <p className="font-display font-bold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
