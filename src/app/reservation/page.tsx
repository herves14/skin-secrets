'use client';
import { useState, useEffect } from 'react';

const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30'];

type Step = 'calendar' | 'form' | 'success';

export default function ReservationPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<Step>('calendar');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!selectedDate) return;
    fetch(`/api/reservations?date=${selectedDate}`)
      .then(res => res.json())
      .then(data => setBookedSlots(data.bookedSlots || []))
      .catch(() => setBookedSlots([]));
  }, [selectedDate]);

  const changeMonth = (dir: number) => {
    let m = month + dir;
    let y = year;
    if (m > 11) { m = 0; y++; }
    if (m < 0) { m = 11; y--; }
    setMonth(m);
    setYear(y);
    setSelectedDate(null);
    setSelectedSlot(null);
    setBookedSlots([]);
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let startDay = new Date(year, month, 1).getDay();
  startDay = startDay === 0 ? 6 : startDay - 1;

  const formatDate = (d: string) => {
    const [y, m, day] = d.split('-');
    return `${day} ${MONTHS[parseInt(m) - 1]} ${y}`;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, date: selectedDate, slot: selectedSlot }),
      });

      if (res.status === 409) {
        setError('Ce créneau vient d\'être réservé. Veuillez en choisir un autre.');
        setStep('calendar');
        setSelectedSlot(null);
        return;
      }

      if (!res.ok) throw new Error();
      setStep('success');
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    setStep('calendar');
    setSelectedDate(null);
    setSelectedSlot(null);
    setName('');
    setPhone('');
    setBookedSlots([]);
    setError('');
  };

  // ─── ÉTAPE SUCCÈS ───────────────────────────────────────────────────────────
  if (step === 'success') return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-8 text-center shadow-sm">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-xl font-semibold mb-2 text-gray-900">Réservation confirmée !</h1>
        <p className="text-sm text-gray-500 mb-6">
          Nous vous contacterons au numéro indiqué pour confirmer votre rendez-vous.
        </p>
        <div className="bg-gray-50 rounded-xl p-4 text-sm text-left text-gray-600 mb-6 space-y-2">
          <p className="flex items-center gap-2">
            <span className="text-gray-400">👤</span>
            <span className="font-medium text-gray-900">{name}</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-gray-400">📞</span>
            <span>{phone}</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-gray-400">📅</span>
            <span>{formatDate(selectedDate!)} à {selectedSlot}</span>
          </p>
        </div>
        <button
          onClick={resetAll}
          className="w-full py-3 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Prendre un autre rendez-vous
        </button>
      </div>
    </main>
  );

  // ─── ÉTAPE FORMULAIRE ────────────────────────────────────────────────────────
  if (step === 'form') return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">

        {/* Étapes */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-xs text-gray-400">Date & heure</span>
          </div>
          <div className="flex-1 h-px bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-xs text-white font-medium">2</span>
            </div>
            <span className="text-xs font-medium text-gray-900">Vos infos</span>
          </div>
          <div className="flex-1 h-px bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
              <span className="text-xs text-gray-400">3</span>
            </div>
            <span className="text-xs text-gray-400">Confirmation</span>
          </div>
        </div>

        <h1 className="text-xl font-semibold mb-1 text-gray-900">Vos coordonnées</h1>
        <p className="text-sm text-gray-500 mb-4">Renseignez vos informations pour finaliser la réservation</p>

        {/* Résumé date */}
        <div className="bg-blue-50 rounded-xl p-3 text-sm text-blue-700 mb-5 flex items-center gap-2">
          <span>📅</span>
          <span><span className="font-medium">{formatDate(selectedDate!)}</span> à <span className="font-medium">{selectedSlot}</span></span>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-xl p-3 mb-4">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm text-gray-500 mb-1.5" htmlFor="input-name">
            Nom complet
          </label>
          <input
            id="input-name"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ex : Marie Dupont"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm text-gray-500 mb-1.5" htmlFor="input-phone">
            Numéro de téléphone
          </label>
          <input
            id="input-phone"
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="Ex : +229 96 00 00 00"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!name.trim() || !phone.trim() || loading}
          className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-medium disabled:bg-gray-100 disabled:text-gray-400 hover:bg-blue-700 transition-colors"
        >
          {loading ? 'Envoi en cours...' : 'Valider ma réservation'}
        </button>

        <button
          onClick={() => setStep('calendar')}
          className="w-full mt-2 py-3 border border-gray-200 rounded-xl text-sm text-gray-500 hover:bg-gray-50 transition-colors"
        >
          ← Modifier la date
        </button>
      </div>
    </main>
  );

  // ─── ÉTAPE CALENDRIER ────────────────────────────────────────────────────────
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">

        {/* Étapes */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-xs text-white font-medium">1</span>
            </div>
            <span className="text-xs font-medium text-gray-900">Date & heure</span>
          </div>
          <div className="flex-1 h-px bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
              <span className="text-xs text-gray-400">2</span>
            </div>
            <span className="text-xs text-gray-400">Vos infos</span>
          </div>
          <div className="flex-1 h-px bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
              <span className="text-xs text-gray-400">3</span>
            </div>
            <span className="text-xs text-gray-400">Confirmation</span>
          </div>
        </div>

        <h1 className="text-xl font-semibold mb-1 text-gray-900">Prendre un rendez-vous</h1>
        <p className="text-sm text-gray-500 mb-5">Choisissez une date et un créneau disponible</p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-xl p-3 mb-4">
            {error}
          </div>
        )}

        {/* Navigation mois */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => changeMonth(-1)}
            className="w-9 h-9 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors text-lg"
            aria-label="Mois précédent"
          >
            ‹
          </button>
          <span className="font-medium text-gray-900">{MONTHS[month]} {year}</span>
          <button
            onClick={() => changeMonth(1)}
            className="w-9 h-9 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors text-lg"
            aria-label="Mois suivant"
          >
            ›
          </button>
        </div>

        {/* Jours de la semaine */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {['L','M','M','J','V','S','D'].map((d, i) => (
            <div key={i} className="text-center text-xs text-gray-400 py-1 font-medium">{d}</div>
          ))}
        </div>

        {/* Grille du calendrier */}
        <div className="grid grid-cols-7 gap-1 mb-5">
          {Array(startDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
          {Array(daysInMonth).fill(null).map((_, i) => {
            const d = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const cellDate = new Date(year, month, d);
            const isPast = cellDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const isSunday = cellDate.getDay() === 0;
            const isSelected = dateStr === selectedDate;
            const isToday = cellDate.toDateString() === today.toDateString();
            const isDisabled = isPast || isSunday;

            return (
              <button
                key={d}
                disabled={isDisabled}
                onClick={() => { setSelectedDate(dateStr); setSelectedSlot(null); }}
                className={`
                  text-center py-2 rounded-xl text-sm transition-colors font-medium
                  ${isSelected ? 'bg-blue-600 text-white' : ''}
                  ${isToday && !isSelected ? 'text-blue-600 border border-blue-200' : ''}
                  ${isDisabled ? 'text-gray-300 cursor-not-allowed' : ''}
                  ${!isSelected && !isDisabled ? 'hover:bg-gray-100 text-gray-700' : ''}
                `}
              >
                {d}
              </button>
            );
          })}
        </div>

        {/* Créneaux horaires */}
        {selectedDate && (
          <div className="mb-5">
            <p className="text-sm font-medium text-gray-900 mb-3">
              Créneaux disponibles — {formatDate(selectedDate)}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {SLOTS.map(s => {
                const isBooked = bookedSlots.includes(s);
                const isSelected = s === selectedSlot;
                return (
                  <button
                    key={s}
                    disabled={isBooked}
                    onClick={() => setSelectedSlot(s)}
                    className={`
                      py-2 text-sm rounded-xl border transition-colors
                      ${isSelected ? 'bg-blue-600 text-white border-blue-600 font-medium' : ''}
                      ${isBooked ? 'text-gray-300 line-through cursor-not-allowed bg-gray-50 border-gray-100' : ''}
                      ${!isBooked && !isSelected ? 'border-gray-200 text-gray-700 hover:bg-gray-50' : ''}
                    `}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          disabled={!selectedDate || !selectedSlot}
          onClick={() => setStep('form')}
          className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-medium disabled:bg-gray-100 disabled:text-gray-400 hover:bg-blue-700 transition-colors"
        >
          Confirmer la date et l'heure →
        </button>
      </div>
    </main>
  );
}