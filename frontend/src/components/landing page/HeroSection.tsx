import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import dashboardHero from "@/assets/dashboard-hero.png";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,hsl(200_60%_80%/0.3)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-5 gap-12 items-center" dir="rtl">
          {/* Text - 3 cols */}
          <motion.div
            className="lg:col-span-3 text-right"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Live pulse */}
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-md border border-border bg-secondary text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary pulse-dot" />
              <span className="font-mono text-xs">نشط الآن: <span className="text-primary font-bold">2,481</span> عضو عبر جميع الصالات</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
              إدارة الجيم الخاص بك
              <br />
              <span className="text-gradient-primary">بسهولة واحترافية</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
              نظام متكامل لإدارة الأعضاء والاشتراكات والمدفوعات والتقارير في مكان واحد
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="xl">
                تجربة مجانية
              </Button>
              <Button variant="heroOutline" size="xl">
                <Play size={18} strokeWidth={1.5} />
                مشاهدة Demo
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <span className="font-mono">+450 جيم</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span>بدون بطاقة ائتمان</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span>14 يوم مجاناً</span>
            </div>
          </motion.div>

          {/* Dashboard image - 2 cols */}
          <motion.div
            className="lg:col-span-2 relative"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative glow-orange rounded-lg overflow-hidden border border-border">
              <img
                src={dashboardHero}
                alt="لوحة تحكم نظام X-GYM"
                className="w-full rounded-lg"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
