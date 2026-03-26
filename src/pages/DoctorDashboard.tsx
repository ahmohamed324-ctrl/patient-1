import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function DoctorDashboard() {
  const [activeView, setActiveView] = useState('dashboard');
  
  const [appointments, setAppointments] = useState([
    { id: 1, patientName: 'Sarah Mitchell', patientId: '#PX-9284', initials: 'SM', color: 'blue', date: 'Oct 24, 2023', time: '09:30 AM', status: 'Confirmed', type: 'Consultation' },
    { id: 2, patientName: 'James Rodriguez', patientId: '#PX-1122', initials: 'JR', color: 'indigo', date: 'Oct 24, 2023', time: '11:00 AM', status: 'Pending', type: 'Patient Checkup' },
    { id: 3, patientName: 'Emily Lawrence', patientId: '#PX-5541', initials: 'EL', color: 'emerald', date: 'Oct 24, 2023', time: '01:45 PM', status: 'Completed', type: 'Consultation' },
    { id: 4, patientName: 'Robert Hoffman', patientId: '#PX-7729', initials: 'RH', color: 'rose', date: 'Oct 25, 2023', time: '08:00 AM', status: 'Cancelled', type: 'Patient Checkup' },
  ]);

  const [workingDays, setWorkingDays] = useState([
    { day: 'Monday', active: true, start: '09:00 AM', end: '05:00 PM' },
    { day: 'Tuesday', active: true, start: '09:00 AM', end: '05:00 PM' },
    { day: 'Wednesday', active: true, start: '09:00 AM', end: '05:00 PM' },
    { day: 'Thursday', active: true, start: '09:00 AM', end: '05:00 PM' },
    { day: 'Friday', active: true, start: '09:00 AM', end: '02:00 PM' },
    { day: 'Saturday', active: false, start: '10:00 AM', end: '02:00 PM' },
    { day: 'Sunday', active: false, start: '10:00 AM', end: '02:00 PM' },
  ]);

  const handleStatusChange = (id: number, newStatus: string) => {
    setAppointments(appointments.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt));
  };

  const handleWorkingDayChange = (dayIndex: number, field: string, value: any) => {
    const newWorkingDays = [...workingDays];
    newWorkingDays[dayIndex] = { ...newWorkingDays[dayIndex], [field]: value };
    setWorkingDays(newWorkingDays);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'bg-emerald-100 text-emerald-700';
      case 'Pending': return 'bg-amber-100 text-amber-700';
      case 'Completed': return 'bg-blue-100 text-blue-700';
      case 'Cancelled': return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusDotColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'bg-emerald-500';
      case 'Pending': return 'bg-amber-500';
      case 'Completed': return 'bg-blue-500';
      case 'Cancelled': return 'bg-rose-500';
      default: return 'bg-slate-500';
    }
  };

  const renderDashboardOverview = () => (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Welcome back, Dr. Jenkins</h1>
          <p className="text-slate-500 mt-1">Quickly access your portal features below.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button onClick={() => setActiveView('reservations')} className="text-left group bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
            <div className="size-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined !text-3xl">calendar_month</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Reservation Summary</h3>
            <p className="text-sm text-slate-500">Review your daily schedule and upcoming appointment requests.</p>
          </button>
          
          <button onClick={() => setActiveView('working-days')} className="text-left group bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
            <div className="size-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined !text-3xl">schedule</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Working Days</h3>
            <p className="text-sm text-slate-500">Manage your weekly schedule, availability, and working hours.</p>
          </button>
          
          <button onClick={() => setActiveView('profile')} className="text-left group bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
            <div className="size-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined !text-3xl">person</span>
            </div>
            <h3 className="text-xl font-bold mb-2">My profile</h3>
            <p className="text-sm text-slate-500">Configure your profile, availability, and notification preferences.</p>
          </button>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Today's Appointments</h2>
            <button onClick={() => setActiveView('reservations')} className="text-sm font-bold text-primary hover:text-primary/80 transition-colors">View All</button>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Name</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Appointment Type</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Appointment Date & Time</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.slice(0, 3).map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`size-9 rounded-full bg-${apt.color}-100 flex items-center justify-center text-${apt.color}-700 font-bold text-xs`}>{apt.initials}</div>
                          <div>
                            <p className="text-sm font-bold">{apt.patientName}</p>
                            <p className="text-[11px] text-slate-500">ID: {apt.patientId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold uppercase tracking-wider">
                          {apt.type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium">{apt.date}</p>
                        <p className="text-xs text-slate-500">{apt.time}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="relative inline-block">
                          <select 
                            value={apt.status} 
                            onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                            className={`appearance-none pl-6 pr-8 py-1.5 rounded-full text-[11px] font-bold outline-none cursor-pointer border-none focus:ring-2 focus:ring-primary/20 ${getStatusColor(apt.status)}`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                          <span className={`absolute left-2.5 top-1/2 -translate-y-1/2 size-1.5 rounded-full ${getStatusDotColor(apt.status)} pointer-events-none`}></span>
                          <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[14px] pointer-events-none opacity-50">expand_more</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReservations = () => (
    <div className="flex-1 overflow-y-auto p-8 bg-background-light">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Reservations</p>
              <h3 className="text-3xl font-bold mt-1">1,284</h3>
              <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">trending_up</span> +5.2% from last month
              </p>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <span className="material-symbols-outlined">event_note</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">New Today</p>
              <h3 className="text-3xl font-bold mt-1">12</h3>
              <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">fiber_new</span> 3 more than yesterday
              </p>
            </div>
            <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
              <span className="material-symbols-outlined">today</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Cancelled/Rescheduled</p>
              <h3 className="text-3xl font-bold mt-1">4</h3>
              <p className="text-xs text-rose-600 font-bold mt-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">event_busy</span> -1.5% from average
              </p>
            </div>
            <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
              <span className="material-symbols-outlined">cancel</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">tune</span> Filter Appointments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Search Patient</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">person_search</span>
                <input className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Name or ID..." type="text"/>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Date Range</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">calendar_month</span>
                <input className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Oct 12 - Oct 19, 2023" type="text"/>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Status</label>
              <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none">
                <option>All Statuses</option>
                <option>Confirmed</option>
                <option>Pending</option>
                <option>Cancelled</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Appointment Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Appointment Date & Time</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`size-9 rounded-full bg-${apt.color}-100 flex items-center justify-center text-${apt.color}-700 font-bold text-xs`}>{apt.initials}</div>
                        <div>
                          <p className="text-sm font-bold">{apt.patientName}</p>
                          <p className="text-[11px] text-slate-500">ID: {apt.patientId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold uppercase tracking-wider">
                        {apt.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{apt.date}</p>
                      <p className="text-xs text-slate-500">{apt.time}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="relative inline-block">
                        <select 
                          value={apt.status} 
                          onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                          className={`appearance-none pl-6 pr-8 py-1.5 rounded-full text-[11px] font-bold outline-none cursor-pointer border-none focus:ring-2 focus:ring-primary/20 ${getStatusColor(apt.status)}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <span className={`absolute left-2.5 top-1/2 -translate-y-1/2 size-1.5 rounded-full ${getStatusDotColor(apt.status)} pointer-events-none`}></span>
                        <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[14px] pointer-events-none opacity-50">expand_more</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
            <p className="text-sm text-slate-500">Showing <span className="font-bold text-slate-900">1-4</span> of <span className="font-bold text-slate-900">128</span> results</p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 disabled:opacity-50 transition-colors" disabled>Previous</button>
              <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 transition-colors">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderWorkingDays = () => (
    <div className="flex-1 overflow-y-auto p-8 bg-background-light">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-white p-8 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold">Manage Working Days & Hours</h2>
              <p className="text-sm text-slate-500 mt-1">Set your regular weekly schedule and availability.</p>
            </div>
            <button 
              onClick={() => {
                const btn = document.getElementById('save-btn');
                if (btn) {
                  const originalText = btn.innerText;
                  btn.innerText = 'Saved!';
                  btn.classList.add('bg-emerald-500');
                  setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.remove('bg-emerald-500');
                  }, 2000);
                }
              }}
              id="save-btn"
              className="bg-primary text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors"
            >
              Save Changes
            </button>
          </div>

          <div className="space-y-6">
            {workingDays.map((schedule, index) => (
              <div key={schedule.day} className="flex items-center gap-6 p-4 rounded-lg border border-slate-100 bg-slate-50/50">
                <div className="w-32 flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    checked={schedule.active}
                    onChange={(e) => handleWorkingDayChange(index, 'active', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                  />
                  <span className={`font-medium ${schedule.active ? 'text-slate-900' : 'text-slate-400'}`}>{schedule.day}</span>
                </div>
                
                <div className="flex-1 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase w-12">Start</label>
                    <select 
                      disabled={!schedule.active}
                      value={schedule.start}
                      onChange={(e) => handleWorkingDayChange(index, 'start', e.target.value)}
                      className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50 disabled:bg-slate-50"
                    >
                      <option>08:00 AM</option>
                      <option>09:00 AM</option>
                      <option>10:00 AM</option>
                      <option>11:00 AM</option>
                    </select>
                  </div>
                  <span className="text-slate-300">-</span>
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase w-10">End</label>
                    <select 
                      disabled={!schedule.active}
                      value={schedule.end}
                      onChange={(e) => handleWorkingDayChange(index, 'end', e.target.value)}
                      className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50 disabled:bg-slate-50"
                    >
                      <option>02:00 PM</option>
                      <option>03:00 PM</option>
                      <option>04:00 PM</option>
                      <option>05:00 PM</option>
                      <option>06:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Doctor Profile</h1>
          <p className="text-slate-500 mt-1">Manage your professional information and public profile.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="relative group">
              <div className="size-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-slate-100">
                <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGVP4heAjCBVijIVQQAFeHo-OK6JpJylq-pnQ4mta9CX6VFzR2pN9LLa1Y_P1te2OrA30X3YodzRjAdVAsLoQ_QD4T-tykc42turZsPsVFvA1w51CZ3dzvBVsxVwjSHAksbhyPAmmxSJjqCeMkGpUYndmnipbOZJzDmdzbCBpJY4eYTr3O9-mkZ129VJDbrmdMu0CN6kLmOsVpFOfn9hFGyginLYhBgWSS-L-YkNfsAhfuD3szNsyySOo3EUpDJa5WfO-yYU_-mg"/>
              </div>
              <button className="absolute bottom-0 right-0 size-10 bg-primary text-white rounded-full flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors border-2 border-white">
                <span className="material-symbols-outlined text-sm">photo_camera</span>
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900">Dr. Sarah Jenkins</h2>
              <p className="text-primary font-medium mb-4">Specialist Physician</p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                  <span className="material-symbols-outlined text-[14px]">location_on</span>
                  New York, NY
                </span>
              </div>
            </div>
          </div>

          <div className="p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input type="text" defaultValue="Dr. Sarah Jenkins" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Specialization</label>
                  <input type="text" defaultValue="Specialist Physician" readOnly className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl outline-none text-sm text-slate-500 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input type="email" defaultValue="sarah.jenkins@horus.med" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number</label>
                  <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Professional Bio</label>
                <textarea rows={4} defaultValue="Board-certified specialist with over 15 years of experience in internal medicine. Dedicated to providing comprehensive and compassionate care to patients of all backgrounds." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm resize-none"></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Medical License Number</label>
                  <input type="text" defaultValue="MD-9982341" readOnly className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl outline-none text-sm text-slate-500 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Role</label>
                  <input type="text" defaultValue="Senior Doctor" readOnly className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl outline-none text-sm text-slate-500 cursor-not-allowed" />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                <button type="button" className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors">
                  Cancel
                </button>
                <button type="button" className="px-6 py-2.5 rounded-xl text-sm font-bold bg-primary text-white hover:bg-primary/90 transition-colors shadow-sm">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background-light text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary text-white p-1.5 rounded-lg">
            <span className="material-symbols-outlined !text-2xl">medical_services</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-primary">Horus Medical</h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-1.5 mt-4">
          <button 
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${activeView === 'dashboard' ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveView('reservations')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${activeView === 'reservations' ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <span className="material-symbols-outlined">calendar_month</span>
            <span className="text-sm">Reservation Summary</span>
          </button>
          <button 
            onClick={() => setActiveView('working-days')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${activeView === 'working-days' ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <span className="material-symbols-outlined">schedule</span>
            <span className="text-sm">Working Days</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-sm">Settings</span>
          </button>
        </nav>
        
        <div className="p-4 mt-auto">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="size-10 rounded-full bg-slate-200 overflow-hidden shrink-0">
                <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGVP4heAjCBVijIVQQAFeHo-OK6JpJylq-pnQ4mta9CX6VFzR2pN9LLa1Y_P1te2OrA30X3YodzRjAdVAsLoQ_QD4T-tykc42turZsPsVFvA1w51CZ3dzvBVsxVwjSHAksbhyPAmmxSJjqCeMkGpUYndmnipbOZJzDmdzbCBpJY4eYTr3O9-mkZ129VJDbrmdMu0CN6kLmOsVpFOfn9hFGyginLYhBgWSS-L-YkNfsAhfuD3szNsyySOo3EUpDJa5WfO-yYU_-mg"/>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate">Dr. Sarah Jenkins</p>
                <p className="text-[10px] text-slate-500 truncate">Specialist Physician</p>
              </div>
            </div>
            <button onClick={() => setActiveView('profile')} className="w-full bg-primary text-white text-xs font-bold py-2 rounded-lg hover:bg-primary/90 transition-colors">
              Go to Profile
            </button>
          </div>
          <Link to="/login" className="w-full mt-2 flex items-center justify-center gap-2 text-xs text-slate-500 hover:text-primary transition-colors py-2">
            <span className="material-symbols-outlined text-sm">logout</span>
            Exit Portal
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          {activeView === 'reservations' ? (
            <h2 className="text-lg font-bold">Reservation Summary</h2>
          ) : activeView === 'working-days' ? (
            <h2 className="text-lg font-bold">Working Days</h2>
          ) : activeView === 'profile' ? (
            <h2 className="text-lg font-bold">Doctor Profile</h2>
          ) : (
            <div className="flex-1 max-w-md">
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary">search</span>
                <input className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Search patients, records, or appointments..." type="text"/>
              </div>
            </div>
          )}
          
          <div className="flex items-center gap-4">
            {activeView === 'reservations' && (
              <div className="relative flex items-center hidden md:flex">
                <span className="material-symbols-outlined absolute left-3 text-slate-400 text-[20px]">search</span>
                <input className="pl-10 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all w-64" placeholder="Global search..." type="text"/>
              </div>
            )}
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <p className="text-sm font-medium text-slate-600">Mon, Oct 23</p>
          </div>
        </header>

        {/* View Content */}
        {activeView === 'dashboard' && renderDashboardOverview()}
        {activeView === 'reservations' && renderReservations()}
        {activeView === 'working-days' && renderWorkingDays()}
        {activeView === 'profile' && renderProfile()}
      </main>
    </div>
  );
}
