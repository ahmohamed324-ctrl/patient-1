import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ClinicDashboard() {
  const [activeView, setActiveView] = useState('dashboard');
  const [staffSearchQuery, setStaffSearchQuery] = useState('');
  const [staffDeptFilter, setStaffDeptFilter] = useState('All');
  const [aptSearchQuery, setAptSearchQuery] = useState('');
  const [aptDateFilter, setAptDateFilter] = useState('');
  const [aptDeptFilter, setAptDeptFilter] = useState('All Departments');
  const [aptDoctorFilter, setAptDoctorFilter] = useState('All Doctors');
  const [isResetPasswordModalOpen, setIsResetPasswordModalOpen] = useState(false);
  const [selectedStaffForReset, setSelectedStaffForReset] = useState<any>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();
  
  const renderDashboardOverview = () => (
    <div className="p-8 space-y-8">
      {/* Welcome Header */}
      <section>
        <h3 className="font-headline text-2xl font-bold text-on-surface">Clinic Overview</h3>
        <p className="text-on-surface-variant text-sm mt-1">Real-time performance metrics for Sentinel Health</p>
      </section>

      {/* Metrics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Today Card */}
        <div className="bg-primary p-6 rounded-xl flex flex-col justify-between relative overflow-hidden group transition-all duration-300">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start relative z-10">
            <div className="p-3 bg-white/20 rounded-lg">
              <span className="material-symbols-outlined text-white">event_available</span>
            </div>
            <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-1 rounded-full flex items-center gap-1">
              <span className="material-symbols-outlined text-[10px]">trending_up</span> 12%
            </span>
          </div>
          <div className="mt-8 relative z-10">
            <p className="text-white/80 text-xs font-medium uppercase tracking-wider">Total Today</p>
            <h4 className="text-3xl font-bold text-white mt-1">24</h4>
          </div>
        </div>

        {/* Total Patients Card */}
        <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between group hover:bg-primary transition-all duration-300">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary-fixed rounded-lg group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-white">person</span>
            </div>
            <span className="text-[10px] font-bold text-tertiary bg-tertiary-fixed px-2 py-1 rounded-full">+12%</span>
          </div>
          <div className="mt-8">
            <p className="text-slate-500 text-xs font-medium group-hover:text-white/70">Total Patients</p>
            <h4 className="text-3xl font-bold text-on-surface mt-1 group-hover:text-white">12,482</h4>
          </div>
        </div>

        {/* Doctors Card */}
        <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between group hover:bg-secondary transition-all duration-300">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-secondary-fixed rounded-lg group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-secondary group-hover:text-white">medical_services</span>
            </div>
          </div>
          <div className="mt-8">
            <p className="text-slate-500 text-xs font-medium group-hover:text-white/70">Active Doctors</p>
            <h4 className="text-3xl font-bold text-on-surface mt-1 group-hover:text-white">48</h4>
          </div>
        </div>

        {/* Weekly Appointments */}
        <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between group hover:bg-primary-container transition-all duration-300">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary-fixed rounded-lg group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-white">event_available</span>
            </div>
            <span className="text-[10px] font-bold text-primary-container bg-primary-fixed px-2 py-1 rounded-full">On Track</span>
          </div>
          <div className="mt-8">
            <p className="text-slate-500 text-xs font-medium group-hover:text-white/70">Weekly Appointments</p>
            <h4 className="text-3xl font-bold text-on-surface mt-1 group-hover:text-white">842</h4>
          </div>
        </div>
      </div>

      {/* Dashboard Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Staff Section */}
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="font-headline text-lg font-bold text-on-surface">Recent Staff</h3>
              <p className="text-slate-500 text-xs">Manage medical personnel across departments</p>
            </div>
            <button onClick={() => setActiveView('staff')} className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container-high hover:bg-primary-container hover:text-white text-primary text-xs font-bold rounded-lg transition-all group">
              View All
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
          <div className="space-y-4">
            {/* Staff Item 1 */}
            <div className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container-low rounded-xl transition-colors group">
              <div className="flex items-center gap-4">
                <img alt="Doctor profile" className="w-12 h-12 rounded-xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChBUw9zbfzwwh881xBjFfYCicOOibN0UYPFv7joomtInzlPx24cNGYJYYC3Dgmi27ahQE2IIsQRCRKprgQyVm5p6qejwUgMSSGx8GpmYlItqNT5z9GGxbGBekDaaVa0j_YG0-V6ONGzFUORsxY2UUzpuF-9ZtSmw3NkfKq8WelKVUzsSRM7-hMGk087eFW-qhUNBmWWPJUfuyd0wqHaYgyLo0ps3q3uh1iPNbj_hj_vI39rQy4wL5ziwB5LGQOboJnfrjinS7EkA" />
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Dr. James Anderson</h5>
                  <p className="text-xs text-slate-500">Cardiology Department</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:block text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Status</p>
                  <span className="text-xs font-medium text-green-600">On Duty</span>
                </div>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>

            {/* Staff Item 2 */}
            <div className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container-low rounded-xl transition-colors group">
              <div className="flex items-center gap-4">
                <img alt="Doctor profile" className="w-12 h-12 rounded-xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5uc4F2WgIa0ZWOf5j79jxkxX-ALzd4_QlYOkjSDm2lduyKZ4nt-tiSDMoNAIM8seZSh_Y-A0vEs2O_NhinX3RKIK_TsaI7eGxbCdgWMQaehu1jKIa2peZEaG7yMMjNnFcD8uVL0eiCizlUAdIYqQv8aKZMbn8X1CpIjOajeazYcf8SdA9E9J8brOWRZcUv6-nNmvmGiI71FRqokfLlHNazGI00mV6VWWx4nqf7qj2s13PNWChzB0ECFXHfPZIgPTaLvfWiLa8nQ" />
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Dr. Elena Martinez</h5>
                  <p className="text-xs text-slate-500">Pediatrics Department</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:block text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Status</p>
                  <span className="text-xs font-medium text-slate-400">Off Duty</span>
                </div>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>

            {/* Staff Item 3 */}
            <div className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container-low rounded-xl transition-colors group">
              <div className="flex items-center gap-4">
                <img alt="Doctor profile" className="w-12 h-12 rounded-xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6V7KHDt6OIJAfJBaYYalQWkk1xUT1mCYFK-G76u3n2jYsKSTdII4egBA6MTZg2qIEWUlMutHcScIjL739LaZNWhdzA3FC35HogiLsRhrzBvRS42ucIrRXAjrWuxphrlPs1OvvTLbTrl4ElYs7tCeI-5tmnLmwza-ytuiBlqORKkAHC3craxxAAKDn2TpBYZlFKaSeL0UH1CK2L4z5FvviMlRafK47DlpUnHcbhIb6P3mqmjYK9LHeesyyWLxQnkpzxzRLP1NX1w" />
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Dr. Robert Taylor</h5>
                  <p className="text-xs text-slate-500">General Surgery</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:block text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Status</p>
                  <span className="text-xs font-medium text-tertiary">In Surgery</span>
                </div>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>

            {/* Staff Item 4 */}
            <div className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container-low rounded-xl transition-colors group">
              <div className="flex items-center gap-4">
                <img alt="Doctor profile" className="w-12 h-12 rounded-xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2JYerCPcMPdrKy4AaTv4-eN1BDJLpawsab-feXOlgMTg8wZG2BqBlGGiZdCqhSi_DB7h1Rj10ozbYcgsxgSj-ucvdSm_j9YYKuX9qmljC2cPsRy5Kmfa9dT7-O42UR0dJjtmXLiSyFr1y52T-_Gc81fZwNZaGwS08j984VTNbblsJbAA4L9jEcw-nVv0-1iaURFapCwYfAEeKiZ2YIjN35IO7i0IjyUoF3sbWy1sflG0ju0jUCthMCysl6yhVFCNbKAUBpyHTRQ" />
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Dr. Sarah Williams</h5>
                  <p className="text-xs text-slate-500">Neurology Department</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:block text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Status</p>
                  <span className="text-xs font-medium text-green-600">On Duty</span>
                </div>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Panel: Today's Appointments */}
        <div className="bg-surface-container-low rounded-xl p-8 flex flex-col">
          <div className="mb-6">
            <h3 className="font-headline text-lg font-bold text-on-surface">Upcoming Today</h3>
            <p className="text-slate-500 text-xs">Next 3 scheduled appointments</p>
          </div>
          <div className="flex-1 space-y-6">
            {/* Appointment card */}
            <div className="relative pl-6 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-primary-container before:rounded-full">
              <p className="text-[10px] font-bold text-primary-container">09:30 AM</p>
              <h6 className="text-sm font-bold text-on-surface mt-1">Michael Henderson</h6>
              <p className="text-xs text-slate-500">Routine Checkup - Dr. Chen</p>
            </div>
            <div className="relative pl-6 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-tertiary before:rounded-full">
              <p className="text-[10px] font-bold text-tertiary">10:45 AM</p>
              <h6 className="text-sm font-bold text-on-surface mt-1">Linda Thompson</h6>
              <p className="text-xs text-slate-500">Urgent Consultation - Dr. Anderson</p>
            </div>
            <div className="relative pl-6 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-slate-300 before:rounded-full">
              <p className="text-[10px] font-bold text-slate-400">11:15 AM</p>
              <h6 className="text-sm font-bold text-on-surface mt-1">Arthur Morgan</h6>
              <p className="text-xs text-slate-500">Follow-up Lab Results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStaff = () => {
    const staffList = [
      { name: 'Dr. James Anderson', role: 'Senior Surgeon', dept: 'Cardiology', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChBUw9zbfzwwh881xBjFfYCicOOibN0UYPFv7joomtInzlPx24cNGYJYYC3Dgmi27ahQE2IIsQRCRKprgQyVm5p6qejwUgMSSGx8GpmYlItqNT5z9GGxbGBekDaaVa0j_YG0-V6ONGzFUORsxY2UUzpuF-9ZtSmw3NkfKq8WelKVUzsSRM7-hMGk087eFW-qhUNBmWWPJUfuyd0wqHaYgyLo0ps3q3uh1iPNbj_hj_vI39rQy4wL5ziwB5LGQOboJnfrjinS7EkA' },
      { name: 'Dr. Elena Martinez', role: 'Pediatrician', dept: 'Pediatrics', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5uc4F2WgIa0ZWOf5j79jxkxX-ALzd4_QlYOkjSDm2lduyKZ4nt-tiSDMoNAIM8seZSh_Y-A0vEs2O_NhinX3RKIK_TsaI7eGxbCdgWMQaehu1jKIa2peZEaG7yMMjNnFcD8uVL0eiCizlUAdIYqQv8aKZMbn8X1CpIjOajeazYcf8SdA9E9J8brOWRZcUv6-nNmvmGiI71FRqokfLlHNazGI00mV6VWWx4nqf7qj2s13PNWChzB0ECFXHfPZIgPTaLvfWiLa8nQ' },
      { name: 'Dr. Robert Taylor', role: 'Surgeon', dept: 'General Surgery', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6V7KHDt6OIJAfJBaYYalQWkk1xUT1mCYFK-G76u3n2jYsKSTdII4egBA6MTZg2qIEWUlMutHcScIjL739LaZNWhdzA3FC35HogiLsRhrzBvRS42ucIrRXAjrWuxphrlPs1OvvTLbTrl4ElYs7tCeI-5tmnLmwza-ytuiBlqORKkAHC3craxxAAKDn2TpBYZlFKaSeL0UH1CK2L4z5FvviMlRafK47DlpUnHcbhIb6P3mqmjYK9LHeesyyWLxQnkpzxzRLP1NX1w' },
      { name: 'Dr. Sarah Williams', role: 'Neurologist', dept: 'Neurology', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2JYerCPcMPdrKy4AaTv4-eN1BDJLpawsab-feXOlgMTg8wZG2BqBlGGiZdCqhSi_DB7h1Rj10ozbYcgsxgSj-ucvdSm_j9YYKuX9qmljC2cPsRy5Kmfa9dT7-O42UR0dJjtmXLiSyFr1y52T-_Gc81fZwNZaGwS08j984VTNbblsJbAA4L9jEcw-nVv0-1iaURFapCwYfAEeKiZ2YIjN35IO7i0IjyUoF3sbWy1sflG0ju0jUCthMCysl6yhVFCNbKAUBpyHTRQ' },
      { name: 'Nurse Emily Davis', role: 'Head Nurse', dept: 'Emergency', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChBUw9zbfzwwh881xBjFfYCicOOibN0UYPFv7joomtInzlPx24cNGYJYYC3Dgmi27ahQE2IIsQRCRKprgQyVm5p6qejwUgMSSGx8GpmYlItqNT5z9GGxbGBekDaaVa0j_YG0-V6ONGzFUORsxY2UUzpuF-9ZtSmw3NkfKq8WelKVUzsSRM7-hMGk087eFW-qhUNBmWWPJUfuyd0wqHaYgyLo0ps3q3uh1iPNbj_hj_vI39rQy4wL5ziwB5LGQOboJnfrjinS7EkA' },
    ];

    const filteredStaff = staffList.filter(staff => {
      const matchesSearch = staff.name.toLowerCase().includes(staffSearchQuery.toLowerCase()) || 
                            staff.role.toLowerCase().includes(staffSearchQuery.toLowerCase());
      const matchesDept = staffDeptFilter === 'All' || staff.dept === staffDeptFilter;
      return matchesSearch && matchesDept;
    });

    const departments = ['All', ...Array.from(new Set(staffList.map(s => s.dept)))];

    return (
      <div className="p-8 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-headline text-2xl font-bold text-on-surface">Staff Directory</h2>
            <p className="text-slate-500 text-sm mt-1">Manage doctors, nurses, and administrative personnel</p>
          </div>
          <button onClick={() => setActiveView('add-staff')} className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
            <span className="material-symbols-outlined text-sm">add</span>
            Add Staff Member
          </button>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-slate-200/60 overflow-hidden">
          <div className="p-4 border-b border-slate-200/60 flex justify-between items-center bg-slate-50/50">
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                <span className="material-symbols-outlined text-sm">search</span>
              </span>
              <input 
                type="text" 
                placeholder="Search staff..." 
                value={staffSearchQuery}
                onChange={(e) => setStaffSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
              />
            </div>
            <div className="flex gap-2">
              <select 
                value={staffDeptFilter}
                onChange={(e) => setStaffDeptFilter(e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept === 'All' ? 'All Departments' : dept}</option>
                ))}
              </select>
            </div>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200/60 text-xs uppercase tracking-wider text-slate-500 font-bold">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Department</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {filteredStaff.map((staff, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={staff.img} alt={staff.name} className="w-10 h-10 rounded-full object-cover" />
                      <span className="font-bold text-sm text-on-surface">{staff.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-slate-600">{staff.role}</td>
                  <td className="p-4 text-sm text-slate-600">{staff.dept}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        title="Reset Password" 
                        onClick={() => {
                          setSelectedStaffForReset(staff);
                          setIsResetPasswordModalOpen(true);
                        }}
                        className="p-2 text-slate-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50"
                      >
                        <span className="material-symbols-outlined text-[20px]">lock_reset</span>
                      </button>
                      <button title="Deactivate Account" className="p-2 text-slate-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50">
                        <span className="material-symbols-outlined text-[20px]">person_off</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStaff.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500 text-sm">
                    No staff members found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderAddStaff = () => (
    <div className="p-10 max-w-6xl mx-auto">
      {/* Hero Header */}
      <div className="mb-10">
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-4">
          <button onClick={() => setActiveView('staff')} className="hover:text-primary transition-colors">Staff Directory</button>
          <span className="material-symbols-outlined text-[10px]">chevron_right</span>
          <span className="text-blue-600">Add New Staff Member</span>
        </nav>
        <h2 className="text-3xl font-headline font-extrabold text-on-surface tracking-tight">Add New Staff</h2>
        <p className="text-slate-500 mt-2 max-w-2xl text-sm">Register a new medical professional to the clinic's directory. Ensure all clinical information is accurate for patient visibility and internal records.</p>
      </div>

      {/* Bento Form Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Identity */}
        <div className="lg:col-span-8 space-y-8">
          {/* Basic Information Card */}
          <section className="bg-surface-container-lowest p-8 rounded-xl border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined">person</span>
              </span>
              <h3 className="font-headline font-bold text-lg text-on-surface">Professional Identity</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Staff Name</label>
                <input className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-4 text-sm transition-all outline-none" placeholder="Dr. Julian Thorne" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Role</label>
                <input className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-4 text-sm transition-all outline-none" placeholder="e.g. Senior Surgeon" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Specialization</label>
                <select className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-4 text-sm transition-all outline-none appearance-none">
                  <option>Select Specialization</option>
                  <option>Cardiology</option>
                  <option>Pediatrics</option>
                  <option>Neurology</option>
                  <option>Orthopedics</option>
                  <option>Dermatology</option>
                  <option>General Medicine</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Professional Bio</label>
                <textarea className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-4 text-sm transition-all outline-none resize-none" placeholder="Briefly describe the professional's experience, certifications, and medical philosophy..." rows={4}></textarea>
              </div>
            </div>
          </section>

          {/* Credentials Card */}
          <section className="bg-surface-container-lowest p-8 rounded-xl border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined">lock</span>
              </span>
              <h3 className="font-headline font-bold text-lg text-on-surface">Access Credentials</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                <input className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-4 text-sm transition-all outline-none" placeholder="j.thorne@clinicalsentry.com" type="email"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                <input className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-4 text-sm transition-all outline-none" placeholder="••••••••" type="password"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Confirm Password</label>
                <input className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-4 text-sm transition-all outline-none" placeholder="••••••••" type="password"/>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Availability */}
        <div className="lg:col-span-4 space-y-8">
          {/* Availability Card */}
          <section className="bg-surface-container-lowest p-8 rounded-xl border border-slate-200/60 shadow-sm sticky top-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined">schedule</span>
              </span>
              <h3 className="font-headline font-bold text-lg text-on-surface">Working Schedule</h3>
            </div>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, idx) => (
                <div key={day} className="group border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-slate-700">{day}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input defaultChecked={idx < 5} className="sr-only peer" type="checkbox"/>
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="flex gap-3 items-center">
                    <input className="flex-1 text-xs border border-slate-200 bg-slate-50 rounded-md focus:ring-1 focus:ring-primary py-1.5 px-2 outline-none" type="time" defaultValue={idx < 5 ? "09:00" : "10:00"}/>
                    <span className="text-slate-400 text-[10px] font-medium">to</span>
                    <input className="flex-1 text-xs border border-slate-200 bg-slate-50 rounded-md focus:ring-1 focus:ring-primary py-1.5 px-2 outline-none" type="time" defaultValue={idx < 5 ? "17:00" : "14:00"}/>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col gap-3">
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                Save Staff Member
              </button>
              <button onClick={() => setActiveView('staff')} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-lg transition-all">
                Cancel
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  const renderAppointments = () => {
    const appointmentsData = [
      { rawDate: '2023-10-27', date: 'Oct 27, 2023', time: '09:15 AM', patient: 'Alexander Wright', doctor: 'Dr. Sarah Jenkins', doctorRole: 'Primary', dept: 'Cardiology', deptColor: 'bg-blue-50 text-blue-700' },
      { rawDate: '2023-10-27', date: 'Oct 27, 2023', time: '10:30 AM', patient: 'Maria Lopez', doctor: 'Dr. Marcus Thorne', doctorRole: 'Consultant', dept: 'Neurology', deptColor: 'bg-amber-50 text-amber-700' },
      { rawDate: '2023-10-27', date: 'Oct 27, 2023', time: '11:45 AM', patient: 'Julian Hayes', doctor: 'Dr. Elena Rodriguez', doctorRole: 'Primary', dept: 'Pediatrics', deptColor: 'bg-purple-50 text-purple-700' },
      { rawDate: '2023-10-27', date: 'Oct 27, 2023', time: '01:30 PM', patient: 'Emma Bennett', doctor: 'Dr. Sarah Jenkins', doctorRole: 'Primary', dept: 'Cardiology', deptColor: 'bg-blue-50 text-blue-700' },
    ];

    const filteredAppointments = appointmentsData.filter(apt => {
      const matchesSearch = apt.patient.toLowerCase().includes(aptSearchQuery.toLowerCase());
      const matchesDate = aptDateFilter ? apt.rawDate === aptDateFilter : true;
      const matchesDept = aptDeptFilter === 'All Departments' || apt.dept === aptDeptFilter;
      const matchesDoctor = aptDoctorFilter === 'All Doctors' || apt.doctor === aptDoctorFilter;
      return matchesSearch && matchesDate && matchesDept && matchesDoctor;
    });

    const clearFilters = () => {
      setAptSearchQuery('');
      setAptDateFilter('');
      setAptDeptFilter('All Departments');
      setAptDoctorFilter('All Doctors');
    };

    return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-primary font-bold text-xs uppercase tracking-widest">Administration</span>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mt-1">Appointments</h2>
          <p className="text-on-surface-variant mt-2 max-w-md">Manage and monitor all clinical visits across departments with real-time status updates.</p>
        </div>
      </div>

      {/* Filter Controls - Bento Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-1 p-5 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/15 space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-tighter">Search Patient</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-primary text-lg">search</span>
            <input 
              className="w-full bg-transparent border-none focus:ring-0 pl-7 text-sm font-medium text-on-surface outline-none" 
              type="text" 
              placeholder="Name..."
              value={aptSearchQuery}
              onChange={(e) => setAptSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="lg:col-span-1 p-5 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/15 space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-tighter">Date Range</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-primary text-lg">calendar_month</span>
            <input 
              className="w-full bg-transparent border-none focus:ring-0 pl-7 text-sm font-medium text-on-surface outline-none" 
              type="date" 
              value={aptDateFilter}
              onChange={(e) => setAptDateFilter(e.target.value)}
            />
          </div>
        </div>
        <div className="lg:col-span-1 p-5 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/15 space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-tighter">Department</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-primary text-lg">cardiology</span>
            <select 
              className="w-full bg-transparent border-none focus:ring-0 pl-7 text-sm font-medium text-on-surface appearance-none outline-none"
              value={aptDeptFilter}
              onChange={(e) => setAptDeptFilter(e.target.value)}
            >
              <option>All Departments</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
              <option>General Medicine</option>
            </select>
          </div>
        </div>
        <div className="lg:col-span-1 p-5 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/15 space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-tighter">Practitioner</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-primary text-lg">medical_services</span>
            <select 
              className="w-full bg-transparent border-none focus:ring-0 pl-7 text-sm font-medium text-on-surface appearance-none outline-none"
              value={aptDoctorFilter}
              onChange={(e) => setAptDoctorFilter(e.target.value)}
            >
              <option>All Doctors</option>
              <option>Dr. Sarah Jenkins</option>
              <option>Dr. Marcus Thorne</option>
              <option>Dr. Elena Rodriguez</option>
            </select>
          </div>
        </div>
        <div className="lg:col-span-1 flex items-center justify-end">
          <button 
            onClick={clearFilters}
            className="w-full lg:w-auto px-6 py-4 rounded-2xl bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2 text-primary font-bold text-sm"
          >
            <span className="material-symbols-outlined">filter_list</span>
            Clear Filters
          </button>
        </div>
      </div>

      {/* Main Data Table Container */}
      <div className="bg-surface-container-lowest rounded-[2rem] shadow-sm border border-outline-variant/15 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low">
                <th className="px-8 py-5 text-xs font-extrabold text-slate-500 uppercase tracking-widest">Date & Time</th>
                <th className="px-8 py-5 text-xs font-extrabold text-slate-500 uppercase tracking-widest">Patient Name</th>
                <th className="px-8 py-5 text-xs font-extrabold text-slate-500 uppercase tracking-widest">Doctor Name</th>
                <th className="px-8 py-5 text-xs font-extrabold text-slate-500 uppercase tracking-widest">Department</th>
                <th className="px-8 py-5 text-xs font-extrabold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((apt, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-on-surface">{apt.date}</span>
                        <span className="text-xs text-on-surface-variant font-medium">{apt.time}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-on-surface">{apt.patient}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-on-surface">{apt.doctor}</span>
                        <span className={`text-[10px] font-bold ${apt.doctorRole === 'Primary' ? 'text-primary' : 'text-slate-400'}`}>{apt.doctorRole}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${apt.deptColor}`}>{apt.dept}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-8 py-12 text-center text-slate-500">
                    No appointments found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-8 py-5 bg-surface-container-low/30 border-t border-slate-100/50 flex items-center justify-between">
          <span className="text-xs font-medium text-on-surface-variant">
            Showing {filteredAppointments.length} of {appointmentsData.length} appointments
          </span>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-outline-variant/30 hover:bg-white transition-colors disabled:opacity-50" disabled>
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="p-2 rounded-lg border border-outline-variant/30 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    );
  };

  const renderResetPasswordModal = () => {
    if (!isResetPasswordModalOpen) return null;

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-on-surface">Reset Password</h3>
              <p className="text-xs text-slate-500 mt-1">For {selectedStaffForReset?.name}</p>
            </div>
            <button 
              onClick={() => setIsResetPasswordModalOpen(false)}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-slate-400">close</span>
            </button>
          </div>
          
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">New Password</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">lock</span>
                <input 
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Confirm Password</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">lock_reset</span>
                <input 
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {newPassword && confirmPassword && newPassword !== confirmPassword && (
              <p className="text-[10px] text-red-500 font-medium">Passwords do not match</p>
            )}
          </div>

          <div className="p-6 bg-slate-50 flex gap-3">
            <button 
              onClick={() => setIsResetPasswordModalOpen(false)}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-white transition-all"
            >
              Cancel
            </button>
            <button 
              disabled={!newPassword || newPassword !== confirmPassword}
              onClick={() => {
                // Logic to reset password would go here
                setIsResetPasswordModalOpen(false);
                setNewPassword('');
                setConfirmPassword('');
              }}
              className="flex-1 px-4 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20"
            >
              Reset Password
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderSettings = () => (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="font-headline text-2xl font-bold text-on-surface">Clinic Settings</h2>
        <p className="text-slate-500 text-sm mt-1">Manage your clinic's profile and preferences</p>
      </div>

      {/* General Information Section */}
      <div className="bg-surface-container-lowest border border-slate-200/60 rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-200/60">
          <h3 className="text-lg font-bold text-on-surface">General Information</h3>
          <p className="text-sm text-slate-500 mt-1">Update your clinic's basic details</p>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Clinic Name</label>
              <input type="text" defaultValue="Sentinel Health" className="w-full px-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Registration Number</label>
              <input type="text" defaultValue="REG-2023-8942" className="w-full px-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-slate-700">Address</label>
              <input type="text" defaultValue="124 Medical Center Blvd, Suite 300, New York, NY 10001" className="w-full px-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Contact Email</label>
              <input type="email" defaultValue="admin@sentinelhealth.com" className="w-full px-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Phone Number</label>
              <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
          <div className="pt-4 flex justify-end">
            <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg text-sm font-bold transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Working Hours Section */}
      <section className="space-y-6">
        <div className="flex items-end justify-between px-2">
          <div>
            <h3 className="text-xl font-headline font-bold text-on-surface">Working Hours</h3>
            <p className="text-sm text-on-surface-variant">Set the standard availability for patient bookings.</p>
          </div>
          <button className="text-sm font-semibold text-primary hover:underline flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">history</span>
            View Change Log
          </button>
        </div>
        <div className="bg-surface-container-low rounded-xl p-1">
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-1">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
              <div key={day} className="bg-surface-container-lowest p-6 rounded-lg flex flex-col gap-4 border border-outline-variant/10">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm text-on-surface">{day}</span>
                  <input defaultChecked className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
                </div>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400">Open</label>
                    <input className="w-full bg-surface border-none rounded text-xs p-2 font-medium" type="time" defaultValue="08:00"/>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400">Close</label>
                    <input className="w-full bg-surface border-none rounded text-xs p-2 font-medium" type="time" defaultValue={day === 'Friday' ? '17:00' : '18:00'}/>
                  </div>
                </div>
              </div>
            ))}
            {['Saturday', 'Sunday'].map((day) => (
              <div key={day} className="bg-surface-container p-6 rounded-lg flex flex-col gap-4 opacity-70">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm text-on-surface">{day}</span>
                  <input className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
                </div>
                <div className="flex-1 flex items-center justify-center border-2 border-dashed border-outline-variant/20 rounded">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Closed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button className="px-6 py-2 rounded-lg font-bold text-sm bg-surface-container-high text-on-surface-variant hover:bg-surface-dim transition-all">Discard</button>
          <button className="px-8 py-2 rounded-lg font-bold text-sm bg-gradient-to-r from-primary to-primary-container text-on-primary shadow-md hover:opacity-90 transition-all">Save Changes</button>
        </div>
      </section>

      {/* Admin Management Section */}
      <section className="space-y-6">
        <div className="flex items-end justify-between px-2">
          <div>
            <h3 className="text-xl font-headline font-bold text-on-surface">Admin Management</h3>
            <p className="text-sm text-on-surface-variant">Manage individuals with access to clinical operational settings.</p>
          </div>
          <div className="flex gap-4">
            <span className="text-xs text-on-surface-variant italic">2 of 5 admin seats filled</span>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Invite Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
              <h4 className="text-sm font-bold text-on-surface mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">person_add</span>
                Add New Administrator
              </h4>
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-tighter">Select Existing Staff</label>
                  <div className="relative">
                    <select className="w-full bg-surface-container-low border-none rounded-lg text-sm px-4 py-3 appearance-none focus:ring-2 focus:ring-primary/20">
                      <option>Select a doctor...</option>
                      <option>Dr. Sarah Chen (Cardiology)</option>
                      <option>Dr. Marcus Wright (Neurology)</option>
                      <option>Dr. Elena Rodriguez (Pediatrics)</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">keyboard_arrow_down</span>
                  </div>
                </div>
                <div className="relative py-2 flex items-center">
                  <div className="flex-grow border-t border-outline-variant/30"></div>
                  <span className="flex-shrink mx-4 text-[10px] font-bold text-slate-400 uppercase">Or</span>
                  <div className="flex-grow border-t border-outline-variant/30"></div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-tighter">Invite via Email</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">mail</span>
                    <input className="w-full bg-surface-container-low border-none rounded-lg text-sm pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary/20" placeholder="colleague@clinic.com" type="email"/>
                  </div>
                </div>
                <button className="w-full py-3 bg-secondary text-on-secondary font-bold text-sm rounded-lg hover:bg-secondary/90 transition-colors shadow-sm mt-2">
                  Send Invitation
                </button>
              </div>
            </div>
            <div className="bg-tertiary-fixed p-6 rounded-xl border border-tertiary/10">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-tertiary text-2xl">security</span>
                <div>
                  <h5 className="text-sm font-bold text-on-tertiary-fixed mb-1">Security Protocol</h5>
                  <p className="text-xs text-on-tertiary-fixed-variant leading-relaxed">Administrators have full access to billing, staff records, and clinic settings. Revoke access immediately if a staff member leaves the organization.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Current Admins List */}
          <div className="lg:col-span-2">
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(0,26,65,0.04)] border border-outline-variant/10">
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <h4 className="text-sm font-bold text-on-surface">Active Administrators</h4>
                <div className="flex gap-2">
                  <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors">
                    <span className="material-symbols-outlined text-sm">filter_list</span>
                  </button>
                </div>
              </div>
              <div className="divide-y divide-outline-variant/10">
                {/* Admin Item 1 */}
                <div className="p-4 hover:bg-surface-container-lowest flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary-fixed-dim">
                      <img alt="Admin Headshot" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU1zXQGXoeyuLLF4QNV1WDf42kiCfafj6PiBz30fcllsczMwawocB9RgVcf-T4uKCmnYZOjWWYycQGSjevGgfPhhNZ7tn3WCxcYELD0KzoKxqNJU-lR2ZmukmUITyfTVfaa7AiEGCx5qM8lfMTEoFAy1o7uaniEJ_Vk58e2lKY-kZJkbUaMEFq15rfn6OsiXt4rt0Bdpu8GJjDfc5_eAsWWn7bMchoEcBqG1rERFeb3xFQQPWZJcAE21RU2ciPRTUoSf3NVKtNeg"/>
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-on-surface">Julian Vane</h5>
                      <p className="text-xs text-on-surface-variant">Chief Medical Officer • julian.v@sentinel.med</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-primary-fixed-dim text-on-primary-fixed-variant text-[10px] font-bold uppercase rounded">Full Access</span>
                    <button className="p-2 text-slate-400 hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-xl">more_vert</span>
                    </button>
                  </div>
                </div>
                {/* Admin Item 2 */}
                <div className="p-4 hover:bg-surface-container-lowest flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-tertiary-fixed">
                      <img alt="Admin Headshot" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATQ6vCaCacT7yvuVZ6NxVnl2m7e4xFKUh8AgyR1JGLD6azovrFM_Bhhuo1b1PubvJX3rwEJfNwgqZGQPRUfKxDCTPBHPZ5q-1ojbpLI7L028P1zxsJvS_yg-aImQbGwzP5XsTe0pG12cRMqUG_DS3jUrjcpSMCXJxoyXDd_Eikb5pY4J4i5D0bgIp_N1jJ_EvsjxYvTyFCi8A3zjikB3_4VSRM8vGQoJdZQdEDjdiRFn517mzPz0mTYALny7BEq-FhPTUIg8x5vw"/>
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-on-surface">Sarah Chen, MD</h5>
                      <p className="text-xs text-on-surface-variant">Head of Cardiology • s.chen@sentinel.med</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-surface-container text-on-surface-variant text-[10px] font-bold uppercase rounded">Clinical Lead</span>
                    <button className="p-2 text-slate-400 hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-xl">more_vert</span>
                    </button>
                  </div>
                </div>
                {/* Pending Invite */}
                <div className="p-4 bg-surface-container-low/30 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-outline-variant/40 flex items-center justify-center text-slate-300">
                      <span className="material-symbols-outlined">hourglass_empty</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-slate-400">m.wright@neurology.com</h5>
                      <p className="text-xs text-slate-400 italic">Invitation sent 2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="text-[10px] font-bold text-primary uppercase hover:underline">Resend</button>
                    <button className="p-2 text-slate-400 hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-xl">cancel</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notifications Section */}
      <div className="bg-surface-container-lowest border border-slate-200/60 rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-200/60">
          <h3 className="text-lg font-bold text-on-surface">Notifications & Alerts</h3>
          <p className="text-sm text-slate-500 mt-1">Configure how you receive updates</p>
        </div>
        <div className="p-6 space-y-4">
          {[
            { title: 'Email Notifications', desc: 'Receive daily summaries and critical alerts via email', active: true },
            { title: 'SMS Alerts', desc: 'Get text messages for emergency admissions', active: false },
            { title: 'Patient Reminders', desc: 'Automatically send appointment reminders to patients', active: true },
          ].map((setting, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0 last:pb-0">
              <div>
                <h4 className="text-sm font-bold text-on-surface">{setting.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{setting.desc}</p>
              </div>
              <button className={`w-11 h-6 rounded-full relative transition-colors ${setting.active ? 'bg-primary' : 'bg-slate-200'}`}>
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${setting.active ? 'left-6' : 'left-1'}`}></span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-surface font-body text-on-background selection:bg-primary-container selection:text-on-primary-container">
      {/* SideNavBar */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-50 flex flex-col border-r border-slate-200/50 z-50">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shadow-sm">
              <span className="material-symbols-outlined">health_and_safety</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-blue-900 font-headline leading-tight">Sentinel Health</h1>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Medical Administration</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 mt-4">
          <ul className="space-y-1">
            <li>
              <button 
                onClick={() => setActiveView('dashboard')}
                className={`w-full flex items-center gap-3 px-6 py-3 transition-all ${activeView === 'dashboard' ? 'text-blue-700 font-bold border-r-4 border-blue-600 bg-white' : 'text-slate-600 hover:bg-slate-200/50'}`}
              >
                <span className="material-symbols-outlined">dashboard</span>
                <span className="font-inter text-sm font-medium">Dashboard</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveView('staff')}
                className={`w-full flex items-center gap-3 px-6 py-3 transition-all ${activeView === 'staff' ? 'text-blue-700 font-bold border-r-4 border-blue-600 bg-white' : 'text-slate-600 hover:bg-slate-200/50'}`}
              >
                <span className="material-symbols-outlined">group</span>
                <span className="font-inter text-sm font-medium">Staff</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveView('appointments')}
                className={`w-full flex items-center gap-3 px-6 py-3 transition-all ${activeView === 'appointments' ? 'text-blue-700 font-bold border-r-4 border-blue-600 bg-white' : 'text-slate-600 hover:bg-slate-200/50'}`}
              >
                <span className="material-symbols-outlined">calendar_today</span>
                <span className="font-inter text-sm font-medium">Appointments</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveView('settings')}
                className={`w-full flex items-center gap-3 px-6 py-3 transition-all ${activeView === 'settings' ? 'text-blue-700 font-bold border-r-4 border-blue-600 bg-white' : 'text-slate-600 hover:bg-slate-200/50'}`}
              >
                <span className="material-symbols-outlined">settings</span>
                <span className="font-inter text-sm font-medium">Clinic Settings</span>
              </button>
            </li>
          </ul>
        </nav>
        <div className="p-4 border-t border-slate-200/50">
          <button onClick={() => navigate('/login')} className="w-full flex items-center gap-3 text-slate-600 px-4 py-3 hover:bg-slate-200/50 transition-all">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-inter text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        {/* TopAppBar */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 flex justify-between items-center w-full px-8 py-4 border-b border-slate-200/50">
          <div className="flex items-center gap-8">
            <h2 className="font-headline text-xl font-bold tracking-tight text-blue-800">Clinical Sentinel</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-blue-600 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-slate-500 hover:text-blue-600 transition-colors">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right">
                <p className="text-xs font-bold text-on-surface">Dr. Sarah Chen</p>
                <p className="text-[10px] text-slate-500">Chief Administrator</p>
              </div>
              <img alt="User Profile" className="w-10 h-10 rounded-full border-2 border-white shadow-sm group-hover:ring-2 group-hover:ring-primary-container transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeB4oJFCHsjwlr9qkKvthn_apIx3vR6Oke400CxkmVYq5SPU9WCu0k9flpRVtdWvL9_SJOLBOwbnlV54LsXHyx_3_A_6bes0c38gDlnwy7sMOeKBWcDR3YYJbZ6Ps_M-JCikQ8jSrQFGb_XkAmTXJZfHO3x8S_d7mWQtBhUSTY74qRGv8z6LVHLsv_N6t7lUT44uJpQq8SY_Aa0323ywvgLSuhCmjZY3sqwZIJKejIGMBO5ocuT9RqI3-ZTIp1-SQHOdQBYdJh-w" />
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto">
          {activeView === 'dashboard' && renderDashboardOverview()}
          {activeView === 'staff' && renderStaff()}
          {activeView === 'add-staff' && renderAddStaff()}
          {activeView === 'appointments' && renderAppointments()}
          {activeView === 'settings' && renderSettings()}
        </div>
        {renderResetPasswordModal()}
      </main>

      {/* Contextual FAB */}
      {activeView === 'dashboard' && (
        <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform z-50">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      )}
    </div>
  );
}
