import React, { useState } from 'react';
import {
  Activity,
  Sparkles,
  Lock,
  Mail,
  User,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Zap,
  Brain,
  Heart,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const HeroBackground: React.FC = () => (
  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="g1" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="rgba(14,165,233,0.15)"/>
        <stop offset="100%" stopColor="transparent"/>
      </radialGradient>
    </defs>
    {/* ECG line */}
    <path d="M-20,120 L80,120 L100,120 L118,75 L130,165 L142,60 L155,120 L250,120 L300,120 L350,100 L370,120 L500,120" stroke="rgba(56,189,248,0.25)" strokeWidth="1.5" fill="none" strokeLinecap="round" style={{strokeDasharray:800,strokeDashoffset:800,animation:'ecg-draw 4s ease-out infinite'}}/>
    {/* DNA curves */}
    <path d="M20,180 Q55,230 20,280 Q-15,330 20,380 Q55,430 20,480" stroke="rgba(56,189,248,0.12)" strokeWidth="1.5" fill="none"/>
    <path d="M45,180 Q10,230 45,280 Q80,330 45,380 Q10,430 45,480" stroke="rgba(13,148,136,0.10)" strokeWidth="1.5" fill="none"/>
    {[200,240,280,320,360,400,440].map((y,i) => <line key={i} x1="20" y1={y} x2="45" y2={y} stroke="rgba(56,189,248,0.08)" strokeWidth="1"/>)}
    {/* Nodes */}
    {[[80,60],[85,75],[90,55],[75,80],[88,90]].map(([x,y],i) => (
      <circle key={i} cx={`${x}%`} cy={`${y}%`} r="3" fill="rgba(56,189,248,0.20)" style={{animation:`float-slow ${5+i}s ease-in-out infinite ${i*0.6}s`}}/>
    ))}
    {/* Connections */}
    <line x1="80%" y1="60%" x2="85%" y2="75%" stroke="rgba(56,189,248,0.10)" strokeWidth="0.8"/>
    <line x1="85%" y1="75%" x2="90%" y2="55%" stroke="rgba(13,148,136,0.08)" strokeWidth="0.8"/>
    {/* Rings */}
    <circle cx="70%" cy="35%" r="80" fill="none" stroke="rgba(56,189,248,0.08)" strokeWidth="1" strokeDasharray="6 4"/>
    <circle cx="70%" cy="35%" r="55" fill="none" stroke="rgba(13,148,136,0.06)" strokeWidth="0.8"/>
    {/* Particles */}
    {[[15,25],[30,55],[20,75],[60,15],[55,80]].map(([x,y],i) => (
      <circle key={i} cx={`${x}%`} cy={`${y}%`} r={1.5+i*0.3} fill="rgba(56,189,248,0.15)" style={{animation:`float-slow ${6+i}s ease-in-out infinite ${i*0.8}s`}}/>
    ))}
    <rect width="100%" height="100%" fill="none" stroke="none"/>
    <defs>
      <pattern id="authgrid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.07)" strokeWidth="0.5"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#authgrid)"/>
  </svg>
);

export const AuthPage: React.FC = () => {
  const { loginAsDemo, loginWithCredentials, signupWithCredentials, resetPassword } = useAuth();

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleDemoSignIn = () => { loginAsDemo(); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);
    try {
      if (mode === 'login') {
        if (!email.trim() || !password.trim()) { setErrorMsg('Please enter both email and password.'); setLoading(false); return; }
        const res = await loginWithCredentials(email, password);
        if (!res.success) setErrorMsg(res.error || 'Invalid email or password.');
      } else if (mode === 'signup') {
        if (!name.trim() || !email.trim() || !password.trim()) { setErrorMsg('Please fill in all registration fields.'); setLoading(false); return; }
        const res = await signupWithCredentials(name, email, password);
        if (!res.success) setErrorMsg(res.error || 'Failed to create account.');
      } else if (mode === 'forgot') {
        if (!email.trim()) { setErrorMsg('Please enter your account email address.'); setLoading(false); return; }
        const res = await resetPassword(email);
        if (res.success) setSuccessMsg(res.message);
        else setErrorMsg(res.error || 'Failed to request password reset.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* ── LEFT HERO PANEL ── */}
      <div className="relative lg:w-[55%] bg-gradient-to-br from-slate-950 via-sky-950 to-slate-900 flex flex-col items-center justify-center p-8 lg:p-14 overflow-hidden min-h-[240px] lg:min-h-screen">
        <HeroBackground />
        <div className="relative z-10 text-center lg:text-left max-w-lg">
          {/* Brand mark */}
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-400 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-white tracking-tight">MedTwin <span className="text-sky-400">AI</span></div>
              <div className="text-[10px] text-sky-400 font-bold uppercase tracking-widest">Living Health Twin Platform</div>
            </div>
          </div>
          <h1 className="text-3xl lg:text-5xl font-black text-white leading-tight mb-3">
            Your Living<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-400">Health Twin</span>
          </h1>
          <p className="text-sky-200/80 text-sm lg:text-base mb-6 leading-relaxed">
            An AI-powered preventive healthcare companion that understands your personal wellness patterns.
          </p>
          <div className="text-xs font-bold text-sky-300/70 uppercase tracking-[0.25em] mb-8">
            PREDICT • PREVENT • PERSONALIZE
          </div>
          {/* Feature pills */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2">
            {[
              { icon: Brain, label: 'AI Health Insights' },
              { icon: Heart, label: 'Wellness Signals' },
              { icon: Zap, label: 'Smart Reminders' },
              { icon: ShieldCheck, label: 'Private & Secure' },
            ].map(({icon: Icon, label}) => (
              <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-sky-200 text-[11px] font-medium backdrop-blur-sm">
                <Icon className="w-3 h-3" />
                <span>{label}</span>
              </div>
            ))}
          </div>
          {/* Sample data label */}
          <div className="mt-8 hidden lg:flex items-center gap-2 text-[11px] text-sky-400/60">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Health data is always private and user-scoped • Never shared</span>
          </div>
        </div>
      </div>

      {/* ── RIGHT AUTH PANEL ── */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12"
           style={{ background: 'rgba(5,7,25,0.55)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
        <div className="w-full max-w-md">
          {/* Demo Mode — PRIMARY CTA */}
          <div className="mb-6 bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl p-5 shadow-lg shadow-amber-400/20">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-amber-900" />
              <span className="text-xs font-extrabold text-amber-900 uppercase tracking-wide">Hackathon Demo Mode</span>
              <span className="ml-auto px-2 py-0.5 rounded-full bg-amber-900/15 text-amber-900 text-[10px] font-bold">SAMPLE DATA</span>
            </div>
            <p className="text-[11px] text-amber-900/80 mb-3 leading-snug">
              Instant access with fictional patient data (<strong>Alex Rivera</strong>). Completely isolated from real user accounts.
            </p>
            <button
              onClick={handleDemoSignIn}
              type="button"
              className="w-full py-3 px-4 bg-amber-900 hover:bg-amber-950 text-white rounded-xl text-sm font-extrabold shadow-sm transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>Launch Demo Mode</span>
              <ArrowRight className="w-4 h-4 ml-auto" />
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.10)' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#475569' }}>Personal Account</span>
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.10)' }} />
          </div>

          {/* Auth card */}
          <div className="rounded-2xl p-6 space-y-5"
               style={{
                 background: 'rgba(10,14,38,0.75)',
                 backdropFilter: 'blur(24px)',
                 WebkitBackdropFilter: 'blur(24px)',
                 border: '1px solid rgba(139,92,246,0.22)',
                 boxShadow: '0 8px 40px rgba(0,0,0,0.50)',
               }}>
            {/* Mode Switcher */}
            {mode !== 'forgot' ? (
              <div className="flex items-center p-1 rounded-xl text-xs font-bold"
                   style={{ background: 'rgba(255,255,255,0.06)' }}>
                <button type="button" onClick={() => { setMode('login'); setErrorMsg(''); setSuccessMsg(''); }}
                  className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${mode === 'login' ? 'text-white' : 'hover:text-slate-200'}`}
                  style={mode === 'login' ? { background: 'rgba(139,92,246,0.35)', color: '#f0f4ff' } : { color: '#64748b' }}>
                  Sign In
                </button>
                <button type="button" onClick={() => { setMode('signup'); setErrorMsg(''); setSuccessMsg(''); }}
                  className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${mode === 'signup' ? 'text-white' : 'hover:text-slate-200'}`}
                  style={mode === 'signup' ? { background: 'rgba(139,92,246,0.35)', color: '#f0f4ff' } : { color: '#64748b' }}>
                  Create Account
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-sky-600" />
                  Reset Your Password
                </span>
                <button type="button" onClick={() => { setMode('login'); setErrorMsg(''); setSuccessMsg(''); }}
                  className="text-xs font-semibold text-sky-600 hover:underline cursor-pointer">Back to Sign In</button>
              </div>
            )}

            {/* Messages */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input type="text" required placeholder="e.g., Sarah Connor" value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-sky-300 transition-colors"/>
                  </div>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input type="email" required placeholder="e.g., sarah@example.com" value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-sky-300 transition-colors"/>
                </div>
              </div>
              {mode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700">Password</label>
                    {mode === 'login' && (
                      <button type="button" onClick={() => { setMode('forgot'); setErrorMsg(''); setSuccessMsg(''); }}
                        className="text-[11px] text-sky-600 hover:underline cursor-pointer font-medium">Forgot password?</button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input type="password" required placeholder="••••••••" value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-sky-300 transition-colors"/>
                  </div>
                </div>
              )}
              <button type="submit" disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 disabled:opacity-50 text-white rounded-xl text-xs font-extrabold shadow-sm transition-all cursor-pointer">
                {loading ? 'Processing...' : mode === 'login' ? 'Sign In to Portal' : mode === 'signup' ? 'Create Account' : 'Send Reset Link'}
              </button>
            </form>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>Strict data isolation • Health data never shared</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
