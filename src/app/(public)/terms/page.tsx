import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto py-20 px-4 text-gray-300">
        <h1 className="text-3xl font-bold text-gold-400 font-arabic mb-8">الشروط والأحكام</h1>
        <p>هذه صفحة تجريبية للشروط والأحكام. يجب تخصيصها وفقًا للقوانين المصرية.</p>
      </div>
      <Footer />
    </>
  );
}