'use client';
import { Suspense } from 'react';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, verifyOTP } = useAuth();

  const [step, setStep] = useState('login'); // 'login' | 'otp'
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Invalid email';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const data = await login({ email, password });
      if (data.requireOTP) {
        setStep('otp');
        toast.success('OTP sent to your email');
      } else {
        toast.success('Welcome back!');
        router.push(searchParams.get('redirect') || '/');
      }
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleOTP = async (e) => {
    e.preventDefault();
    if (!otp) { toast.error('Enter OTP'); return; }
    setLoading(true);
    try {
      await verifyOTP({ email, otp });
      toast.success('Login successful!');
      router.push(searchParams.get('redirect') || '/');
    } catch (err) {
      toast.error(err.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-8">
      {step === 'login' ? (
        <form onSubmit={handleLogin} className="space-y-5">
          <Input label="Email Address" type="email" value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" error={errors.email} />
          <div className="relative">
            <Input label="Password" type={showPass ? 'text' : 'password'} value={password}
              onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" error={errors.password} />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-9 text-text-muted hover:text-white">
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <Button type="submit" loading={loading} className="w-full" size="lg">Sign In</Button>
        </form>
      ) : (
        <form onSubmit={handleOTP} className="space-y-5">
          <p className="text-text-secondary text-sm text-center">Enter the OTP sent to <span className="text-accent">{email}</span></p>
          <Input label="OTP Code" value={otp} onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP" maxLength={6} className="text-center text-2xl tracking-widest" />
          <Button type="submit" loading={loading} className="w-full" size="lg">Verify OTP</Button>
          <button type="button" onClick={() => setStep('login')} className="w-full text-text-muted text-sm hover:text-white">
            ← Back to login
          </button>
        </form>
      )}

      <div className="gold-divider" />
      <p className="text-center text-text-secondary text-sm">
        Don't have an account?{' '}
        <Link href="/auth/register" className="text-accent hover:text-accent-light">Create one</Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12"
      style={{ background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0f0f1a 70%)' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif luxury-heading mb-2">Welcome Back</h1>
          <p className="text-text-secondary">Sign in to your Prayuj account</p>
        </div>
        <Suspense fallback={<div className="glass-card rounded-2xl p-8 text-center text-text-muted">Loading...</div>}>
          <LoginForm />
        </Suspense>
      </motion.div>
    </div>
  );
}
