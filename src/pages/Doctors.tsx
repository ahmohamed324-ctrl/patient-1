import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'cardiology', name: 'Cardiology Specialists', icon: 'favorite' },
  { id: 'pediatrics', name: 'Pediatric Specialists', icon: 'child_care' },
  { id: 'neurology', name: 'Neurology Specialists', icon: 'psychology' },
  { id: 'orthopedic', name: 'Orthopedic Specialists', icon: 'accessibility_new' },
  { id: 'dermatology', name: 'Dermatology Specialists', icon: 'dermatology' }
];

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

export default function Doctors() {
  const [expandedCategories, setExpandedCategories] = React.useState<string[]>([]);
  const [searchQuery, setSearchQuery] = React.useState('');

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId) 
        : [...prev, categoryId]
    );
  };

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeCategories = categories.filter(cat => 
    filteredDoctors.some(doc => doc.category === cat.id)
  );

  return (
    <div className="bg-background-light min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0553c7] to-[#044099] px-6 py-16 lg:py-24 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl w-full">
          <h1 className="text-white text-4xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
            Find the Right Specialist for Your Needs
          </h1>
          <p className="text-white/80 text-lg lg:text-xl font-normal mb-10 max-w-2xl mx-auto">
            Access world-class healthcare with verified medical professionals across all major specialties.
          </p>
          {/* Search Bar Container */}
          <div className="bg-white p-2 rounded-xl shadow-2xl flex flex-col lg:flex-row gap-2 w-full max-w-3xl mx-auto">
            <div className="flex-1 flex items-center px-4">
              <span className="material-symbols-outlined text-primary mr-3">search</span>
              <input 
                className="w-full border-none focus:ring-0 bg-transparent text-slate-700 py-3" 
                placeholder="Search by doctor name, specialty, or hospital..." 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="bg-primary text-white font-bold px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap">
              Search Specialists
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full px-6 py-12 space-y-16">
        {activeCategories.length > 0 ? (
          activeCategories.map((cat) => (
            <section key={cat.id}>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined">{cat.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{cat.name}</h3>
                </div>
                <button 
                  onClick={() => toggleCategory(cat.id)}
                  className="text-primary font-semibold flex items-center gap-1 hover:underline"
                >
                  {expandedCategories.includes(cat.id) ? 'Show Less' : 'View All'} 
                  <span className={`material-symbols-outlined text-sm transition-transform ${expandedCategories.includes(cat.id) ? 'rotate-180' : ''}`}>
                    arrow_forward
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors
                  .filter(d => d.category === cat.id)
                  .slice(0, expandedCategories.includes(cat.id) ? undefined : 3)
                  .map((doc) => (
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
          ))
        ) : (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
            <h3 className="text-xl font-bold text-slate-900">No doctors found</h3>
            <p className="text-slate-500">Try adjusting your search terms</p>
          </div>
        )}
      </main>
    </div>
  );
}
