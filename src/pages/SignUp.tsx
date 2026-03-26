import React from 'react';
import { Link } from 'react-router-dom';

export default function SignUp() {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-white">
      {/* Left Side: Visual/Branding */}
      <div className="relative hidden w-full items-center justify-center bg-primary lg:flex lg:w-1/2 overflow-hidden bg-gradient-to-br from-[#0553c7] to-[#044099]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/20 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
        </div>
        <div className="relative z-10 p-12 text-white max-w-xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="size-10 flex items-center justify-center text-white bg-white/20 rounded-lg">
              <span className="material-symbols-outlined text-3xl">medical_services</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Horus</h2>
          </div>
          <h1 className="mb-6 text-5xl font-black leading-tight tracking-tight text-white">Your health journey starts here.</h1>
          <p className="mb-8 text-lg text-white/80 leading-relaxed">
            Join thousands of patients who trust Horus Medical Portal for their healthcare management. Secure, professional, and patient-centered.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                <span className="material-symbols-outlined text-white">verified_user</span>
              </div>
              <p className="font-medium">Secure HIPAA-compliant data storage</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                <span className="material-symbols-outlined text-white">calendar_month</span>
              </div>
              <p className="font-medium">Easy appointment scheduling</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                <span className="material-symbols-outlined text-white">chat_bubble</span>
              </div>
              <p className="font-medium">Direct communication with your doctors</p>
            </div>
          </div>
          <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-sm">
            <img 
              alt="Modern medical facility" 
              className="h-64 w-full rounded-xl object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsLMDlpxn0l0DL8vKQv-ojQFfVSKwpo0T-tJxuoWvNhShdWSP7prPvRLAb6tP2YwujCyYUZWx1yGjdELO7QwFzs7sNXVqoOE4E0e7UnfuMF5nth0tg9KRF7KIyRXrVYLJFTBD0jyvThmrbXt8WARAjubIxkGz78mOfXOqNkj4EoEzvPPmVQKdVeQkjyVTqFrwSERmceNI_EfU_bBEql366gr3kpJQjTE7gzlVN2EJGdc2O-jqKnKxdaIu3H-UJd4F1JjViCBnNjQ" 
            />
          </div>
        </div>
      </div>

      {/* Right Side: Sign Up Form */}
      <div className="flex w-full flex-col justify-center bg-white px-6 py-12 lg:w-1/2 lg:px-24">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-10 lg:hidden flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <span className="material-symbols-outlined text-white">medical_services</span>
            </div>
            <span className="text-xl font-bold text-primary">Horus</span>
          </div>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
            <p className="mt-2 text-slate-500">Join our community and manage your health with ease.</p>
          </div>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-5">
              <div className="space-y-2">
                <label className="text-slate-700 text-sm font-semibold">Full Name</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person</span>
                  <input 
                    className="w-full rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400 py-3.5 pl-12 pr-4 transition-all" 
                    placeholder="John Doe" 
                    type="text" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-slate-700 text-sm font-semibold">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail</span>
                  <input 
                    className="w-full rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400 py-3.5 pl-12 pr-4 transition-all" 
                    placeholder="john@example.com" 
                    type="email" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-slate-700 text-sm font-semibold">Phone Number</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">call</span>
                    <input 
                      className="w-full rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400 py-3.5 pl-12 pr-4 transition-all" 
                      placeholder="+1 (555) 000-0000" 
                      type="tel" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-slate-700 text-sm font-semibold">Date of Birth</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">calendar_today</span>
                    <input 
                      className="w-full rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400 py-3.5 pl-12 pr-4 transition-all" 
                      type="date" 
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-slate-700 text-sm font-semibold">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock</span>
                  <input 
                    className="w-full rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400 py-3.5 pl-12 pr-4 transition-all" 
                    placeholder="••••••••" 
                    type="password" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-slate-700 text-sm font-semibold">Confirm Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock_reset</span>
                  <input 
                    className="w-full rounded-lg border border-primary/20 bg-background-light focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400 py-3.5 pl-12 pr-4 transition-all" 
                    placeholder="••••••••" 
                    type="password" 
                  />
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3 py-2">
              <input 
                className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" 
                id="terms" 
                type="checkbox" 
              />
              <label className="text-sm text-slate-600 leading-snug" htmlFor="terms">
                I agree to the <Link className="text-primary hover:underline font-medium" to="#">Terms of Service</Link> and <Link className="text-primary hover:underline font-medium" to="#">Privacy Policy</Link>.
              </label>
            </div>
            <button 
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]" 
              type="submit"
            >
              <span>Create Account</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>
          <div className="mt-8 text-center">
            <p className="text-slate-600">
              Already have an account? <Link className="font-bold text-primary hover:underline" to="/login">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
