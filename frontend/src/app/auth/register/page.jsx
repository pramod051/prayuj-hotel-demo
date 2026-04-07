'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone) e.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(form.phone)) e.phone = 'Enter valid 10-digit phone';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Please login.');
      router.push('/auth/login');
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12"
      style={{ background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0f0f1a 70%)' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif luxury-heading mb-2">Create Account</h1>
          <p className="text-text-secondary">Join Prayuj Hotel for exclusive benefits</p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Full Name" value={form.name} onChange={set('name')} placeholder="John Doe" error={errors.name} />
            <Input label="Email Address" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" error={errors.email} />
            <Input label="Phone Number" type="tel" value={form.phone} onChange={set('phone')} placeholder="9876543210" error={errors.phone} />
            <div className="relative">
              <Input label="Password" type={showPass ? 'text' : 'password'} value={form.password}
                onChange={set('password')} placeholder="Min. 6 characters" error={errors.password} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-9 text-text-muted hover:text-white">
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <Button type="submit" loading={loading} className="w-full" size="lg">Create Account</Button>
          </form>

          <div className="gold-divider" />
          <p className="text-center text-text-secondary text-sm">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-accent hover:text-accent-light">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
