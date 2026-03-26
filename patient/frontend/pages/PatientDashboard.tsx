import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiJson } from '../lib/api';
import { useToast } from '../../../src/contexts/ToastContext';

type Clinic = {
  id: number;
  name: string;
  description: string | null;
  city: string;
  address: string;
};

type Doctor = {
  id: number;
  full_name: string;
  specialty: string;
  consultation_fee: number;
  rating: number;
  total_reviews: number;
  clinic_name: string | null;
  city: string | null;
  clinic_id: number | null;
};

type Appt = {
  id: number;
  /** Doctor user id for /booking/{id}; if missing, reschedule is disabled */
  doctor_id: number | null;
  reference: string;
  appointment_time: string;
  appointment_time_iso?: string;
  appointment_type: string | null;
  status: string;
  consultation_fee?: number;
  service_fee?: number;
  doctor_name: string;
  specialty: string | null;
  clinic_name: string | null;
  city: string | null;
};

const CLINIC_IMG = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=320&h=200&fit=crop&q=80';

function badgeForStatus(status: string, index: number): { label: string; className: string } {
  const s = status.toLowerCase();
  if (s === 'scheduled') {
    return index % 2 === 0
      ? { label: 'CONFIRMED', className: 'bg-emerald-100 text-emerald-800' }
      : { label: 'PENDING', className: 'bg-amber-100 text-amber-800' };
  }
  if (s === 'cancelled') return { label: 'CANCELLED', className: 'bg-slate-200 text-slate-700' };
  if (s === 'completed') return { label: 'COMPLETED', className: 'bg-slate-100 text-slate-700' };
  if (s === 'no_show') return { label: 'NO SHOW', className: 'bg-red-100 text-red-800' };
  return { label: status.toUpperCase(), className: 'bg-slate-100 text-slate-700' };
}

function formatApptDate(isoOrSql: string) {
  const d = new Date(isoOrSql.replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return { day: '', time: '' };
  return {
    day: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase(),
    time: d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }),
  };
}

export default function PatientDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [loadError, setLoadError] = useState<string | null>(null);
  const [dash, setDash] = useState<{
    user: { full_name: string; email: string };
    featured_clinics: Clinic[];
    featured_doctors: Doctor[];
  } | null>(null);
  const [appts, setAppts] = useState<{ upcoming: Appt[]; past: Appt[] } | null>(null);
  const [apptTab, setApptTab] = useState<'upcoming' | 'past'>('upcoming');
  const [detail, setDetail] = useState<Appt | null>(null);
  const [cancelBusy, setCancelBusy] = useState<number | null>(null);

  useEffect(() => {
    if (authLoading || user?.role !== 'patient') return;
    let cancelled = false;
    (async () => {
      try {
        const [d, a] = await Promise.all([
          apiJson<{
            user: { full_name: string; email: string };
            featured_clinics: Clinic[];
            featured_doctors: Doctor[];
          }>('/patient/dashboard.php'),
          apiJson<{ upcoming: Appt[]; past: Appt[] }>('/patient/appointments.php'),
        ]);
        if (!cancelled) {
          setDash(d);
          setAppts(a);
          setLoadError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setLoadError(e instanceof Error ? e.message : 'Failed to load dashboard');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authLoading, user?.role]);

  const cancelAppointment = async (id: number) => {
    if (!confirm('Cancel this appointment?')) return;
    if (!appts) return;
    setCancelBusy(id);
    const snapshot: { upcoming: Appt[]; past: Appt[] } = {
      upcoming: [...appts.upcoming],
      past: [...appts.past],
    };
    const appt = snapshot.upcoming.find((x) => x.id === id);
    if (!appt) {
      setCancelBusy(null);
      return;
    }
    setAppts({
      upcoming: snapshot.upcoming.filter((x) => x.id !== id),
      past: [{ ...appt, status: 'cancelled' }, ...snapshot.past],
    });
    try {
      await apiJson<{ success: boolean }>('/patient/cancel_appointment.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appointment_id: id }),
      });
      const a = await apiJson<{ upcoming: Appt[]; past: Appt[] }>('/patient/appointments.php');
      setAppts(a);
      setDetail(null);
      toast('Appointment cancelled.', 'success');
    } catch (e) {
      setAppts(snapshot);
      toast(e instanceof Error ? e.message : 'Could not cancel appointment', 'error');
    } finally {
      setCancelBusy(null);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-slate-500">
        <span className="material-symbols-outlined animate-spin text-3xl text-primary">progress_activity</span>
      </div>
    );
  }

  if (!user || user.role !== 'patient') {
    return <Navigate to="/login" replace />;
  }

  if (loadError) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-red-600 font-medium mb-4">{loadError}</p>
        <p className="text-slate-500 text-sm mb-6">
          تأكد أن خادم PHP يعمل من جذر المشروع وأن Vite يوجّه `/patient/backend` إلى الخادم.
        </p>
        <Link to="/" className="text-primary font-bold">
          Back home
        </Link>
      </div>
    );
  }

  if (!dash || !appts) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-slate-500">
        <span className="material-symbols-outlined animate-spin text-3xl text-primary">progress_activity</span>
      </div>
    );
  }

  const list = apptTab === 'upcoming' ? appts.upcoming : appts.past;

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-10 py-8 pb-20">
      <section className="mb-10">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0553c7] to-[#044099] p-8 md:p-12 text-white shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">Welcome back, {dash.user.full_name}</h1>
            <p className="text-lg opacity-90 mb-8 font-medium">
              Find the best medical care and manage your health records in one seamless place.
            </p>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 bg-white text-primary font-bold px-6 py-3 rounded-xl hover:bg-primary/10 transition-colors"
            >
              <span className="material-symbols-outlined">calendar_month</span>
              Book an Appointment
            </Link>
          </div>
          <div className="absolute top-0 right-0 h-full w-1/3 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[200px] absolute -right-10 -top-10">medical_services</span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            title: 'Top Doctors',
            desc: 'Consult with the highest-rated specialists in your region.',
            link: '/doctors',
            label: 'Browse Experts',
          },
          { title: 'Instant Booking', desc: 'Skip the queue and book your consultation in under 2 minutes.', link: '/doctors', label: 'Schedule Now' },
          {
            title: 'Secure Records',
            desc: 'Access your medical history and appointments from your profile.',
            link: '/profile',
            label: 'View Profile',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white border border-primary/5 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col"
          >
            <h3 className="text-xl font-bold mb-2">{card.title}</h3>
            <p className="text-slate-500 text-sm mb-4 flex-1">{card.desc}</p>
            <Link className="text-primary font-bold text-sm" to={card.link}>
              {card.label} →
            </Link>
          </div>
        ))}
      </section>

      <section className="mb-12">
        <div className="flex gap-8 border-b border-slate-200 mb-6">
          <button
            type="button"
            onClick={() => setApptTab('upcoming')}
            className={`pb-3 text-sm font-bold border-b-2 -mb-px transition-colors ${
              apptTab === 'upcoming' ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Upcoming
            <span className="ml-2 rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs">{appts.upcoming.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setApptTab('past')}
            className={`pb-3 text-sm font-bold border-b-2 -mb-px transition-colors ${
              apptTab === 'past' ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Past
            <span className="ml-2 rounded-full bg-slate-100 text-slate-600 px-2 py-0.5 text-xs">{appts.past.length}</span>
          </button>
        </div>

        <h2 className="text-2xl font-black mb-6">{apptTab === 'upcoming' ? 'Next Consultations' : 'Past Consultations'}</h2>

        {list.length === 0 ? (
          <p className="text-slate-500 py-8">
            {apptTab === 'upcoming' ? 'No upcoming appointments. Book one from Doctors.' : 'No past appointments yet.'}
          </p>
        ) : (
          <div className="space-y-6">
            {list.map((a, idx) => {
              const badge = badgeForStatus(a.status, idx);
              const { day, time } = formatApptDate(a.appointment_time_iso || a.appointment_time);
              const typeLabel = a.appointment_type?.trim() || 'Consultation';
              const doctorId = a.doctor_id != null && a.doctor_id > 0 ? a.doctor_id : null;
              return (
                <div
                  key={a.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row"
                >
                  <div
                    className="md:w-44 h-36 md:h-auto shrink-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${CLINIC_IMG})` }}
                  />
                  <div className="flex-1 p-5 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${badge.className}`}>{badge.label}</span>
                      <span className="text-xs text-slate-500 font-medium">REF: #{a.reference}</span>
                      {doctorId === null && (
                        <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          Doctor link unavailable — use Doctors to book
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg">{a.doctor_name}</p>
                      <p className="text-sm text-slate-600">
                        {a.specialty || 'Specialist'} • {a.clinic_name || 'Clinic'}
                        {a.city ? ` • ${a.city}` : ''}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">medical_services</span>
                        {typeLabel}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-end justify-between gap-4 mt-auto pt-2">
                      <div className="rounded-lg bg-slate-50 border border-slate-100 px-4 py-2 text-center min-w-[120px]">
                        <p className="text-[10px] font-bold text-slate-500 tracking-wide">{day}</p>
                        <p className="text-xl font-black text-slate-900">{time}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 justify-end">
                        {apptTab === 'upcoming' && (
                          <button
                            type="button"
                            onClick={() => void cancelAppointment(a.id)}
                            disabled={cancelBusy === a.id}
                            className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-bold hover:bg-slate-50 disabled:opacity-50"
                          >
                            {cancelBusy === a.id ? '…' : 'Cancel'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (doctorId != null) navigate(`/booking/${doctorId}`);
                            else toast('Missing doctor id for this appointment. Open Doctors to book a new slot.', 'error');
                          }}
                          disabled={doctorId === null}
                          className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => setDetail(a)}
                          className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 text-sm font-bold hover:bg-slate-200"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" role="dialog" aria-modal>
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-black mb-2">Appointment details</h3>
            <p className="text-sm text-slate-600 mb-4">REF: #{detail.reference}</p>
            <ul className="text-sm space-y-2 text-slate-800">
              <li>
                <span className="text-slate-500">Doctor:</span> {detail.doctor_name}
              </li>
              <li>
                <span className="text-slate-500">When:</span>{' '}
                {new Date((detail.appointment_time_iso || detail.appointment_time).replace(' ', 'T')).toLocaleString()}
              </li>
              <li>
                <span className="text-slate-500">Status:</span> {detail.status}
              </li>
              <li>
                <span className="text-slate-500">Type:</span> {detail.appointment_type || '—'}
              </li>
            </ul>
            <div className="mt-6 flex gap-2 justify-end">
              <button type="button" className="px-4 py-2 rounded-lg border border-slate-200 font-bold text-sm" onClick={() => setDetail(null)}>
                Close
              </button>
              {appts.upcoming.some((x) => x.id === detail.id) && (
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-red-600 text-white font-bold text-sm hover:bg-red-700"
                  onClick={() => void cancelAppointment(detail.id)}
                  disabled={cancelBusy === detail.id}
                >
                  Cancel appointment
                </button>
              )}
            </div>
          </div>
        </div>
      )}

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
          {dash.featured_clinics.length === 0 && <p className="text-slate-500 col-span-full">No clinics available yet.</p>}
          {dash.featured_clinics.map((clinic) => (
            <div key={clinic.id} className="bg-white border border-primary/5 rounded-xl p-6 shadow-sm flex flex-col">
              <h4 className="font-bold text-xl mb-2 text-slate-900">{clinic.name}</h4>
              <p className="text-slate-500 text-sm mb-4 flex-1">{clinic.description || ''}</p>
              <p className="text-primary font-medium text-sm mb-4 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">location_on</span>
                {clinic.city}
              </p>
              <Link
                to={`/clinics/${clinic.id}`}
                className="block w-full text-center bg-primary/5 hover:bg-primary text-primary hover:text-white py-2.5 rounded-lg font-bold text-sm transition-all"
              >
                View Clinic
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black">Featured Specialists</h2>
            <p className="text-slate-500 text-sm">Highly recommended specialists</p>
          </div>
          <Link to="/doctors" className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold text-sm hover:bg-primary/20 transition-colors">
            See All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dash.featured_doctors.length === 0 && (
            <p className="text-slate-500 col-span-full">No doctors available yet. Contact admin to add doctors.</p>
          )}
          {dash.featured_doctors.map((doc) => (
            <div key={doc.id} className="bg-white border border-primary/5 rounded-xl overflow-hidden shadow-sm flex flex-col">
              <div className="p-4 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-amber-500 font-bold text-sm">★ {doc.rating.toFixed(1)}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-900">{doc.full_name}</h3>
                <p className="text-primary text-xs font-bold uppercase tracking-wide">{doc.specialty}</p>
                <p className="text-slate-500 text-sm mt-2">
                  {doc.clinic_name ?? 'N/A'} · {doc.city ?? ''}
                </p>
                <p className="text-slate-900 font-black mt-2">${Math.round(doc.consultation_fee)}</p>
              </div>
              <Link
                to={`/booking/${doc.id}`}
                className="block text-center bg-primary text-white py-3 font-bold text-sm hover:bg-primary/90 transition-colors"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
