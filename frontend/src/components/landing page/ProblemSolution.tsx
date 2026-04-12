import { motion } from "framer-motion";
import { XCircle, CheckCircle } from "lucide-react";

const problems = [
  "ضياع بيانات المشتركين",
  "صعوبة متابعة الاشتراكات",
  "عدم معرفة الإيرادات بدقة",
  "إدارة يدوية مرهقة",
];

const solutions = [
  "إدارة كاملة للأعضاء",
  "متابعة الاشتراكات تلقائياً",
  "تقارير مالية فورية",
  "نظام آلي متكامل",
];

const slideIn = {
  hidden: { opacity: 0, x: 30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

const ProblemSolution = () => {
  return (
    <section className="py-32 border-t border-border" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          مشاكل إدارة الجيم التقليدية
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Problems */}
          <div className="space-y-4">
            {problems.map((p, i) => (
              <motion.div
                key={p}
                custom={i}
                variants={slideIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center gap-3 p-4 rounded-md bg-card border border-border border-t-2 border-t-destructive"
              >
                <XCircle size={20} strokeWidth={1.5} className="text-destructive shrink-0" />
                <span className="text-sm text-muted-foreground">{p}</span>
              </motion.div>
            ))}
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary mb-2">الحل مع X-GYM</h3>
            {solutions.map((s, i) => (
              <motion.div
                key={s}
                custom={i}
                variants={slideIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center gap-3 p-4 rounded-md bg-card border border-border border-t-2 border-t-primary"
              >
                <CheckCircle size={20} strokeWidth={1.5} className="text-primary shrink-0" />
                <span className="text-sm text-foreground">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
