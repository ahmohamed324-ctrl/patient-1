import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

export default function UserProfile() {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'overview');
  const [appointmentTab, setAppointmentTab] = useState<'upcoming' | 'past'>('upcoming');
  const [selectedApt, setSelectedApt] = useState<any>(null);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const user = {
    name: 'Alex Johnson',
    id: '#HOR-992',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    dob: 'May 15, 1985',
    bloodType: 'O+',
    address: '123 Main St, Apt 4B, New York, NY 10001',
    emergencyContact: {
      name: 'Sarah Johnson',
      relation: 'Wife',
      phone: '+1 (555) 987-6543'
    },
    allergies: ['Penicillin', 'Peanuts'],
    conditions: ['Mild Asthma'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFvnV68mkRCs_aAxf2zxUB1Afb6zvHK0vHW8EBPIc7xX0Wvc_J2o7Cl-YKUh2aw39fWL0h8CCA1phJ7Vo9xkRnXgciBlDVQLA5lt1YgFhNLM78DtDeAhBVqpdF-pWqtWC_oe6HN4dUQAwqsmfiaaZb1C-FD4gF7y9P2zhLQikpEuFWh7ap7jowfSmvgJIgc7mG4AWH3Y15kSzMVX_O-UNKCicM4nOinPAa3k-Z3DAcHJDTz_RaqDGVvFBlL6NN10nUsp1MfsADiQ'
  };

  const [upcomingAppointments, setUpcomingAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Sarah Jenkins',
      specialty: 'Cardiology',
      clinic: 'Central Health Clinic',
      date: 'OCT 24, 2023',
      time: '10:00 AM',
      type: 'Consultation',
      status: 'Confirmed',
      ref: '#H-29402',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800&h=600'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Dental Surgery',
      clinic: 'Riverside Medical',
      date: 'NOV 02, 2023',
      time: '02:30 PM',
      type: 'Patient Checkup',
      status: 'Pending',
      ref: '#H-30115',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800&h=600'
    }
  ]);

  const handleCancelApt = (id: number) => {
    setUpcomingAppointments(prev => prev.filter(apt => apt.id !== id));
  };

  const pastAppointments = [
    {
      id: 3,
      doctor: 'Dr. Elena Rodriguez',
      specialty: 'Dermatology',
      clinic: 'Skin Care Institute',
      dateTime: 'Sept 12, 2023 • 09:15 AM',
      status: 'Completed',
      actionText: 'Book Again'
    },
    {
      id: 4,
      doctor: 'General Checkup',
      specialty: 'Wellness Center',
      clinic: 'Westside Branch',
      dateTime: 'Aug 28, 2023 • 11:45 AM',
      status: 'Cancelled',
      actionText: 'Rebook Now'
    }
  ];

  return (
    <div className="bg-background-light min-h-screen pb-20">
      {/* Profile Header */}
      <div className="bg-white border-b border-primary/10 pt-12 pb-8 px-6 md:px-20 lg:px-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="relative">
            <div className="size-32 md:size-40 rounded-full bg-primary/10 border-4 border-white shadow-xl overflow-hidden">
              <img src={user.img} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-2 right-2 size-10 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center text-primary hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined text-xl">edit</span>
            </button>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6 mb-2">
              <h1 className="text-3xl md:text-4xl font-black text-slate-900">{user.name}</h1>
              <span className="inline-block bg-primary/10 text-primary font-bold px-3 py-1 rounded-lg text-sm">
                Patient {user.id}
              </span>
            </div>
            <p className="text-slate-500 mb-6 max-w-2xl">
              Manage your personal information, medical history, and appointments all in one place.
            </p>
            
            {/* Tabs */}
            <div className="flex items-center justify-center md:justify-start gap-2 overflow-x-auto pb-2">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                  activeTab === 'overview' 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('appointments')}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                  activeTab === 'appointments' 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Appointments
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Personal Information */}
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-primary/5">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">person</span>
                    Personal Information
                  </h2>
                  <button className="text-primary text-sm font-bold hover:underline">Edit</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Full Name</p>
                    <p className="font-semibold text-slate-900">{user.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Date of Birth</p>
                    <p className="font-semibold text-slate-900">{user.dob}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Email Address</p>
                    <p className="font-semibold text-slate-900">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Phone Number</p>
                    <p className="font-semibold text-slate-900">{user.phone}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-slate-500 mb-1">Address</p>
                    <p className="font-semibold text-slate-900">{user.address}</p>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-primary/5">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">emergency</span>
                    Emergency Contact
                  </h2>
                  <button className="text-primary text-sm font-bold hover:underline">Edit</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-8">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Name</p>
                    <p className="font-semibold text-slate-900">{user.emergencyContact.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Relationship</p>
                    <p className="font-semibold text-slate-900">{user.emergencyContact.relation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Phone Number</p>
                    <p className="font-semibold text-slate-900">{user.emergencyContact.phone}</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-primary to-[#044099] rounded-2xl p-6 md:p-8 text-white shadow-lg">
                <h3 className="font-bold mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined">vital_signs</span>
                  Quick Vitals
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/20 pb-4">
                    <span className="text-white/80">Blood Type</span>
                    <span className="font-black text-xl">{user.bloodType}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/20 pb-4">
                    <span className="text-white/80">Height</span>
                    <span className="font-bold">5' 10"</span>
                  </div>
                  <div className="flex items-center justify-between pb-2">
                    <span className="text-white/80">Weight</span>
                    <span className="font-bold">165 lbs</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-primary/5">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-rose-500">warning</span>
                  Allergies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {user.allergies.map((allergy, idx) => (
                    <span key={idx} className="bg-rose-50 text-rose-600 px-3 py-1.5 rounded-lg text-sm font-semibold border border-rose-100">
                      {allergy}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="max-w-5xl mx-auto">
            {/* Tab Bar */}
            <div className="flex items-center gap-8 border-b border-slate-200 mb-8">
              <button 
                onClick={() => setAppointmentTab('upcoming')}
                className={`${appointmentTab === 'upcoming' ? 'text-[#0052CC] border-[#0052CC]' : 'text-slate-500 border-transparent hover:text-slate-700'} font-bold border-b-2 pb-3 flex items-center gap-2 transition-colors`}
              >
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                Upcoming
                <span className={`${appointmentTab === 'upcoming' ? 'bg-[#0052CC]/10 text-[#0052CC]' : 'bg-slate-100 text-slate-500'} text-xs px-2 py-0.5 rounded-full`}>{upcomingAppointments.length}</span>
              </button>
              <button 
                onClick={() => setAppointmentTab('past')}
                className={`${appointmentTab === 'past' ? 'text-[#0052CC] border-[#0052CC]' : 'text-slate-500 border-transparent hover:text-slate-700'} font-bold border-b-2 pb-3 flex items-center gap-2 transition-colors`}
              >
                <span className="material-symbols-outlined text-[18px]">history</span>
                Past
              </button>
            </div>

            {appointmentTab === 'upcoming' ? (
              <>
                <section className="mb-12">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Next Consultations</h2>
                  {upcomingAppointments.length > 0 ? (
                    <div className="grid gap-6">
                      {upcomingAppointments.map(apt => (
                        <div key={apt.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row p-4 gap-6">
                          <div className="w-full md:w-64 h-48 md:h-40 rounded-xl overflow-hidden shrink-0">
                            <img src={apt.image} alt={apt.doctor} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between py-1">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                              <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                                    apt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                  }`}>
                                    {apt.status}
                                  </span>
                                  <span className="text-xs text-slate-400 font-medium">REF: {apt.ref}</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">{apt.doctor}</h3>
                                <p className="text-[#0052CC] font-medium text-sm">{apt.specialty} • {apt.clinic}</p>
                              </div>
                              <div className="text-left md:text-right bg-slate-50 rounded-xl p-3 border border-slate-100 self-start">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{apt.date}</p>
                                <p className="text-xl font-black text-slate-900">{apt.time}</p>
                              </div>
                            </div>
                            <div className="flex flex-col md:flex-row md:items-center justify-between mt-4 pt-4 border-t border-slate-100 gap-4">
                              <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                                <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px]">medical_services</span> {apt.type}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <button onClick={() => handleCancelApt(apt.id)} className="px-6 py-2 rounded-lg border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors">Cancel</button>
                                <button className="px-6 py-2 rounded-lg bg-[#0052CC] text-white font-bold text-sm hover:bg-[#0052CC]/90 transition-colors">Reschedule</button>
                                <button onClick={() => setSelectedApt(apt)} className="px-6 py-2 rounded-lg bg-primary/10 text-primary font-bold text-sm hover:bg-primary hover:text-white transition-colors">Details</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-100">
                      <p className="text-slate-500">No upcoming appointments.</p>
                    </div>
                  )}
                </section>

                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Past Appointments</h2>
                    <button onClick={() => setAppointmentTab('past')} className="text-[#0052CC] font-bold text-sm hover:underline">See all history</button>
                  </div>
                  <div className="grid gap-4">
                    {pastAppointments.slice(0, 2).map(apt => (
                      <div key={apt.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                              apt.status === 'Completed' ? 'bg-slate-100 text-slate-600' : 'bg-rose-50 text-rose-600'
                            }`}>
                              {apt.status}
                            </span>
                            <span className="text-xs text-slate-400 font-medium">{apt.dateTime}</span>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-1">{apt.doctor}</h3>
                          <p className="text-slate-500 text-sm">{apt.specialty} • {apt.clinic}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            ) : (
              <section>
                <h2 className="text-xl font-bold text-slate-900 mb-6">All Past Appointments</h2>
                <div className="grid gap-4">
                  {pastAppointments.map(apt => (
                    <div key={apt.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                            apt.status === 'Completed' ? 'bg-slate-100 text-slate-600' : 'bg-rose-50 text-rose-600'
                          }`}>
                            {apt.status}
                          </span>
                          <span className="text-xs text-slate-400 font-medium">{apt.dateTime}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">{apt.doctor}</h3>
                        <p className="text-slate-500 text-sm">{apt.specialty} • {apt.clinic}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Details Modal */}
      {selectedApt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">Appointment Details</h3>
              <button 
                onClick={() => setSelectedApt(null)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="size-16 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl">calendar_month</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{selectedApt.doctor}</h4>
                  <p className="text-primary font-medium">{selectedApt.specialty}</p>
                </div>
              </div>
              
              <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-slate-400 mt-0.5">schedule</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Date & Time</p>
                    <p className="text-sm text-slate-600">{selectedApt.date}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-slate-400 mt-0.5">medical_services</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Appointment Type</p>
                    <p className="text-sm text-slate-600">{selectedApt.type}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-slate-400 mt-0.5">info</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Status</p>
                    <span className="inline-block mt-1 px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-md">
                      {selectedApt.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
              <button 
                onClick={() => setSelectedApt(null)}
                className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button className="flex-1 bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                Get Directions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
