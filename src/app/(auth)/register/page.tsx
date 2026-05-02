'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { Role } from '@prisma/client';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER' as Role,
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'حدث خطأ');
    } else {
      router.push('/login');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-navy-800 border border-navy-700 rounded-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gold-400 font-arabic">إنشاء حساب</h1>
          <p className="text-gray-400 mt-2">انضم إلى Findex وابدأ في حماية مجوهراتك</p>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-500/30 text-red-400 rounded-lg p-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">الاسم</label>
            <input type="text" name="name" required value={form.name} onChange={handleChange}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">البريد الإلكتروني</label>
            <input type="email" name="email" required value={form.email} onChange={handleChange}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">رقم الهاتف</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">نوع الحساب</label>
            <select name="role" value={form.role} onChange={handleChange}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none">
              <option value="USER">مستخدم عادي</option>
              <option value="SHOP">محل مجوهرات</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">كلمة المرور</label>
            <input type="password" name="password" required value={form.password} onChange={handleChange}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none" />
          </div>
          <Button type="submit" variant="gold" size="md" className="w-full" disabled={loading}>
            {loading ? 'جاري التسجيل...' : 'إنشاء حساب'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          لديك حساب بالفعل؟{' '}
          <Link href="/login" className="text-gold-400 hover:text-gold-300 underline">
            تسجيل الدخول
          </Link>
        </div>
      </div>
    </div>
  );
}