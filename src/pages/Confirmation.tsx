import React from 'react';
import { Link } from 'react-router-dom';

export default function Confirmation() {
  return (
    <div className="bg-background-light min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-primary/5 text-center p-10 md:p-16 relative">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500"></div>
        
        <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner shadow-emerald-500/10">
          <span className="material-symbols-outlined text-6xl font-bold animate-pulse">check_circle</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Booking Confirmed!</h1>
        <p className="text-slate-500 text-lg mb-12 max-w-md mx-auto leading-relaxed">
          Your appointment has been successfully scheduled. We've sent a confirmation email with all the details.
        </p>
        
        <div className="bg-slate-50/50 rounded-3xl p-8 mb-12 text-left border border-slate-100 backdrop-blur-sm">
          <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-6">Appointment Details</h3>
          <div className="space-y-5">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400 text-xl">person</span>
                <span className="text-slate-500 text-sm font-bold uppercase tracking-wider">Doctor</span>
              </div>
              <span className="text-slate-900 font-black">Dr. Sarah Miller</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400 text-xl">calendar_today</span>
                <span className="text-slate-500 text-sm font-bold uppercase tracking-wider">Date & Time</span>
              </div>
              <span className="text-slate-900 font-black">Mon, 22 Mar • 10:30 AM</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400 text-xl">location_on</span>
                <span className="text-slate-500 text-sm font-bold uppercase tracking-wider">Location</span>
              </div>
              <span className="text-slate-900 font-black">City General Hospital</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400 text-xl">confirmation_number</span>
                <span className="text-slate-500 text-sm font-bold uppercase tracking-wider">Booking ID</span>
              </div>
              <span className="text-primary font-black">#HOR-BK-9921</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/" className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 active:scale-95">
            <span className="material-symbols-outlined">home</span>
            Back to Home
          </Link>
          <button className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2 active:scale-95">
            <span className="material-symbols-outlined">download</span>
            Download Receipt
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100">
          <p className="text-slate-400 text-sm font-medium">
            Need to reschedule or cancel? 
            <br />
            <Link className="text-primary font-bold hover:underline ml-1" to="/profile?tab=appointments">Manage Appointments</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
