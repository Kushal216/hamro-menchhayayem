'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import PasswordInput from './PasswordInput';
import createLog from '@/lib/createLog';
import Image from 'next/image';
import Link from 'next/link';
import { MdArrowForward, MdLockOutline, MdMailOutline } from 'react-icons/md';
import AdminThemeToggle from './AdminThemeToggle';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/v1/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'लगइन गर्न सकिएन।');
      }

      toast.success('लगइन सफल भयो।');
      await createLog('login');
      router.replace('/admin');
    } catch (error) {
      const message = error.message || 'लगइन गर्दा समस्या आयो।';
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-app-bg p-4 sm:p-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-xl lg:min-h-[620px] lg:grid-cols-[1fr_0.92fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-brand-teal p-10 text-white lg:flex xl:p-14">
          <div
            aria-hidden="true"
            className="absolute -right-28 -top-24 size-80 rounded-full border-[40px] border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-36 -left-20 size-96 rounded-full border-[48px] border-white/10"
          />
          <div className="relative flex items-center gap-4">
            <Image
              src="/images/logo.webp"
              alt="मेन्छयायेम गाउँपालिकाको लोगो"
              width={64}
              height={64}
              className="size-16 rounded-full border border-white/30 object-cover"
              priority
            />
            <div>
              <p className="text-sm text-white/75">हाम्रो</p>
              <p className="text-2xl font-bold">मेन्छयायेम</p>
            </div>
          </div>

          <div className="relative max-w-md">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/75">
              प्रशासन कार्यक्षेत्र
            </p>
            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              समुदायको कथा, एउटै ठाउँमा।
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-white/80">
              मेन्छयायेम गाउँपालिकाको सार्वजनिक सामग्री र जानकारी सुरक्षित रूपमा
              व्यवस्थापन गर्नुहोस्।
            </p>
          </div>

          <p className="relative text-sm text-white/70">
            सुरक्षित प्रशासनिक पहुँच · हाम्रो मेन्छयायेम
          </p>
        </section>

        <section className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <div className="mb-10 flex items-center justify-between gap-4 lg:mb-12">
            <div className="flex items-center gap-3 lg:hidden">
              <Image
                src="/images/logo.webp"
                alt="मेन्छयायेम गाउँपालिकाको लोगो"
                width={48}
                height={48}
                className="size-12 rounded-full object-cover"
                priority
              />
              <span className="font-semibold text-text-primary">
                हाम्रो मेन्छयायेम
              </span>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <AdminThemeToggle language="ne" />
              <Link
                href="/"
                className="rounded-md text-sm font-medium text-text-secondary transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
              >
                सार्वजनिक साइटमा फर्कनुहोस्
              </Link>
            </div>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-brand-accent">
              ADMINISTRATOR ACCESS
            </p>
            <h2 className="text-3xl font-bold leading-tight text-text-primary">
              फेरि स्वागत छ
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              आफ्नो प्रशासनिक खातामा प्रवेश गर्न विवरण भर्नुहोस्।
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="admin-email"
                className="text-sm font-medium text-text-primary"
              >
                इमेल ठेगाना
              </label>
              <div className="relative">
                <MdMailOutline
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xl text-text-meta"
                />
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  value={email}
                  required
                  autoComplete="username"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  className="min-h-12 w-full rounded-lg border border-border-subtle bg-app-bg py-3 pl-11 pr-3 text-sm text-text-primary placeholder:text-text-meta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="text-sm font-medium text-text-primary"
              >
                पासवर्ड
              </label>
              <div className="relative">
                <MdLockOutline
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-xl text-text-meta"
                />
                <PasswordInput
                  id="admin-password"
                  password={password}
                  setPassword={setPassword}
                  autoComplete="current-password"
                  required
                  disabled={isSubmitting}
                  className="pl-11"
                />
              </div>
            </div>

            {errorMessage && (
              <p
                id="login-error"
                role="alert"
                className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-teal px-4 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'प्रवेश हुँदैछ…' : 'सुरक्षित रूपमा प्रवेश गर्नुहोस्'}
              {!isSubmitting && (
                <MdArrowForward aria-hidden="true" className="text-xl" />
              )}
            </button>
          </form>

          <p className="mt-8 flex items-center justify-center gap-2 text-xs text-text-meta">
            <MdLockOutline aria-hidden="true" />
            तपाईंको लगइन विवरण सुरक्षित रूपमा प्रयोग गरिन्छ।
          </p>
        </section>
      </div>
    </div>
  );
}
