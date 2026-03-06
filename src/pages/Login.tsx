import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { GraduationCap, LogIn, User, Mail, Lock } from 'lucide-react';

const Login = () => {
  const login = useAppStore((state) => state.login);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      login(name, email);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center mb-6 shadow-2xl shadow-indigo-500/40 rotate-12"
          >
            <GraduationCap className="w-12 h-12 text-white -rotate-12" />
          </motion.div>
          <h1 className="text-4xl font-black text-zinc-100 tracking-tight mb-2">Academia</h1>
          <p className="text-zinc-500 font-medium">Your personal college companion</p>
        </div>

        <Card className="p-8 border-zinc-800/50 bg-zinc-900/50 backdrop-blur-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
                icon={User}
                required
                value={name}
                onChange={(e: any) => setName(e.target.value)}
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="john@university.edu"
                icon={Mail}
                required
                value={email}
                onChange={(e: any) => setEmail(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full gap-2 py-7 text-lg font-bold rounded-2xl shadow-lg shadow-indigo-500/20">
              Get Started
              <LogIn className="w-5 h-5" />
            </Button>
          </form>
        </Card>

        <p className="text-center mt-8 text-zinc-600 text-sm">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
