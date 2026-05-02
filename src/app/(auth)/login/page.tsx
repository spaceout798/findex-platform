'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    } else {
      router.push('/');
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-navy-800 border border-navy-700 rounded-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gold-400 font-arabic">تسجيل الدخول</h1>
          <p className="text-gray-400 mt-2">مرحباً بك مجدداً في Findex</p>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-500/30 text-red-400 rounded-lg p-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none transition"
              placeholder="example@findex.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              كلمة المرور
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none transition"
              placeholder="••••••••"
            />
          </div>

          <Button type="submit" variant="gold" size="md" className="w-full" disabled={loading}>
            {loading ? 'جاري الدخول...' : 'دخول'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          ليس لديك حساب؟{' '}
          <Link href="/register" className="text-gold-400 hover:text-gold-300 underline">
            إنشاء حساب جديد
          </Link>
        </div>
      </div>
    </div>
  );
}