import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto py-20 px-4 text-gray-300">
        <h1 className="text-3xl font-bold text-gold-400 font-arabic mb-8">سياسة الخصوصية</h1>
        <p>هذه صفحة تجريبية لسياسة الخصوصية. يجب تخصيصها وفقًا للقوانين المصرية.</p>
      </div>
      <Footer />
    </>
  );
}