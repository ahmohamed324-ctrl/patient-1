import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-10 py-8">
      {/* Welcome Hero */}
      <section className="mb-10">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0553c7] to-[#044099] p-8 md:p-12 text-white shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">Welcome back, Alex</h1>
            <p className="text-lg opacity-90 mb-8 font-medium">Find the best medical care and manage your health records in one seamless place.</p>
          </div>
          <div className="absolute top-0 right-0 h-full w-1/3 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[200px] absolute -right-10 -top-10">medical_services</span>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {[
          { icon: 'person_search', title: 'Top Doctors', desc: 'Consult with the highest-rated specialists in your region.', link: '/doctors', label: 'Browse Experts' },
          { icon: 'bolt', title: 'Instant Booking', desc: 'Skip the queue and book your consultation in under 2 minutes.', link: '/doctors', label: 'Schedule Now' }
        ].map((action) => (
          <div key={action.title} className="bg-white border border-primary/5 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow group flex flex-col">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">{action.icon}</span>
            </div>
            <h3 className="text-xl font-bold mb-2">{action.title}</h3>
            <p className="text-slate-500 text-sm mb-4">{action.desc}</p>
            <Link className="text-primary font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform" to={action.link}>
              {action.label} <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        ))}
      </section>

      {/* Featured Clinics */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black">Featured Clinics</h2>
            <p className="text-slate-500 text-sm">Top-rated medical facilities near you</p>
          </div>
          <Link to="/clinics" className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold text-sm hover:bg-primary/20 transition-colors">
            See All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 1, name: 'City General Hospital', desc: 'State-of-the-art facility specializing in comprehensive family care and emergency services.', loc: 'New York, NY', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxh9ykeOBg8XzyfK85hB_1HF3V39CeMKIJ7Ey_xIcTdUG3pkp0eQJ40V0zRvfYaqM_y6M66J88B7xOxc_Oig9U8pHHHB40D-nkd-ZzrHykQ5H7ZxHcwbjHTjLM60OdefIEjpamTLkYuirn188iiNHva8YodkoOoQA_1G5YURSPad0QTsynrg6BOAQFPvFK3WC_BzrcGWnF83byAJCwPUnY1Fs1lpWPfBkwZJr0-VLnxmN_scqmrEnF4G2ASlm6hNxxhm3hxdmE8w' },
            { id: 2, name: 'SwiftCare Urgent', desc: 'Rapid medical attention for non-life-threatening conditions with walk-in availability.', loc: 'Boston, MA', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBx_yA7ahXEPd10iSaDQwN_8eh_b43niSTEHcHc79gArqooKWNJ4MIEWXTblKqKX77DJlmjlKkLXU8-P4sjrVyzLppKWut5yno32RjKwqfEw3B7XkVINBJYvaOsor1deq1TOD797hCt05oskR-7I0fTdYx1N3VmzsAl2MZVELL85nClKmSEN9EHOTJdq8cDk2OpG121onQU8xc_tpJ2g-1K7UDBp4vcJIJM472Fh8VBzZfbUp_raxMZcoqJFy9z3ymARe5RlyHXfw' },
            { id: 3, name: 'Mercy Medical Center', desc: 'Focused on holistic healing and patient-centered rehabilitation programs.', loc: 'Austin, TX', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZh_5Rm4LScY6hByulqBcnz-s_mIwupz1jGv-fvUeABeeZ8wGaBo2VGaZjt-RU2OI7KjB0Hi3Ix_bpqmgJHwhsBCu86lx0zbR3aT75FnxCMDRfpq5wn5QbqXLiGt83e4TlSJPrIPOQJ4AQ86YEj23PzqC6t_w17nz5O5AjChFeXicRfR-iH7OGhOePCIw7cg6y54-tpx7Z0XE7hBdp2H_3Lo97M6caw7u2JqgB-0CkTPwjd9K661i3IOgBw-fgQhTje-T5GLfAFg' }
          ].map((clinic) => (
            <div key={clinic.id} className="bg-white border border-primary/5 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group">
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={clinic.name} src={clinic.img} />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <h4 className="font-bold text-xl leading-tight mb-2 text-slate-900">{clinic.name}</h4>
                  <p className="text-slate-500 text-sm mb-4 leading-relaxed">{clinic.desc}</p>
                  <div className="flex items-center gap-2 text-primary font-medium text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>{clinic.loc}</span>
                  </div>
                </div>
                <div className="mt-auto pt-4">
                  <Link to={`/clinics/${clinic.id}`} className="block w-full text-center bg-primary/5 hover:bg-primary text-primary hover:text-white py-2.5 rounded-lg font-bold text-sm transition-all">View Clinic</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Specialists */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black">Featured Specialists</h2>
            <p className="text-slate-500 text-sm">Highly recommended based on your recent activity</p>
          </div>
          <Link to="/doctors" className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold text-sm hover:bg-primary/20 transition-colors">
            See All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: 1, name: 'Dr. Sarah Miller', specialty: 'Cardiology', hospital: 'City General Hospital', loc: 'New York, NY', price: 120, rating: 4.9, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEs4GnXAVHIjvwp99soKIBUwwJbEhKVn2ZSfv7XS4uUmxB71rHTZQnh5qUt9lUtrUsSxFbuJv3lEpvfegMQ1BniW1cOquS6sHnL49cXHa1o26QRxDBtGe-6XHeYO0xEGIjzVPGnP2AtbTBo2V_SxZddeEimGq1JutQ8Gnc7lfDl76ijYirbTN8mKWTRgbvIVTKh9EtFvKchiynUhaQM-jP9-P2U43LkWcXGeGYvt39TnEiajT6x6oxd1W0Gr-YIZzkrfxtciikQg' },
            { id: 2, name: 'Dr. James Wilson', specialty: 'Pediatrics', hospital: "Children's Medical Center", loc: 'Boston, MA', price: 95, rating: 4.8, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDakPcXGBptY19aAHL19KRRx2hkRztzUAuecDlLFP-FjvFHx_gQvI8qvaNjCwxUxU1c1-Mh2emRuVHEHO90cZiS-o-LIULHnujKG15PHgKBCJtAQRfyuKxWXsjQpWmxiMXFbEnl9HQpoWhyfZLPdIdKBflf_gqp7cBwXvJqAfpZvXflp5wIxfbmmcn6h0m3QLtbYU_lTI1CxnyYPdG8C72_5Fj2dniwbvZjCpiMY5SGSworpN3l4lg5O3Fg5LZyrM9cbWOD08tC5A' },
            { id: 3, name: 'Dr. Elena Rodriguez', specialty: 'Neurology', hospital: 'Neuroscience Institute', loc: 'Austin, TX', price: 150, rating: 5.0, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkyKaGx2gvHcenfynDNmhCUV_olyvqE8p7xUUjcLwfNfzGF3cKuTNjl5fFZdwaaDN_11YJdJiNZRwh8BW3sFVrZPBw5RW-RmjBUCp0Qc-MIB0rjmX4vlwCrXGKHsyUJftgsdiNQebwwzEmp7TErBYXXS1DwzCtFbkDvWta-PgfuUVzOujLQFoXYZH2oe-a0UxMwKzPXyfAT-PYgLLFXBzJ5oL4uY_wWnLpi36BmVaSnMQx7TmRPwqKRFkN6ZXehaEUH0Ht8Lt4-A' },
            { id: 4, name: 'Dr. Michael Chen', specialty: 'Dermatology', hospital: 'Skin & Laser Center', loc: 'San Francisco, CA', price: 110, rating: 4.7, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrpkpAKyZPT-3vvfX8fKIS3ViymnrEvlcF6WJnnC8a9eafn78IzvK-kXalJsyCt8NgKP80nDV4j7ylZJGqvyoU_b3WRI4_Oh8asIqcuVGrDaYbf7j1KJV2U-NN9YbrQzrtLTe0hgDZya5BwwtUi_Lop6nMjt8UA0OBO8MtOhJoLLUs2qEo7_FcQ-CVPdSrTM0L_hzWl57Tfdx6xD1BVz-vPpmEk5Rk36UO3QHvFdwy6mrFuTVm1l8-BuVa6i-KO74vy0hI-XSRJg' }
          ].map((doc) => (
            <div key={doc.id} className="bg-white border border-primary/5 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
              <div className="relative h-48 bg-slate-100">
                <img className="w-full h-full object-cover" alt={doc.name} src={doc.img} />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-yellow-500 text-sm filled">star</span>
                  <span className="text-xs font-bold text-slate-900">{doc.rating}</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="mb-4">
                  <h4 className="font-bold text-lg leading-tight mb-1 text-slate-900">{doc.name}</h4>
                  <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{doc.specialty}</p>
                  <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                    <span className="material-symbols-outlined text-sm">apartment</span>
                    <span>{doc.hospital}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-xs">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>{doc.loc}</span>
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Consultation</p>
                    <p className="text-lg font-black text-slate-900">${doc.price}</p>
                  </div>
                  <Link to={`/booking/${doc.id}`} className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 transition-all active:scale-[0.95]">Book Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Chat Invitation */}
      <section className="mb-12">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="w-24 h-24 md:w-32 md:h-32 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0 animate-pulse">
            <span className="material-symbols-outlined text-6xl md:text-7xl">smart_toy</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-black mb-3 tracking-tight">Need instant health advice?</h2>
            <p className="text-slate-600 text-lg mb-6 max-w-2xl font-medium">Meet the Horus AI Assistant. Get instant answers to your medical questions, symptom checking, and guidance on next steps, available 24/7.</p>
            <Link 
              to="/chat"
              className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all flex items-center gap-2 mx-auto md:mx-0 shadow-lg shadow-primary/20 active:scale-95 inline-flex w-fit"
            >
              <span className="material-symbols-outlined">chat</span>
              Chat Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
