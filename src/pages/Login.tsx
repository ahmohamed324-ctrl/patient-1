import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@patient/contexts/AuthContext';

export default function Login() {
  const [activeTab, setActiveTab] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const loginType = activeTab === 'doctor' ? 'doctor' : activeTab === 'clinic' ? 'clinic' : 'patient';
      const { redirect } = await login(email, password, loginType);
      const target = redirect ?? (loginType === 'patient' ? '/patient' : loginType === 'doctor' ? '/doctor-dashboard' : '/clinic-dashboard');
      if (target.startsWith('http://') || target.startsWith('https://')) {
        window.location.assign(target);
      } else {
        navigate(target);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex flex-1 items-center justify-center p-4 md:p-8 bg-background-light min-h-[calc(100vh-73px)]">
      <div className="layout-content-container flex flex-col max-w-[960px] w-full bg-white rounded-xl shadow-xl overflow-hidden md:flex-row min-h-[600px]">
        {/* Left Side: Visual/Branding */}
        <div className="hidden md:flex flex-1 flex-col justify-between p-12 bg-primary text-white relative bg-gradient-to-br from-[#0553c7] to-[#044099]">
          <div className="z-10">
            <h1 className="text-4xl font-black tracking-tight mb-4 leading-tight">Your health, our absolute priority.</h1>
            <p className="text-primary-100 text-lg opacity-80">Access the Horus medical portal to manage appointments, view records, and connect with healthcare professionals.</p>
          </div>
          <div 
            className="absolute inset-0 opacity-20" 
            style={{ 
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCB1_uC4ahcHPCtO0nKq1kek4fzvLTcv1O0xRxLpMDu71TdfC1rJvCYzG00gI-u8Q2vr16h--0vZSPp1rlPCDFcvowQzAivxRINrEkuRmFa4uy1I0dfW1ISlSSUrPyt5jR4LZSS_k8BG7yUlmuuOAKj0LQ3moqK62bxK2aUJOmh0j6prdZak1XBOI98bUT7DPgTWjf9PSNzZv7sZxZ1b3nIWhXMKM_bnEsOf249m0DXsbzKAxV-IoIhy567Vs-j2rL1SbVdxO51hA')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          ></div>
          <div className="z-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-slate-200 overflow-hidden">
                <img alt="Doctor profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWy6RDbsHzkXSH03sDpENr7EbIiHxxDO0kbUTjVwBHuJImmAJ94wSxqkqjnzc6VmS9BanV-nYMQO30FVS0o5LA6js_fQ6_3V1EAltckjd0PMnpxVIJCjrKGETVPBoiCPriwG9V3wpUDSX5-V5GsuTcdu0EadYugYPw8N6hEjenLMxicNijUsrU5QvLlAuE7riIC3FpuCeFIRWlx_bB4fqMi73fBF1pN7IlPjOtdYtxAhdrKoW1gSxcV3_hehO3Zvz_KI5Mg8X9nA" />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-slate-300 overflow-hidden">
                <img alt="Doctor profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyahf53t5QkB2EZh-oIBXkdn89xmbXpFzXUGueDaiwHYXFImXHqsyj0EgmypghkxrBDlZpHa5YiIvWVaryB7Q16qfuEwoD-S2eDbqx0oJUxkQCVCg_fcnta1k_u81YDa3gc6YViMnc8VgD1TSZroufXrmMWSpDmP-TUQHhrbHMIPSc0kyckIr7CPlu6vlSwqGw5GPmOburwxEraze5qa0NzXfv9vTtueuyImgSwDvnKap4cvcgWF1qcOGDNj8_B6QL1fgJuOIGXA" />
              </div>
            </div>
            <p className="text-sm font-medium">Joined by 10,000+ medical staff</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="flex-1 flex flex-col p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
            <p className="text-slate-500 mt-2">Please sign in to your account</p>
          </div>

          {/* Toggle Tabs */}
          <div className="pb-6">
            <div className="flex border-b border-primary/10 gap-8">
              {['Patient Login', 'Doctor Login', 'Clinic Login'].map((tab) => {
                const tabId = tab.split(' ')[0].toLowerCase();
                const isActive = activeTab === tabId;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tabId)}
                    className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-2 transition-colors ${
                      isActive 
                        ? 'border-primary text-slate-900' 
                        : 'border-transparent text-slate-500 hover:text-primary'
                    }`}
                  >
                    <p className="text-sm font-bold leading-normal tracking-wide">{tab}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Fields */}
          <form onSubmit={(e) => void handleSignIn(e)} className="space-y-5">
            {error && (
              <div className="rounded-lg bg-red-50 text-red-700 text-sm font-medium px-4 py-3 border border-red-100">{error}</div>
            )}
            <div className="flex flex-col gap-2">
              <label className="text-slate-700 text-sm font-semibold">Email Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail</span>
                <input
                  className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400"
                  placeholder="e.g. name@hospital.com"
                  type="email"
                  value={email}
                  onChange={(ev) => setEmail(ev.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-slate-700 text-sm font-semibold">Password</label>
                <Link className="text-xs font-bold text-primary hover:underline" to="#">Forgot Password?</Link>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock</span>
                <input
                  className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(ev) => setPassword(ev.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>
            <div className="flex items-center gap-2 py-2">
              <input className="w-4 h-4 rounded border-primary/30 text-primary focus:ring-primary" id="remember" type="checkbox" />
              <label className="text-sm text-slate-600" htmlFor="remember">Keep me logged in for 30 days</label>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            >
              <span>{submitting ? 'Signing in…' : 'Sign In to Horus'}</span>
              {!submitting && <span className="material-symbols-outlined">arrow_forward</span>}
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-auto pt-8 text-center border-t border-primary/5">
            <p className="text-sm text-slate-500">
              Don't have an account yet?{' '}
              <Link className="text-primary font-bold hover:underline" to="/signup">Register here</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
