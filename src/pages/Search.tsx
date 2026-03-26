import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

// Mock data copied from Doctors.tsx and Clinics.tsx for search functionality
const doctors = [
  { id: 1, name: 'Dr. James Wilson', title: 'Senior Cardiologist', category: 'cardiology', rating: 4.9, reviews: 124, hospital: 'City Heart Institute', loc: 'Downtown, New York', price: 150, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxf9ATNm2-ZHfJEC9XoW9h1NaXGMddhJCn7Ewa8GwZF_Iz_pQ7y-K1yKa6VS3QmxLuJey7ogVNEOjWz00M-qFaptl_0Z30QBYQeOwnfL0xceM7dwIMK2R8DvMzGOsE8CELENaEWGxhQK-7sT7BpRebZWPB_Oy3L45xZ_aPzN_xLNiENNvLXvPx2sATmj3zTIbKoFYjX42fP-wzGESNuUWH4uvQoPxRxNqJm2632Phtze1uzNDTfTJcx8TaWN_CeNbuoTWFDWyyzg' },
  { id: 2, name: 'Dr. Sarah Chen', title: 'Cardiovascular Surgeon', category: 'cardiology', rating: 4.8, reviews: 98, hospital: 'Metropolitan Medical Center', loc: 'Upper East Side, NY', price: 200, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcnzm7bWTFkDjkIeOv9kedIFR6djwOXcMypL_-zpjOh4GD-cwfkPrL_eF0TeT0DtiMspVEeui8_Toix9RFk_bBXeY0h7C_usFiYfGo6juR-RUNvmVn80V1tzdP1rZ7pSxAF6px_FxXkDm81E5DpufkjaiB1cpNJP-ZTf7tI5QrlNm3YaiWwLKcdhlGED96qfqFXdC1L0bcQWcNgti7c_04Joaf4hjzvS39jSHnUe6gt0YLKTN4xTm6bBsjkaDCKhPZYjx0sSEk2w' },
  { id: 3, name: 'Dr. Robert Miller', title: 'Interventional Cardiologist', category: 'cardiology', rating: 4.9, reviews: 156, hospital: 'Advanced Heart Clinic', loc: 'Brooklyn Heights, NY', price: 175, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpyBGWnqSUJXextdcqk9qESpLvWXvg-HktH5FPnfyunYF5y2Pf84iOECzGS7ezEki7j24TXjt23q6ZRNb82xpd8QEFCenSn8-GnjSEJa-bBt-Mfh95b76s-RO1dJZc-kqnFWdemXn6JKz0a8KXyvC6XncMBIYJA6-myfLGSawM2Xy__4He_g0BIlF0hZJK3TuAmw7n76I6GBLD4_tJox_2tSwsJAa_zueDJzWRPhuBvsv6lVjN7Of5XjXov4pFi4CmtcCq7YUjOQ' },
  { id: 4, name: 'Dr. Emily Watson', title: 'Pediatrician', category: 'pediatrics', rating: 5.0, reviews: 210, hospital: 'Kids Care Plus', loc: 'Queens, New York', price: 120, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDW7IBF8LEX2gMKKPLij9tVqywpCxzdA58pmJ31dhoeDKLu2VYQqfQBWRj4qX4WFPrdBihzOlHZaWBT6KY04jUUgv11aGD9A1qyF_wm4aFaQN-kEmr-WW0ahHIzMlfIQ8Jr-_C2CO4W23_Dk7jUIADfoujcv28mla69Iu84oJjYo6kfIlqe6JWPE7OG3fl5G9sIksYHTK2_iOCHQPgEzLCzZleuYBI3KL8-bDWrKu8fRh4Oq6NVYWFrcCw92bvu-qu22TfnGLAH2g' },
  { id: 5, name: 'Dr. David Miller', title: 'Child Psychiatrist', category: 'pediatrics', rating: 4.7, reviews: 85, hospital: 'Bright Minds Clinic', loc: 'Staten Island, NY', price: 180, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCennRAF2XieEfr2Bc5WiwESi0PqDvUvSRlutqSEJJMXhz9XAjXGNx7LAoVqkzAIJte_vmwiff9jXi3rZmpUH9Jpf43CFddrt_1XYp7SjcDF51vsk6rPgSoO7rH9Bk2h-T-ZmrX5A3SR77P1o1CGCDSJg7GVh3XLN9_ou2QLh4yErruWETfbSJ2gdleYGTELbAHVGkjs2zPgSp-cPDDiL2II_7rTjfwzgcdg1lZM0CMUuYuSDdkE08SUNsmDUXKsoz-j5O4wGmUdw' },
  { id: 6, name: 'Dr. Sophia Garcia', title: 'Neonatologist', category: 'pediatrics', rating: 4.9, reviews: 142, hospital: 'Newborn Specialty Center', loc: 'The Bronx, NY', price: 210, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcIbBCUfuy5zfWHYmKgT7thPQxZhLOw8PP5kMW0EkAIkafEafRaXtihf-tkem7KIMhXP1Dzl57w-S6OwgNDrTFeoAKEgkydzyMNk2G3M4tJKzvA8nJAcEfHUWKxpz3DBt11PJ6Zq5sisYzTvtxLaQe8UKgTTTKU5VeP5RL6PUSw8WzRLYCRrXxyuVZhUf_vt_LSAztqXmzhxpJUYnibecssCeO5usLGP0JYnvF5jrfQvGCoKb9nsfJncw6qEEC-Me6ppxuB6qa7w' },
  { id: 7, name: 'Dr. Elena Rodriguez', title: 'Neurologist', category: 'neurology', rating: 5.0, reviews: 180, hospital: 'Neuroscience Institute', loc: 'Austin, TX', price: 150, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkyKaGx2gvHcenfynDNmhCUV_olyvqE8p7xUUjcLwfNfzGF3cKuTNjl5fFZdwaaDN_11YJdJiNZRwh8BW3sFVrZPBw5RW-RmjBUCp0Qc-MIB0rjmX4vlwCrXGKHsyUJftgsdiNQebwwzEmp7TErBYXXS1DwzCtFbkDvWta-PgfuUVzOujLQFoXYZH2oe-a0UxMwKzPXyfAT-PYgLLFXBzJ5oL4uY_wWnLpi36BmVaSnMQx7TmRPwqKRFkN6ZXehaEUH0Ht8Lt4-A' },
  { id: 10, name: 'Dr. Marcus Thorne', title: 'Neurosurgeon', category: 'neurology', rating: 4.9, reviews: 145, hospital: 'Brain & Spine Center', loc: 'Chicago, IL', price: 250, img: 'https://picsum.photos/seed/doc10/400/400' },
  { id: 11, name: 'Dr. Linda Vance', title: 'Clinical Neurologist', category: 'neurology', rating: 4.8, reviews: 92, hospital: 'City Neurology Care', loc: 'Boston, MA', price: 160, img: 'https://picsum.photos/seed/doc11/400/400' },
  { id: 8, name: 'Dr. Thomas Wright', title: 'Orthopedic Surgeon', category: 'orthopedic', rating: 4.7, reviews: 215, hospital: 'OrthoCare Center', loc: 'San Diego, CA', price: 185, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEs4GnXAVHIjvwp99soKIBUwwJbEhKVn2ZSfv7XS4uUmxB71rHTZQnh5qUt9lUtrUsSxFbuJv3lEpvfegMQ1BniW1cOquS6sHnL49cXHa1o26QRxDBtGe-6XHeYO0xEGIjzVPGnP2AtbTBo2V_SxZddeEimGq1JutQ8Gnc7lfDl76ijYirbTN8mKWTRgbvIVTKh9EtFvKchiynUhaQM-jP9-P2U43LkWcXGeGYvt39TnEiajT6x6oxd1W0Gr-YIZzkrfxtciikQg' },
  { id: 12, name: 'Dr. Sarah Jenkins', title: 'Sports Medicine Specialist', category: 'orthopedic', rating: 4.9, reviews: 178, hospital: 'Elite Sports Ortho', loc: 'Miami, FL', price: 195, img: 'https://picsum.photos/seed/doc12/400/400' },
  { id: 13, name: 'Dr. Robert Chen', title: 'Joint Replacement Surgeon', category: 'orthopedic', rating: 4.8, reviews: 134, hospital: 'Joint Health Institute', loc: 'Seattle, WA', price: 220, img: 'https://picsum.photos/seed/doc13/400/400' },
  { id: 9, name: 'Dr. Michael Chen', title: 'Dermatologist', category: 'dermatology', rating: 4.9, reviews: 162, hospital: 'Skin & Laser Center', loc: 'San Francisco, CA', price: 110, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrpkpAKyZPT-3vvfX8fKIS3ViymnrEvlcF6WJnnC8a9eafn78IzvK-kXalJsyCt8NgKP80nDV4j7ylZJGqvyoU_b3WRI4_Oh8asIqcuVGrDaYbf7j1KJV2U-NN9YbrQzrtLTe0hgDZya5BwwtUi_Lop6nMjt8UA0OBO8MtOhJoLLUs2qEo7_FcQ-CVPdSrTM0L_hzWl57Tfdx6xD1BVz-vPpmEk5Rk36UO3QHvFdwy6mrFuTVm1l8-BuVa6i-KO74vy0hI-XSRJg' },
  { id: 14, name: 'Dr. Lisa Ray', title: 'Cosmetic Dermatologist', category: 'dermatology', rating: 5.0, reviews: 245, hospital: 'Aesthetic Skin Care', loc: 'Los Angeles, CA', price: 180, img: 'https://picsum.photos/seed/doc14/400/400' },
  { id: 15, name: 'Dr. Kevin Hart', title: 'Pediatric Dermatologist', category: 'dermatology', rating: 4.7, reviews: 89, hospital: 'Family Skin Clinic', loc: 'Denver, CO', price: 130, img: 'https://picsum.photos/seed/doc15/400/400' }
];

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

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const { filteredDoctors, filteredClinics } = useMemo(() => {
    const q = query.toLowerCase();
    
    if (!q) return { filteredDoctors: [], filteredClinics: [] };

    const docs = doctors.filter(d => 
      d.name.toLowerCase().includes(q) || 
      d.title.toLowerCase().includes(q) || 
      d.hospital.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q)
    );

    const clins = clinics.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.type.toLowerCase().includes(q) || 
      c.loc.toLowerCase().includes(q)
    );

    return { filteredDoctors: docs, filteredClinics: clins };
  }, [query]);

  return (
    <div className="bg-background-light min-h-screen pb-20">
      <div className="bg-white border-b border-primary/10 py-8 px-6 md:px-20 lg:px-40">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-black text-slate-900 mb-2">Search Results</h1>
          <p className="text-slate-500">
            Showing results for <span className="font-bold text-primary">"{query}"</span>
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {!query ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search</span>
            <h3 className="text-xl font-bold text-slate-900">Enter a search term</h3>
            <p className="text-slate-500">Search for doctors, clinics, or specialties</p>
          </div>
        ) : filteredDoctors.length === 0 && filteredClinics.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
            <h3 className="text-xl font-bold text-slate-900">No results found</h3>
            <p className="text-slate-500">Try adjusting your search terms</p>
          </div>
        ) : (
          <>
            {/* Doctors Results */}
            {filteredDoctors.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined">stethoscope</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Doctors ({filteredDoctors.length})</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDoctors.map((doc) => (
                    <div key={doc.id} className="bg-white rounded-xl shadow-sm border border-primary/5 p-5 flex flex-col">
                      <div className="flex gap-4 mb-4">
                        <div className="size-20 bg-slate-100 rounded-lg shrink-0 overflow-hidden">
                          <img alt={doc.name} className="w-full h-full object-cover" src={doc.img} />
                        </div>
                        <div className="flex flex-col justify-center">
                          <h4 className="text-lg font-bold">{doc.name}</h4>
                          <p className="text-primary text-sm font-medium">{doc.title}</p>
                          <div className="flex items-center gap-1 text-amber-500 mt-1">
                            <span className="material-symbols-outlined text-sm filled">star</span>
                            <span className="text-xs font-bold text-slate-600">{doc.rating} ({doc.reviews} reviews)</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3 mb-6 flex-grow">
                        <div className="flex items-center gap-2 text-slate-600 text-sm">
                          <span className="material-symbols-outlined text-primary/60">apartment</span>
                          <span>{doc.hospital}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600 text-sm">
                          <span className="material-symbols-outlined text-primary/60">location_on</span>
                          <span>{doc.loc}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600 text-sm">
                          <span className="material-symbols-outlined text-primary/60">payments</span>
                          <span className="font-semibold text-slate-900">${doc.price.toFixed(2)}</span>
                          <span className="text-xs">per consultation</span>
                        </div>
                      </div>
                      <Link to={`/booking/${doc.id}`} className="w-full text-center bg-primary/10 hover:bg-primary hover:text-white text-primary font-bold py-3 rounded-lg transition-all">
                        Book Now
                      </Link>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Clinics Results */}
            {filteredClinics.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined">local_hospital</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Clinics ({filteredClinics.length})</h3>
                </div>
                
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
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
