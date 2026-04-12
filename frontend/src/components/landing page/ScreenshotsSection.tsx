import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dashboardHero from "@/assets/dashboard-hero.png";
import dashboardMembers from "@/assets/dashboard-members.png";
import dashboardSubs from "@/assets/dashboard-subscriptions.png";
import dashboardReports from "@/assets/dashboard-reports.png";

const screenshots = [
  { label: "لوحة التحكم", src: dashboardHero },
  { label: "صفحة الأعضاء", src: dashboardMembers },
  { label: "الاشتراكات", src: dashboardSubs },
  { label: "التقارير", src: dashboardReports },
];

const ScreenshotsSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="screenshots" className="py-32 border-t border-border" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          شاهد النظام من الداخل
        </motion.h2>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {screenshots.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                active === i
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Image */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="rounded-lg border border-border overflow-hidden glow-orange"
            >
              <img
                src={screenshots[active].src}
                alt={screenshots[active].label}
                className="w-full"
                loading="lazy"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ScreenshotsSection;
