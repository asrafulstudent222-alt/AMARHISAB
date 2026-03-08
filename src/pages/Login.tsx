import React, { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { LogIn, ShieldCheck, Zap, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if profile exists
      const profileDoc = await getDoc(doc(db, 'users', user.uid));
      if (!profileDoc.exists()) {
        // Create initial profile without businessId
        await setDoc(doc(db, 'users', user.uid), {
          email: user.email,
          displayName: user.displayName,
          role: 'admin',
          businessId: null,
          createdAt: serverTimestamp()
        });
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Left Side - Branding/Features */}
      <div className="hidden md:flex flex-col justify-between w-1/2 bg-emerald-900 p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full -mr-48 -mt-48 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-700 rounded-full -ml-48 -mb-48 opacity-30 blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-900 font-black text-2xl shadow-xl">
              AH
            </div>
            <span className="text-2xl font-bold tracking-tight">AmarHishab</span>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <h1 className="text-5xl font-bold leading-tight">
              Manage your business <br /> 
              <span className="text-emerald-400">finances with ease.</span>
            </h1>
            <p className="text-emerald-100 text-lg max-w-md">
              The professional cloud-based accounting solution designed specifically for SMEs in Bangladesh.
            </p>
            
            <div className="grid grid-cols-1 gap-6 mt-12">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-800/50 rounded-lg">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Secure & Isolated</h3>
                  <p className="text-emerald-200/70 text-sm">Your data is encrypted and isolated from other businesses.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-800/50 rounded-lg">
                  <Zap className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Real-time Analytics</h3>
                  <p className="text-emerald-200/70 text-sm">Get instant insights into your sales, expenses, and profits.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-800/50 rounded-lg">
                  <Globe className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Cloud-Based</h3>
                  <p className="text-emerald-200/70 text-sm">Access your business data from anywhere, on any device.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="relative z-10 text-emerald-300 text-sm">
          © 2026 AmarHishab. Built for Bangladesh SMEs.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-500">Sign in to manage your business</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 p-4 rounded-2xl font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
                Continue with Google
              </>
            )}
          </button>

          <div className="mt-8 flex items-center gap-4 text-slate-400 text-sm">
            <div className="flex-1 h-px bg-slate-100"></div>
            <span>Trusted by 1000+ SMEs</span>
            <div className="flex-1 h-px bg-slate-100"></div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-emerald-600 font-bold text-xl">10k+</div>
              <div className="text-slate-400 text-[10px] uppercase tracking-wider font-bold">Invoices</div>
            </div>
            <div className="text-center border-x border-slate-100">
              <div className="text-emerald-600 font-bold text-xl">99.9%</div>
              <div className="text-slate-400 text-[10px] uppercase tracking-wider font-bold">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-emerald-600 font-bold text-xl">24/7</div>
              <div className="text-slate-400 text-[10px] uppercase tracking-wider font-bold">Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
