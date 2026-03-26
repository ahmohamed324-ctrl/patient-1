import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@patient/contexts/AuthContext';

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading: authLoading, logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isDoctorDashboard = location.pathname.startsWith('/doctor-dashboard');
  const isClinicDashboard = location.pathname.startsWith('/clinic-dashboard');

  const notifications = [
    {
      id: 1,
      title: 'Appointment Confirmed',
      message: 'Your appointment with Dr. Sarah Miller is confirmed for tomorrow at 10:30 AM.',
      time: '2 hours ago',
      type: 'success',
      icon: 'check_circle'
    },
    {
      id: 2,
      title: 'New Lab Result',
      message: 'Your blood test results from City General Hospital are now available.',
      time: '5 hours ago',
      type: 'info',
      icon: 'lab_research'
    },
    {
      id: 3,
      title: 'Prescription Refill',
      message: 'Your prescription for Amoxicillin is ready for pickup at the pharmacy.',
      time: '1 day ago',
      type: 'warning',
      icon: 'medication'
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');

  if (isDoctorDashboard || isClinicDashboard) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  if (isAuthPage) {
    return (
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 px-6 py-4 md:px-20 lg:px-40 bg-white">
        <div className="flex items-center gap-3">
          <div className="size-8 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">health_metrics</span>
          </div>
          <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-tight">Horus</h2>
        </div>
        <button className="flex items-center justify-center rounded-lg h-10 bg-primary/10 text-primary gap-2 text-sm font-bold px-4 hover:bg-primary/20 transition-colors">
          <span className="material-symbols-outlined text-xl">help</span>
          <span>Support</span>
        </button>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-primary/10 px-6 py-4 md:px-20 lg:px-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-3xl font-bold">health_metrics</span>
            <h2 className="text-xl font-black tracking-tight">Horus</h2>
          </Link>
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-primary/5 rounded-lg px-3 py-1.5 w-80">
            <span className="material-symbols-outlined text-primary/60">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
              placeholder="Search doctors or clinics..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold">
          <Link to="/doctors" className="hover:text-primary transition-colors font-bold">Doctors</Link>
          <Link to="/clinics" className="hover:text-primary transition-colors font-bold">Clinics</Link>
          <Link to="/chat" className="hover:text-primary transition-colors font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-lg">smart_toy</span>
            Horus AI
          </Link>
          {user?.role === 'patient' && (
            <Link to="/patient" className="hover:text-primary transition-colors font-bold">
              Patient dashboard
            </Link>
          )}
          <Link to="/profile?tab=appointments" className="hover:text-primary transition-colors font-bold">My Appointments</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-primary/10 rounded-lg text-slate-600">
            <span className="material-symbols-outlined">language</span>
          </button>
          <div className="relative" ref={notificationsRef}>
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className={`p-2 rounded-lg transition-colors relative ${isNotificationsOpen ? 'bg-primary/10 text-primary' : 'hover:bg-primary/10 text-slate-600'}`}
            >
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-[60]">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <h3 className="font-black text-slate-900">Notifications</h3>
                  <button className="text-xs text-primary font-bold hover:underline">Mark all as read</button>
                </div>
                <div className="max-h-[400px] overflow-y-auto">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group"
                    >
                      <div className="flex gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          notification.type === 'success' ? 'bg-emerald-50 text-emerald-500' :
                          notification.type === 'warning' ? 'bg-amber-50 text-amber-500' :
                          'bg-blue-50 text-blue-500'
                        }`}>
                          <span className="material-symbols-outlined text-xl">{notification.icon}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{notification.title}</h4>
                            <span className="text-[10px] text-slate-400 font-medium">{notification.time}</span>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">{notification.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center border-t border-slate-100">
                  <button className="text-xs text-slate-400 font-bold hover:text-primary transition-colors">View all notifications</button>
                </div>
              </div>
            )}
          </div>
          <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 pl-1 hover:bg-slate-50 p-1 rounded-lg transition-colors"
            >
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold">{authLoading ? '…' : user?.full_name ?? 'Guest'}</p>
                <p className="text-[10px] text-primary">
                  {user ? `ID: #${user.id}` : 'Not signed in'}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/20 border-2 border-primary/30 overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt="Profile"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFvnV68mkRCs_aAxf2zxUB1Afb6zvHK0vHW8EBPIc7xX0Wvc_J2o7Cl-YKUh2aw39fWL0h8CCA1phJ7Vo9xkRnXgciBlDVQLA5lt1YgFhNLM78DtDeAhBVqpdF-pWqtWC_oe6HN4dUQAwqsmfiaaZb1C-FD4gF7y9P2zhLQikpEuFWh7ap7jowfSmvgJIgc7mG4AWH3Y15kSzMVX_O-UNKCicM4nOinPAa3k-Z3DAcHJDTz_RaqDGVvFBlL6NN10nUsp1MfsADiQ"
                />
              </div>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-[60]">
                <Link 
                  to="/profile" 
                  className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-primary/5 hover:text-primary transition-colors"
                  onClick={() => setIsProfileOpen(false)}
                >
                  <span className="material-symbols-outlined text-lg">person</span>
                  <span>Go to Profile</span>
                </Link>
                <Link 
                  to="#" 
                  className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-primary/5 hover:text-primary transition-colors"
                  onClick={() => setIsProfileOpen(false)}
                >
                  <span className="material-symbols-outlined text-lg">settings</span>
                  <span>Settings</span>
                </Link>
                <div className="h-[1px] bg-slate-100 my-1 mx-2"></div>
                <button
                  type="button"
                  onClick={() => {
                    setIsProfileOpen(false);
                    void (async () => {
                      try {
                        await logout();
                      } finally {
                        navigate('/login');
                      }
                    })();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">logout</span>
                  <span>Log Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export const Footer = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isDoctorDashboard = location.pathname.startsWith('/doctor-dashboard');
  const isClinicDashboard = location.pathname.startsWith('/clinic-dashboard');

  if (isAuthPage || isDoctorDashboard || isClinicDashboard) return null;

  return (
    <footer className="mt-auto border-t border-primary/10 bg-white py-16 px-6 md:px-20 lg:px-40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 text-primary mb-6">
            <span className="material-symbols-outlined text-2xl font-bold">health_metrics</span>
            <h2 className="text-xl font-black tracking-tight">Horus</h2>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            Advanced health management platform connecting patients with world-class specialists securely and efficiently.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link className="hover:text-primary transition-colors" to="/doctors">Find a Doctor</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="#">Emergency Care</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/clinics">Clinic Locations</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="#">Patient FAQs</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link className="hover:text-primary transition-colors" to="#">Terms of Service</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="#">Privacy Policy</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="#">HIPAA Compliance</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="#">Cookie Settings</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Connect</h4>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined text-lg">mail</span>
            </a>
            <a className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
              <span className="material-symbols-outlined text-lg">call</span>
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-slate-100 text-center text-slate-400 text-xs">
        © 2024 Horus Medical Group. All rights reserved.
      </div>
    </footer>
  );
};
