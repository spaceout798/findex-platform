import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <section className="max-w-2xl mx-auto py-20 px-4">
        <Card>
          <h1 className="text-3xl font-bold text-gold-400 text-center font-arabic mb-8">اتصل بنا</h1>
          <form className="space-y-6">
            <Input label="الاسم" id="name" required />
            <Input label="البريد الإلكتروني" type="email" id="email" required />
            <Input label="رقم الهاتف" type="tel" id="phone" />
            <textarea
              rows={4}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg p-3 text-white resize-none"
              placeholder="رسالتك..."
            />
            <Button type="submit" variant="gold" size="md" className="w-full">
              إرسال
            </Button>
          </form>
        </Card>
      </section>
      <Footer />
    </>
  );
}