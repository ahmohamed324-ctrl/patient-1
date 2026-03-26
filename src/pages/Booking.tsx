import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
];

const dates = [
  { day: 'Mon', date: '22', month: 'Mar' },
  { day: 'Tue', date: '23', month: 'Mar' },
  { day: 'Wed', date: '24', month: 'Mar' },
  { day: 'Thu', date: '25', month: 'Mar' },
  { day: 'Fri', date: '26', month: 'Mar' },
  { day: 'Sat', date: '27', month: 'Mar' }
];

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('22');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedType, setSelectedType] = useState('Consultation');

  const handleConfirm = () => {
    if (selectedSlot) {
      navigate('/confirmation');
    }
  };

  return (
    <div className="bg-background-light min-h-screen py-12 px-6 lg:px-40">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Doctor Profile & Selection */}
        <div className="lg:col-span-2 space-y-6">
          {/* Doctor Summary Card */}
          <div className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="h-32 w-32 rounded-xl bg-slate-100 bg-cover bg-center shrink-0 border border-primary/10 overflow-hidden">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Doctor" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEs4GnXAVHIjvwp99soKIBUwwJbEhKVn2ZSfv7XS4uUmxB71rHTZQnh5qUt9lUtrUsSxFbuJv3lEpvfegMQ1BniW1cOquS6sHnL49cXHa1o26QRxDBtGe-6XHeYO0xEGIjzVPGnP2AtbTBo2V_SxZddeEimGq1JutQ8Gnc7lfDl76ijYirbTN8mKWTRgbvIVTKh9EtFvKchiynUhaQM-jP9-P2U43LkWcXGeGYvt39TnEiajT6x6oxd1W0Gr-YIZzkrfxtciikQg" 
                />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dr. Sarah Miller</h1>
                    <p className="text-primary font-medium">Senior Cardiologist • MBBS, MD, FACC</p>
                    <div className="flex items-center mt-1 text-slate-500 text-sm">
                      <span className="material-symbols-outlined text-sm mr-1">location_on</span>
                      City General Hospital, New York
                    </div>
                  </div>
                  <div className="bg-primary/5 px-3 py-1 rounded-full flex items-center gap-1 border border-primary/10">
                    <span className="material-symbols-outlined text-primary text-sm filled">star</span>
                    <span className="font-bold text-primary">4.9</span>
                    <span className="text-xs text-slate-500">(240 reviews)</span>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Dr. Sarah Miller is a highly experienced cardiologist with over 12 years of practice in treating complex cardiovascular conditions. She specializes in non-invasive cardiology, heart failure management, and preventive care, dedicated to providing compassionate and evidence-based treatment to her patients.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Type Selection */}
          <div className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
            <h2 className="text-lg font-bold mb-6">Appointment Type</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Consultation', 'Patient Checkup'].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    selectedType === type
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-slate-100 bg-white text-slate-500 hover:border-primary/30'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selectedType === type ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <span className="material-symbols-outlined">
                      {type === 'Consultation' ? 'chat' : 'person_search'}
                    </span>
                  </div>
                  <span className="font-bold">{type}</span>
                  {selectedType === type && (
                    <span className="material-symbols-outlined ml-auto text-primary">check_circle</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
            <h2 className="text-lg font-bold mb-6">Select Date</h2>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {dates.map((d) => (
                <button
                  key={d.date}
                  onClick={() => setSelectedDate(d.date)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                    selectedDate === d.date
                      ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20'
                      : 'border-slate-100 bg-white text-slate-500 hover:border-primary/30'
                  }`}
                >
                  <span className={`text-xs font-bold uppercase ${selectedDate === d.date ? 'text-white/80' : 'opacity-60'}`}>{d.day}</span>
                  <span className="text-2xl font-black">{d.date}</span>
                  <span className={`text-[10px] font-bold uppercase ${selectedDate === d.date ? 'text-white/80' : ''}`}>{d.month}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Selection */}
          <div className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
            <h2 className="text-lg font-bold mb-6">Available Slots</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-3.5 rounded-xl border-2 font-bold text-sm transition-all ${
                    selectedSlot === slot
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-slate-100 bg-white text-slate-600 hover:border-primary/30'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Booking Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm sticky top-8">
            <h2 className="text-xl font-bold mb-6">Booking Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">calendar_today</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Date</p>
                  <p className="font-semibold text-slate-900">
                    {dates.find(d => d.date === selectedDate)?.day}, Mar {selectedDate}, 2026
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">schedule</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Time</p>
                  <p className="font-semibold text-slate-900">{selectedSlot || 'Not selected'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">medical_services</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Appointment Type</p>
                  <p className="font-semibold text-slate-900">{selectedType}</p>
                </div>
              </div>
            </div>
            <div className="border-t border-primary/10 pt-6 mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-600">Consultation Fee</span>
                <span className="font-medium">$120.00</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-600">Service Fee</span>
                <span className="font-medium">$5.00</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">$125.00</span>
              </div>
            </div>
            <div className="space-y-3">
              <button 
                disabled={!selectedSlot}
                onClick={handleConfirm}
                className={`w-full font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${
                  selectedSlot 
                    ? 'bg-primary hover:bg-primary/90 text-white shadow-primary/30' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Confirm Booking
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <p className="text-[10px] text-center text-slate-400 px-4">
                By confirming, you agree to our Terms of Service and Cancellation Policy.
              </p>
            </div>
          </div>
          {/* Extra Help Card */}
          <div className="mt-6 bg-primary/5 p-4 rounded-xl border border-primary/10 flex items-center gap-4">
            <span className="material-symbols-outlined text-primary text-3xl">contact_support</span>
            <div>
              <p className="text-sm font-bold text-slate-900">Need help booking?</p>
              <p className="text-xs text-slate-500">Contact our 24/7 support line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

}
