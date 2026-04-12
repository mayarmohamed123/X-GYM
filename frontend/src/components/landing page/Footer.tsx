import { MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-16" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Logo */}
          <div>
            <a href="#hero" className="font-display text-xl font-bold tracking-tighter">
              <span className="text-primary">X-</span>
              <span className="text-foreground">GYM</span>
            </a>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              نظام إدارة الجيمات الأكثر تطوراً في المنطقة
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-sm mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#hero" className="hover:text-foreground transition-colors">الرئيسية</a></li>
              <li><a href="#features" className="hover:text-foreground transition-colors">المميزات</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">الأسعار</a></li>
              <li><a href="#contact" className="hover:text-foreground transition-colors">تواصل معنا</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="https://wa.me/01000000000" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <MessageCircle size={16} strokeWidth={1.5} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:info@xgym.com" className="hover:text-foreground transition-colors">
                  info@xgym.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © 2026 X-GYM System. جميع الحقوق محفوظة.
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/01000000000"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-[hsl(142_70%_45%)] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} strokeWidth={1.5} className="text-foreground" />
      </a>
    </footer>
  );
};

export default Footer;
