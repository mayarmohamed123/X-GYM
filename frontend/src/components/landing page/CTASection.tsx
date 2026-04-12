import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section id="contact" className="py-32 border-t border-border" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-3xl mx-auto text-center p-12 rounded-md border border-border bg-card relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[radial-gradient(ellipse,hsl(200_60%_80%/0.3)_0%,transparent_70%)] pointer-events-none" />

          <h2 className="text-3xl md:text-4xl font-bold mb-4 relative z-10">
            ابدأ إدارة الجيم الخاص بك
            <br />
            <span className="text-gradient-primary">بطريقة احترافية</span>
          </h2>
          <p className="text-muted-foreground mb-8 relative z-10">
            جرب النظام مجاناً لمدة 14 يوم بدون أي التزام
          </p>
          <Button variant="hero" size="xl" className="relative z-10">
            جرب النظام مجاناً
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
