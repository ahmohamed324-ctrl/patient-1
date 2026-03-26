import React from 'react';
import { Link, useParams } from 'react-router-dom';

export default function ClinicProfile() {
  const { id } = useParams();

  return (
    <div className="bg-background-light min-h-screen pb-20">
      {/* Clinic Header */}
      <section className="bg-white border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="w-full lg:w-1/3 h-80 rounded-2xl overflow-hidden shadow-lg">
              <img 
                className="w-full h-full object-cover" 
                alt="Clinic" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxh9ykeOBg8XzyfK85hB_1HF3V39CeMKIJ7Ey_xIcTdUG3pkp0eQJ40V0zRvfYaqM_y6M66J88B7xOxc_Oig9U8pHHHB40D-nkd-ZzrHykQ5H7ZxHcwbjHTjLM60OdefIEjpamTLkYuirn188iiNHva8YodkoOoQA_1G5YURSPad0QTsynrg6BOAQFPvFK3WC_BzrcGWnF83byAJCwPUnY1Fs1lpWPfBkwZJr0-VLnxmN_scqmrEnF4G2ASlm6hNxxhm3hxdmE8w" 
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">General Hospital</span>
                <div className="flex items-center gap-1 text-amber-500">
                  <span className="material-symbols-outlined text-sm filled">star</span>
                  <span className="text-sm font-bold">4.8 (1.2k reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl font-black tracking-tight mb-4">City General Hospital</h1>
              <p className="text-slate-500 text-lg mb-8 leading-relaxed max-w-2xl">
                Providing world-class healthcare services with a focus on patient comfort and advanced medical technology. Our multi-disciplinary team is dedicated to your well-being.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <main className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Services */}
          <section>
            <h2 className="text-2xl font-black mb-8">Medical Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Emergency Care', icon: 'emergency' },
                { name: 'Cardiology', icon: 'favorite' },
                { name: 'Pediatrics', icon: 'child_care' },
                { name: 'Neurology', icon: 'psychology' },
                { name: 'Orthopedics', icon: 'accessibility_new' },
                { name: 'Radiology', icon: 'radiology' }
              ].map((service) => (
                <div key={service.name} className="flex items-center gap-4 p-4 bg-white border border-primary/5 rounded-xl">
                  <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">{service.icon}</span>
                  </div>
                  <span className="font-bold text-slate-700">{service.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Available Doctors */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black">Available Doctors</h2>
              <Link to="/doctors" className="text-primary font-bold text-sm">View All</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { 
                  id: 1, 
                  name: 'Dr. Sarah Miller', 
                  specialty: 'Cardiology', 
                  info: 'Specialist in non-invasive cardiology and heart failure management.',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEs4GnXAVHIjvwp99soKIBUwwJbEhKVn2ZSfv7XS4uUmxB71rHTZQnh5qUt9lUtrUsSxFbuJv3lEpvfegMQ1BniW1cOquS6sHnL49cXHa1o26QRxDBtGe-6XHeYO0xEGIjzVPGnP2AtbTBo2V_SxZddeEimGq1JutQ8Gnc7lfDl76ijYirbTN8mKWTRgbvIVTKh9EtFvKchiynUhaQM-jP9-P2U43LkWcXGeGYvt39TnEiajT6x6oxd1W0Gr-YIZzkrfxtciikQg' 
                },
                { 
                  id: 2, 
                  name: 'Dr. James Wilson', 
                  specialty: 'Pediatrics', 
                  info: 'Expert in pediatric preventive care and adolescent medicine.',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDakPcXGBptY19aAHL19KRRx2hkRztzUAuecDlLFP-FjvFHx_gQvI8qvaNjCwxUxU1c1-Mh2emRuVHEHO90cZiS-o-LIULHnujKG15PHgKBCJtAQRfyuKxWXsjQpWmxiMXFbEnl9HQpoWhyfZLPdIdKBflf_gqp7cBwXvJqAfpZvXflp5wIxfbmmcn6h0m3QLtbYU_lTI1CxnyYPdG8C72_5Fj2dniwbvZjCpiMY5SGSworpN3l4lg5O3Fg5LZyrM9cbWOD08tC5A' 
                }
              ].map((doc) => (
                <div key={doc.id} className="bg-white border border-primary/5 p-5 rounded-2xl flex flex-col gap-4 group hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                      <img className="w-full h-full object-cover" alt={doc.name} src={doc.img} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900">{doc.name}</h4>
                      <p className="text-primary text-xs font-bold uppercase tracking-wider">{doc.specialty}</p>
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {doc.info}
                  </p>
                  <Link to={`/booking/${doc.id}`} className="w-full bg-primary/5 text-primary hover:bg-primary hover:text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    Book Appointment
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Contact Information */}
          <div className="bg-white p-8 rounded-2xl border border-primary/5 shadow-sm">
            <h3 className="text-xl font-black mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Address</p>
                  <p className="text-sm font-bold text-slate-900">123 Medical Plaza, New York, NY 10001</p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=123+Medical+Plaza,+New+York,+NY+10001" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-primary font-bold hover:underline flex items-center gap-1 mt-1"
                  >
                    Get Directions
                    <span className="material-symbols-outlined text-xs">open_in_new</span>
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-sm font-bold text-slate-900">+1 (555) 000-1234</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Email</p>
                  <p className="text-sm font-bold text-slate-900">contact@citygeneral.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">language</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Website</p>
                  <p className="text-sm font-bold text-slate-900">www.citygeneralhospital.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="bg-white p-8 rounded-2xl border border-primary/5 shadow-sm">
            <h3 className="text-xl font-black mb-6">Opening Hours</h3>
            <div className="space-y-4">
              {[
                { day: 'Monday', hours: '08:00 AM - 08:00 PM' },
                { day: 'Tuesday', hours: '08:00 AM - 08:00 PM' },
                { day: 'Wednesday', hours: '08:00 AM - 08:00 PM' },
                { day: 'Thursday', hours: '08:00 AM - 08:00 PM' },
                { day: 'Friday', hours: '08:00 AM - 08:00 PM' },
                { day: 'Saturday', hours: '09:00 AM - 05:00 PM' },
                { day: 'Sunday', hours: 'Closed', closed: true }
              ].map((item) => (
                <div key={item.day} className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">{item.day}</span>
                  <span className={`font-bold ${item.closed ? 'text-red-500' : 'text-slate-900'}`}>{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location Map Placeholder */}
          <div className="bg-white p-4 rounded-2xl border border-primary/5 shadow-sm overflow-hidden space-y-4">
            <div className="h-60 rounded-xl bg-slate-100 relative flex items-center justify-center overflow-hidden">
              <img 
                className="w-full h-full object-cover opacity-50" 
                alt="Map" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxh9ykeOBg8XzyfK85hB_1HF3V39CeMKIJ7Ey_xIcTdUG3pkp0eQJ40V0zRvfYaqM_y6M66J88B7xOxc_Oig9U8pHHHB40D-nkd-ZzrHykQ5H7ZxHcwbjHTjLM60OdefIEjpamTLkYuirn188iiNHva8YodkoOoQA_1G5YURSPad0QTsynrg6BOAQFPvFK3WC_BzrcGWnF83byAJCwPUnY1Fs1lpWPfBkwZJr0-VLnxmN_scqmrEnF4G2ASlm6hNxxhm3hxdmE8w" 
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-primary">
                <span className="material-symbols-outlined text-4xl animate-bounce">location_on</span>
                <p className="text-xs font-black mt-2 bg-white px-2 py-1 rounded shadow">City General Hospital</p>
              </div>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=123+Medical+Plaza,+New+York,+NY+10001" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-slate-50 text-slate-700 hover:bg-slate-100 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all border border-slate-200"
            >
              <span className="material-symbols-outlined text-sm">directions</span>
              Get Directions
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
