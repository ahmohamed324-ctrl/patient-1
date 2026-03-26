import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const clinics = [
  { 
    id: 1, 
    name: 'City General Hospital', 
    type: 'General Hospital', 
    rating: 4.8, 
    reviews: 1240, 
    loc: 'New York, NY', 
    shortLoc: 'Downtown NY',
    description: 'Comprehensive family care and emergency services with state-of-the-art technology.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxh9ykeOBg8XzyfK85hB_1HF3V39CeMKIJ7Ey_xIcTdUG3pkp0eQJ40V0zRvfYaqM_y6M66J88B7xOxc_Oig9U8pHHHB40D-nkd-ZzrHykQ5H7ZxHcwbjHTjLM60OdefIEjpamTLkYuirn188iiNHva8YodkoOoQA_1G5YURSPad0QTsynrg6BOAQFPvFK3WC_BzrcGWnF83byAJCwPUnY1Fs1lpWPfBkwZJr0-VLnxmN_scqmrEnF4G2ASlm6hNxxhm3hxdmE8w',
    openTime: '08:00 AM',
    closeTime: '08:00 PM',
    isAlwaysOpen: true 
  },
  { 
    id: 2, 
    name: 'SwiftCare Urgent', 
    type: 'Urgent Care', 
    rating: 4.5, 
    reviews: 850, 
    loc: 'Boston, MA', 
    shortLoc: 'Back Bay, Boston',
    description: 'Rapid medical attention for non-life-threatening conditions with walk-in availability.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBx_yA7ahXEPd10iSaDQwN_8eh_b43niSTEHcHc79gArqooKWNJ4MIEWXTblKqKX77DJlmjlKkLXU8-P4sjrVyzLppKWut5yno32RjKwqfEw3B7XkVINBJYvaOsor1deq1TOD797hCt05oskR-7I0fTdYx1N3VmzsAl2MZVELL85nClKmSEN9EHOTJdq8cDk2OpG121onQU8xc_tpJ2g-1K7UDBp4vcJIJM472Fh8VBzZfbUp_raxMZcoqJFy9z3ymARe5RlyHXfw',
    openTime: '09:00 AM',
    closeTime: '09:00 PM',
    forceClosed: true
  },
  { 
    id: 3, 
    name: 'Mercy Medical Center', 
    type: 'Medical Center', 
    rating: 4.9, 
    reviews: 2100, 
    loc: 'Austin, TX', 
    shortLoc: 'South Austin',
    description: 'Focused on holistic healing and patient-centered rehabilitation programs.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZh_5Rm4LScY6hByulqBcnz-s_mIwupz1jGv-fvUeABeeZ8wGaBo2VGaZjt-RU2OI7KjB0Hi3Ix_bpqmgJHwhsBCu86lx0zbR3aT75FnxCMDRfpq5wn5QbqXLiGt83e4TlSJPrIPOQJ4AQ86YEj23PzqC6t_w17nz5O5AjChFeXicRfR-iH7OGhOePCIw7cg6y54-tpx7Z0XE7hBdp2H_3Lo97M6caw7u2JqgB-0CkTPwjd9K661i3IOgBw-fgQhTje-T5GLfAFg',
    openTime: '07:00 AM',
    closeTime: '10:00 PM',
    isAlwaysOpen: false
  },
  { 
    id: 4, 
    name: 'Children\'s Health', 
    type: 'Pediatric Clinic', 
    rating: 4.7, 
    reviews: 560, 
    loc: 'Chicago, IL', 
    shortLoc: 'Lincoln Park',
    description: 'Specialized pediatric care providing a friendly environment for children of all ages.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEs4GnXAVHIjvwp99soKIBUwwJbEhKVn2ZSfv7XS4uUmxB71rHTZQnh5qUt9lUtrUsSxFbuJv3lEpvfegMQ1BniW1cOquS6sHnL49cXHa1o26QRxDBtGe-6XHeYO0xEGIjzVPGnP2AtbTBo2V_SxZddeEimGq1JutQ8Gnc7lfDl76ijYirbTN8mKWTRgbvIVTKh9EtFvKchiynUhaQM-jP9-P2U43LkWcXGeGYvt39TnEiajT6x6oxd1W0Gr-YIZzkrfxtciikQg',
    openTime: '08:00 AM',
    closeTime: '06:00 PM',
    isAlwaysOpen: false
  },
  { 
    id: 5, 
    name: 'Neuroscience Institute', 
    type: 'Specialized Center', 
    rating: 5.0, 
    reviews: 320, 
    loc: 'San Francisco, CA', 
    shortLoc: 'Mission Bay',
    description: 'Leading research and treatment center for complex neurological conditions.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkyKaGx2gvHcenfynDNmhCUV_olyvqE8p7xUUjcLwfNfzGF3cKuTNjl5fFZdwaaDN_11YJdJiNZRwh8BW3sFVrZPBw5RW-RmjBUCp0Qc-MIB0rjmX4vlwCrXGKHsyUJftgsdiNQebwwzEmp7TErBYXXS1DwzCtFbkDvWta-PgfuUVzOujLQFoXYZH2oe-a0UxMwKzPXyfAT-PYgLLFXBzJ5oL4uY_wWnLpi36BmVaSnMQx7TmRPwqKRFkN6ZXehaEUH0Ht8Lt4-A',
    openTime: '08:00 AM',
    closeTime: '05:00 PM',
    forceClosed: true
  },
  { 
    id: 6, 
    name: 'Skin & Laser Center', 
    type: 'Dermatology Clinic', 
    rating: 4.6, 
    reviews: 780, 
    loc: 'Los Angeles, CA', 
    shortLoc: 'Beverly Hills',
    description: 'Advanced dermatological treatments and cosmetic laser procedures.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrpkpAKyZPT-3vvfX8fKIS3ViymnrEvlcF6WJnnC8a9eafn78IzvK-kXalJsyCt8NgKP80nDV4j7ylZJGqvyoU_b3WRI4_Oh8asIqcuVGrDaYbf7j1KJV2U-NN9YbrQzrtLTe0hgDZya5BwwtUi_Lop6nMjt8UA0OBO8MtOhJoLLUs2qEo7_FcQ-CVPdSrTM0L_hzWl57Tfdx6xD1BVz-vPpmEk5Rk36UO3QHvFdwy6mrFuTVm1l8-BuVa6i-KO74vy0hI-XSRJg',
    openTime: '10:00 AM',
    closeTime: '07:00 PM',
    isAlwaysOpen: false
  }
];

export default function Clinics() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClinics = clinics.filter(clinic => 
    clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    clinic.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    clinic.loc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-background-light min-h-screen">
      {/* Hero Section with Search */}
      <section className="relative bg-gradient-to-br from-[#0553c7] to-[#044099] px-6 py-16 lg:py-24 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl w-full">
          <h1 className="text-white text-4xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
            Find the Best Clinics
          </h1>
          <p className="text-white/80 text-lg lg:text-xl font-normal mb-10 max-w-2xl mx-auto">
            Discover top-rated medical facilities and specialized centers near you.
          </p>
          <div className="bg-white p-2 rounded-xl shadow-2xl flex flex-col lg:flex-row gap-2 w-full max-w-3xl mx-auto">
            <div className="flex-1 flex items-center px-4">
              <span className="material-symbols-outlined text-primary mr-3">search</span>
              <input 
                className="w-full border-none focus:ring-0 bg-transparent text-slate-700 py-3" 
                placeholder="Search by clinic name, type, or location..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="bg-primary text-white font-bold px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap">
              Search Clinics
            </button>
          </div>
        </div>
      </section>

      {/* Clinics Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClinics.map((clinic) => (
            <div key={clinic.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-primary/5 group flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={clinic.name} src={clinic.img} />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-sm">medical_services</span>
                  <span className="text-xs font-bold text-slate-900">{clinic.type}</span>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold leading-tight text-slate-900 group-hover:text-primary transition-colors">{clinic.name}</h3>
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded text-amber-600 shrink-0">
                    <span className="material-symbols-outlined text-sm filled">star</span>
                    <span className="text-xs font-bold">{clinic.rating}</span>
                  </div>
                </div>
                
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{clinic.description}</p>

                <div className="space-y-3 mb-8 mt-auto">
                  <div className="flex items-center gap-3 text-slate-500 text-sm">
                    <span className="material-symbols-outlined text-primary/60">location_on</span>
                    <span className="font-medium">{clinic.shortLoc}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 text-sm">
                    <span className="material-symbols-outlined text-primary/60">schedule</span>
                    {clinic.forceClosed ? (
                      <>
                        <span className="text-red-500 font-bold">Closed</span>
                        <span className="text-slate-400">• Opens {clinic.openTime}</span>
                      </>
                    ) : (
                      <>
                        <span className="text-emerald-600 font-bold">Open Now</span>
                        <span className="text-slate-400">• Closes {clinic.closeTime}</span>
                      </>
                    )}
                  </div>
                </div>
                <Link to={`/clinics/${clinic.id}`} className="block w-full text-center bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-[0.98]">
                  View Profile & Book
                </Link>
              </div>
            </div>
          ))}
        </div>
        {filteredClinics.length === 0 && (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
            <h3 className="text-xl font-bold text-slate-900">No clinics found</h3>
            <p className="text-slate-500">Try adjusting your search terms</p>
          </div>
        )}
      </main>
    </div>
  );
}
