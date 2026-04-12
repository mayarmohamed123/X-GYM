import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const activityTypes = [
  "جيم",
  "مركز علاج طبيعى",
  "نادى رياضى",
  "مركز يوجا",
  "مركز لياقة بدنية",
  "أكاديمية رياضية",
  "أخرى",
];

const branchOptions = [
  { value: "one", label: "فرع واحد" },
  { value: "more", label: "أكثر من فرع" },
  { value: "multiple", label: "فروع متعددة" },
];

const demoSchema = z.object({
  clientName: z.string().trim().min(1, "يرجى إدخال اسم العميل").max(100, "الاسم طويل جداً"),
  facilityName: z.string().trim().min(1, "يرجى إدخال اسم المنشأة").max(100, "الاسم طويل جداً"),
  phone: z.string().trim().min(8, "رقم الهاتف غير صحيح").max(20, "رقم الهاتف طويل جداً").regex(/^[0-9+\-\s()]+$/, "رقم الهاتف غير صحيح"),
  city: z.string().trim().min(1, "يرجى إدخال المدينة").max(50, "اسم المدينة طويل جداً"),
  activityType: z.string().min(1, "يرجى اختيار نوع النشاط"),
  branches: z.string().min(1, "يرجى اختيار عدد الفروع"),
  notes: z.string().max(500, "الملاحظات طويلة جداً").optional(),
});

type DemoFormData = z.infer<typeof demoSchema>;

const RequestDemoSection = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormData, string>>>({});
  const [form, setForm] = useState<DemoFormData>({
    clientName: "",
    facilityName: "",
    phone: "",
    city: "",
    activityType: "",
    branches: "",
    notes: "",
  });

  const handleChange = (field: keyof DemoFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = demoSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof DemoFormData, string>> = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof DemoFormData;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast({ title: "تم إرسال الطلب بنجاح", description: "سنتواصل معك قريباً" });
  };

  if (submitted) {
    return (
      <section id="request-demo" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-lg mx-auto text-center space-y-6"
          >
            <CheckCircle className="w-20 h-20 text-primary mx-auto" />
            <h3 className="text-2xl font-bold text-foreground font-display">تم إرسال طلبك بنجاح!</h3>
            <p className="text-muted-foreground">سيتواصل معك فريقنا خلال 24 ساعة</p>
            <Button variant="hero" onClick={() => { setSubmitted(false); setForm({ clientName: "", facilityName: "", phone: "", city: "", activityType: "", branches: "", notes: "" }); }}>
              إرسال طلب آخر
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="request-demo" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
            طلب <span className="text-primary">عرض</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            املأ النموذج التالي وسيتواصل معك فريقنا لعرض النظام
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-6 md:p-10 space-y-5"
          dir="rtl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Client Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">اسم العميل *</label>
              <Input
                placeholder="أدخل اسمك"
                value={form.clientName}
                onChange={(e) => handleChange("clientName", e.target.value)}
                className={errors.clientName ? "border-destructive" : ""}
              />
              {errors.clientName && <p className="text-xs text-destructive">{errors.clientName}</p>}
            </div>

            {/* Facility Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">اسم المنشأة *</label>
              <Input
                placeholder="اسم الجيم أو المركز"
                value={form.facilityName}
                onChange={(e) => handleChange("facilityName", e.target.value)}
                className={errors.facilityName ? "border-destructive" : ""}
              />
              {errors.facilityName && <p className="text-xs text-destructive">{errors.facilityName}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">رقم الهاتف *</label>
              <Input
                placeholder="01xxxxxxxxx"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className={errors.phone ? "border-destructive" : ""}
              />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">المدينة *</label>
              <Input
                placeholder="القاهرة"
                value={form.city}
                onChange={(e) => handleChange("city", e.target.value)}
                className={errors.city ? "border-destructive" : ""}
              />
              {errors.city && <p className="text-xs text-destructive">{errors.city}</p>}
            </div>

            {/* Activity Type */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">نوع النشاط *</label>
              <Select value={form.activityType} onValueChange={(v) => handleChange("activityType", v)}>
                <SelectTrigger className={errors.activityType ? "border-destructive" : ""}>
                  <SelectValue placeholder="اختر نوع النشاط" />
                </SelectTrigger>
                <SelectContent>
                  {activityTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.activityType && <p className="text-xs text-destructive">{errors.activityType}</p>}
            </div>

            {/* Branches */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">عدد الفروع *</label>
              <Select value={form.branches} onValueChange={(v) => handleChange("branches", v)}>
                <SelectTrigger className={errors.branches ? "border-destructive" : ""}>
                  <SelectValue placeholder="اختر عدد الفروع" />
                </SelectTrigger>
                <SelectContent>
                  {branchOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.branches && <p className="text-xs text-destructive">{errors.branches}</p>}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">ملاحظات أخرى</label>
            <Textarea
              placeholder="أي تفاصيل إضافية تريد مشاركتها..."
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              className={errors.notes ? "border-destructive" : ""}
              rows={3}
            />
            {errors.notes && <p className="text-xs text-destructive">{errors.notes}</p>}
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full gap-2">
            <Send className="w-4 h-4" />
            إرسال الطلب
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default RequestDemoSection;
