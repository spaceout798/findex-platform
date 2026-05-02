import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto py-20 px-4 text-gray-300 text-center">
        <h1 className="text-3xl font-bold text-gold-400 font-arabic mb-4">عن Findex</h1>
        <p>Findex هي أول منصة مصرية متخصصة في ربط مالكي المجوهرات بمحلات المجوهرات الموثوقة لاستعادة المجوهرات المفقودة والمسروقة.</p>
      </div>
      <Footer />
    </>
  );
}