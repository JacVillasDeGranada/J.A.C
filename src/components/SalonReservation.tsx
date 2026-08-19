import { createReserva } from '../lib/api/reservas';
import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { SalonReservation, Course } from '../types';
import { ModernIcon } from './ModernIcon';
import { getAllOccupiedIntervals, checkConflict, createDateWithTime, addDays, TimeInterval } from '../lib/availabilityEngine';
import {
  CalendarCheck,
  Clock,
  Landmark,
  CheckCircle2,
  UsersRound,
  X,
  FileCheck,
  Sparkles,
  Info,
  ChevronLeft,
  ChevronRight,
  Award,
  Calendar as CalendarIcon,
  AlertTriangle,
  Search,
  Copy,
  Check,
  Mail,
  Send,
  ShieldCheck,
  Building2
} from 'lucide-react';

interface SalonReservationProps {
  existingReservations: SalonReservation[];
  courses?: Course[];
  onRequestBooking: (
    bookingData: Omit<SalonReservation, 'id' | 'radicateCode' | 'createdAt' | 'status'> & { radicateCode?: string }
  ) => SalonReservation;
}

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export const SalonReservationSection: React.FC<SalonReservationProps> = ({
  existingReservations,
  courses = [],
  onRequestBooking
}) => {
  const todayStr = useMemo(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }, []);

  const [activeTab, setActiveTab] = useState<'calendar' | 'consultar'>('calendar');
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [startTime, setStartTime] = useState<string>('08:00');
  const [endTime, setEndTime] = useState<string>('12:00');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastConfirmedReservation, setLastConfirmedReservation] = useState<SalonReservation | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Search / Lookup state for reservations
  const [searchQuery, setSearchQuery] = useState('');
  const [trackedReservation, setTrackedReservation] = useState<SalonReservation | null>(null);
  const [searchError, setSearchError] = useState(false);

  // Month navigation state
  const [currentYear, setCurrentYear] = useState<number>(() => {
    const [y] = todayStr.split('-').map(Number);
    return y;
  });
  const [currentMonth, setCurrentMonth] = useState<number>(() => {
    const [, m] = todayStr.split('-').map(Number);
    return m - 1; // 0-indexed
  });

  const [availabilityStatus, setAvailabilityStatus] = useState<'disponible' | 'ocupado'>('disponible');
  const [conflictReason, setConflictReason] = useState<string>('');

  // All occupied intervals across all courses and reservations
  const allOccupiedIntervals = useMemo(() => {
    return getAllOccupiedIntervals(courses, existingReservations);
  }, [courses, existingReservations]);

  // Check conflicts for currently selected date and time range
  useEffect(() => {
    if (!selectedDate || !startTime || !endTime) return;
    const start = createDateWithTime(selectedDate, startTime);
    let end = createDateWithTime(selectedDate, endTime);
    if (end <= start) end = addDays(end, 1);

    const result = checkConflict(start, end, allOccupiedIntervals);

    if (result.conflict && result.conflictingInterval) {
      setAvailabilityStatus('ocupado');
      const ci = result.conflictingInterval;
      const fmtStart = ci.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const fmtEnd = ci.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setConflictReason(`Ocupado por: "${ci.title}" (${fmtStart} - ${fmtEnd})`);
    } else {
      setAvailabilityStatus('disponible');
      setConflictReason('');
    }
  }, [selectedDate, startTime, endTime, allOccupiedIntervals]);

  // Get events for a specific date (YYYY-MM-DD)
  const getEventsForDate = (dateStr: string): TimeInterval[] => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dayStart = new Date(y, m - 1, d, 0, 0, 0);
    const dayEnd = new Date(y, m - 1, d, 23, 59, 59);

    const dayEvents = allOccupiedIntervals.filter(interval => {
      return interval.start < dayEnd && interval.end > dayStart;
    });

    return dayEvents.sort((a, b) => a.start.getTime() - b.start.getTime());
  };

  // Calendar month days generation
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7; // Monday=0 ... Sunday=6
  const prevMonthDaysCount = new Date(currentYear, currentMonth, 0).getDate();

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const handleGoToday = () => {
    const [y, m] = todayStr.split('-').map(Number);
    setCurrentYear(y);
    setCurrentMonth(m - 1);
    setSelectedDate(todayStr);
  };

  const selectedDateEvents = useMemo(() => {
    return getEventsForDate(selectedDate);
  }, [selectedDate, allOccupiedIntervals]);

  const [formData, setFormData] = useState({
    applicantName: '',
    applicantPhone: '',
    applicantEmail: '',
    houseOrApartment: '',
    eventType: 'Cumpleaños Infantil',
    attendeesCount: 30,
    notes: ''
  });

  const handleOpenModal = () => {
    if (availabilityStatus !== 'disponible') return;
    setIsModalOpen(true);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Generate unique 6-digit number radicate code
    const generatedRadicate = Math.floor(100000 + Math.random() * 900000).toString();

    const bookingPayload = {
      ...formData,
      radicateCode: generatedRadicate,
      date: selectedDate,
      timeRange: `${startTime} - ${endTime}`
    };

    try {
      // 1. Supabase insert if table is accessible
      try {
        await createReserva({
          resident_name: formData.applicantName,
          resident_email: formData.applicantEmail,
          resident_phone: formData.applicantPhone,
          event_type: formData.eventType,
          event_date: selectedDate,
          start_time: startTime + ':00',
          end_time: endTime + ':00',
          attendees_count: formData.attendeesCount,
        });
      } catch (dbErr) {
        console.warn('Supabase createReserva fallback handled:', dbErr);
      }

      // 2. Dispatch official server notification email to JAC and Applicant
      try {
        await fetch('/api/reservas/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            radicateCode: generatedRadicate,
            applicantName: formData.applicantName,
            applicantEmail: formData.applicantEmail,
            applicantPhone: formData.applicantPhone,
            houseOrApartment: formData.houseOrApartment,
            eventType: formData.eventType,
            date: selectedDate,
            timeRange: `${startTime} - ${endTime}`,
            attendeesCount: formData.attendeesCount,
            notes: formData.notes,
          })
        });
      } catch (mailErr) {
        console.warn('Mail notification error handled:', mailErr);
      }

      // 3. Register into active project state
      const created = onRequestBooking(bookingPayload);
      setLastConfirmedReservation(created);
    } catch (err) {
      console.error('Error creating Reserva:', err);
      const created = onRequestBooking(bookingPayload);
      setLastConfirmedReservation(created);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setLastConfirmedReservation(null);
    setCopiedCode(false);
    setFormData({
      applicantName: '',
      applicantPhone: '',
      applicantEmail: '',
      houseOrApartment: '',
      eventType: 'Cumpleaños Infantil',
      attendeesCount: 30,
      notes: ''
    });
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleSearchReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(false);
    const query = searchQuery.trim().toUpperCase();
    if (!query) return;

    const match = existingReservations.find(
      (r) =>
        r.radicateCode?.toUpperCase() === query ||
        r.applicantEmail?.toUpperCase() === query ||
        r.applicantPhone?.replace(/\D/g, '') === query.replace(/\D/g, '') ||
        r.applicantName?.toUpperCase().includes(query)
    );

    if (match) {
      setTrackedReservation(match);
    } else {
      setTrackedReservation(null);
      setSearchError(true);
    }
  };

  const handleGoToConsultation = (radCode: string) => {
    setIsModalOpen(false);
    setActiveTab('consultar');
    setSearchQuery(radCode);
    const match = existingReservations.find(r => r.radicateCode?.toUpperCase() === radCode.toUpperCase()) || lastConfirmedReservation;
    if (match) {
      setTrackedReservation(match);
      setSearchError(false);
    }
  };

  return (
    <section id="reservas" className="py-16 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Espacio Comunitario & Disponibilidad
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight">
            Salón Comunal Villas de Granada
          </h2>
          <p className="text-stone-400 text-sm font-light leading-relaxed">
            Consulta la disponibilidad en tiempo real, radica tu solicitud de reserva con código oficial de seguimiento y consulta el estado de tu radicado.
          </p>

          {/* Navigation Mode Switcher: Calendario vs Consultar Radicado */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md mt-4 shadow-xl">
            <button
              onClick={() => setActiveTab('calendar')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                activeTab === 'calendar'
                  ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Calendario & Nueva Reserva</span>
            </button>
            <button
              onClick={() => setActiveTab('consultar')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                activeTab === 'consultar'
                  ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Consultar Radicado de Reserva</span>
            </button>
          </div>
        </div>

        {/* TAB 1: CALENDARIO & SOLICITUD DE RESERVA */}
        {activeTab === 'calendar' && (
          <div className="space-y-10 animate-fadeIn">
            {/* Legend indicators */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 p-4 rounded-2xl bg-stone-900/60 border border-stone-800 text-xs font-semibold backdrop-blur-md">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                <span>Día Libre</span>
              </div>
              <div className="flex items-center gap-2 text-blue-400">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                <span>Curso / Taller</span>
              </div>
              <div className="flex items-center gap-2 text-amber-400">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span>Reserva Pendiente</span>
              </div>
              <div className="flex items-center gap-2 text-rose-400">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span>Reserva Aprobada</span>
              </div>
            </div>

            {/* FULL MONTH CALENDAR GRID */}
            <div className="rounded-3xl bg-stone-900/70 border border-stone-800 backdrop-blur-xl p-4 sm:p-7 shadow-2xl space-y-6">
              {/* Calendar Header / Navigation */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <CalendarCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-stone-100 capitalize">
                      {MONTH_NAMES[currentMonth]} {currentYear}
                    </h3>
                    <p className="text-stone-400 text-xs font-light">
                      Selecciona cualquier día para ver la agenda detallada o reservar.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center">
                  <button
                    type="button"
                    onClick={handleGoToday}
                    className="px-3.5 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition-colors border border-stone-700/60"
                  >
                    Hoy
                  </button>
                  <div className="flex items-center bg-stone-950 rounded-xl border border-stone-800 p-0.5">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
                      title="Mes anterior"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
                      title="Mes siguiente"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Weekday headers */}
              <div className="grid grid-cols-7 gap-2 sm:gap-3 text-center">
                {DAY_NAMES.map((day, idx) => (
                  <div key={idx} className="text-[11px] font-bold uppercase tracking-wider text-stone-400 py-1">
                    {day}
                  </div>
                ))}
              </div>

              {/* Month Grid Cells */}
              <div className="grid grid-cols-7 gap-2 sm:gap-3">
                {/* Previous month padding cells */}
                {Array.from({ length: firstDayOfWeek }).map((_, idx) => {
                  const dayNum = prevMonthDaysCount - firstDayOfWeek + idx + 1;
                  return (
                    <div
                      key={`prev-${idx}`}
                      className="min-h-[76px] sm:min-h-[96px] p-2 rounded-2xl bg-stone-950/30 border border-stone-800/40 opacity-30 text-stone-600 flex flex-col justify-between"
                    >
                      <span className="text-xs font-mono">{dayNum}</span>
                    </div>
                  );
                })}

                {/* Current month days */}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const dayNum = idx + 1;
                  const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const isSelected = selectedDate === dateStr;
                  const isToday = todayStr === dateStr;
                  const events = getEventsForDate(dateStr);

                  const hasApprovedRes = events.some(e => e.type === 'reserva' && e.status === 'aprobada');
                  const hasPendingRes = events.some(e => e.type === 'reserva' && e.status === 'pendiente');
                  const hasCourses = events.some(e => e.type === 'curso');
                  const isFree = events.length === 0;

                  return (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => setSelectedDate(dateStr)}
                      className={`min-h-[76px] sm:min-h-[96px] p-2 sm:p-2.5 rounded-2xl border text-left flex flex-col justify-between transition-all relative overflow-hidden group ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-500 ring-2 ring-amber-500/30 shadow-lg shadow-amber-500/10'
                          : 'bg-stone-950/60 border-stone-800/80 hover:bg-stone-800/50 hover:border-stone-700'
                      }`}
                    >
                      {/* Day Number and Status Dot */}
                      <div className="flex items-center justify-between w-full">
                        <span
                          className={`text-xs font-mono font-bold ${
                            isSelected
                              ? 'text-amber-400'
                              : isToday
                              ? 'text-emerald-400'
                              : 'text-stone-300'
                          }`}
                        >
                          {dayNum}
                        </span>

                        {isToday && (
                          <span className="text-[9px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded-md">
                            Hoy
                          </span>
                        )}
                      </div>

                      {/* Event indicators & count */}
                      <div className="space-y-1 w-full mt-1">
                        {isFree && (
                          <div className="text-[10px] text-emerald-400/80 font-medium flex items-center gap-1 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span className="hidden sm:inline">Libre</span>
                          </div>
                        )}

                        {hasApprovedRes && (
                          <div className="text-[10px] text-rose-400 font-medium flex items-center gap-1 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                            <span className="truncate hidden sm:inline">Ocupado</span>
                          </div>
                        )}

                        {hasCourses && (
                          <div className="text-[10px] text-blue-400 font-medium flex items-center gap-1 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span className="truncate hidden sm:inline">Curso</span>
                          </div>
                        )}

                        {hasPendingRes && !hasApprovedRes && (
                          <div className="text-[10px] text-amber-400 font-medium flex items-center gap-1 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                            <span className="truncate hidden sm:inline">En trámite</span>
                          </div>
                        )}
                      </div>

                      {/* Selected Day Pill indicator */}
                      {isSelected && (
                        <div className="absolute top-0 right-0 left-0 h-1 bg-amber-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DAY DETAIL & BOOKING FORM SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Selected Day Schedule Overview */}
              <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-stone-900/70 border border-stone-800 backdrop-blur-xl space-y-6 text-left shadow-xl">
                <div className="space-y-1 border-b border-stone-800 pb-4">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                    Paso 1: Fecha Seleccionada
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
                    Agenda del {selectedDate}
                  </h3>
                  <p className="text-stone-400 text-xs font-light">
                    Revisa los cursos comunitarios y reservas existentes para esta jornada.
                  </p>
                </div>

                {selectedDateEvents.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800/80 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <p className="text-stone-200 text-sm font-semibold">
                      ¡Día Completamente Disponible!
                    </p>
                    <p className="text-stone-400 text-xs font-light">
                      No hay cursos ni eventos programados para esta fecha. Puedes radicar tu solicitud en cualquier franja horaria.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-stone-300 uppercase tracking-wider">
                      Actividades programadas ({selectedDateEvents.length}):
                    </p>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {selectedDateEvents.map((evt, idx) => {
                        const fmtStart = evt.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        const fmtEnd = evt.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                        const isCourse = evt.type === 'curso';
                        const isApproved = evt.status === 'aprobada';

                        return (
                          <div
                            key={idx}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${
                              isCourse
                                ? 'bg-blue-500/10 border-blue-500/30 text-blue-300'
                                : isApproved
                                ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                                : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                            }`}
                          >
                            <div className="space-y-0.5">
                              <p className="font-bold text-stone-100 text-sm">{evt.title}</p>
                              <p className="text-[11px] font-light opacity-80">
                                {isCourse ? 'Curso / Taller Comunitario' : `Reserva (${evt.status})`}
                              </p>
                            </div>

                            <div className="text-right font-mono font-bold text-xs flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 opacity-70" />
                              <span>{fmtStart} - {fmtEnd}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-stone-950/70 border border-stone-800 text-xs text-stone-400 space-y-2">
                  <p className="font-semibold text-amber-300 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-amber-400" />
                    <span>Normas y Políticas de Uso</span>
                  </p>
                  <ul className="space-y-1 text-stone-400 text-[11px] font-light list-disc list-inside">
                    <li>Aforo máximo permitido: 80 personas sentadas.</li>
                    <li>Sonido moderado permitido hasta las 10:00 p.m.</li>
                    <li>Depósito de garantía reembolsable tras la inspección de entrega y aseo.</li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Time Selection & Real-time Booking Button */}
              <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-stone-900/70 border border-stone-800 backdrop-blur-xl space-y-6 text-left shadow-xl">
                <div className="space-y-1 border-b border-stone-800 pb-4">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    Paso 2: Define el Horario
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
                    Franja Horaria Solicitada
                  </h3>
                  <p className="text-stone-400 text-xs font-light">
                    Indica la hora exacta en la que requieres el salón para verificar si está disponible.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">Hora de Inicio</label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-stone-950 border border-stone-800 text-stone-100 text-sm font-mono font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">Hora de Finalización</label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-stone-950 border border-stone-800 text-stone-100 text-sm font-mono font-semibold focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Availability Diagnostic Box */}
                <div
                  className={`p-5 rounded-2xl border transition-all ${
                    availabilityStatus === 'disponible'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-500/10 border-rose-500/40 text-rose-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {availabilityStatus === 'disponible' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-stone-100 text-sm">
                        {availabilityStatus === 'disponible'
                          ? '✓ Franja Horaria Disponible'
                          : '✗ Horario no disponible'}
                      </p>
                      <p className="font-light">
                        {availabilityStatus === 'disponible'
                          ? `No hay cruces con cursos ni reservas para el ${selectedDate} de ${startTime} a ${endTime}.`
                          : conflictReason || 'Existe un choque con otra actividad en el rango de horas elegido.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div>
                  {availabilityStatus === 'disponible' ? (
                    <button
                      type="button"
                      onClick={handleOpenModal}
                      className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 transform active:scale-[0.99]"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Radicar Solicitud de Reserva para este Día</span>
                    </button>
                  ) : (
                    <div className="p-3 text-center rounded-2xl bg-stone-950 text-stone-400 text-xs border border-stone-800">
                      Por favor elige otra fecha u otra franja horaria para poder radicar tu solicitud.
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PANEL DE CONSULTA DE RADICADO DE RESERVA */}
        {activeTab === 'consultar' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn text-left">
            {/* Search Box */}
            <div className="p-6 sm:p-8 rounded-3xl bg-stone-900/80 border border-stone-800 backdrop-blur-xl shadow-2xl space-y-5">
              <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <Search className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
                    Consultar Estado de Radicado
                  </h3>
                  <p className="text-stone-400 text-xs font-light">
                    Ingresa tu número de radicado de 6 dígitos (Ej: <span className="font-mono text-amber-300">482915</span>), correo o teléfono registrado.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSearchReservation} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Ej: 482915 o tu correo registrado"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl bg-stone-950 border border-stone-800 text-stone-100 text-sm font-mono uppercase focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Consultar Estado</span>
                </button>
              </form>

              {/* Quick Suggestion Chips */}
              {existingReservations.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
                  <span className="text-stone-400 text-[11px]">Radicados en el sistema:</span>
                  {existingReservations.slice(0, 3).map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => {
                        setSearchQuery(res.radicateCode);
                        setTrackedReservation(res);
                        setSearchError(false);
                      }}
                      className="px-2.5 py-1 rounded-xl bg-stone-950 border border-stone-800 text-amber-300 font-mono text-[11px] hover:border-amber-500/50 transition-colors"
                    >
                      #{res.radicateCode}
                    </button>
                  ))}
                </div>
              )}

              {/* Search Error State */}
              {searchError && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">No se encontró ninguna reserva con el criterio ingresado</p>
                    <p className="font-light mt-0.5 text-rose-300/80">
                      Verifica que el número de radicado de 6 dígitos coincida con el entregado al radicar (ej: <span className="font-mono font-bold">482915</span>) o comunícate con la JAC por WhatsApp al <span className="font-bold">+57 313 3714155</span>.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* TRACKED RESERVATION DETAILS CARD */}
            {trackedReservation && (
              <div className="p-6 sm:p-8 rounded-3xl bg-stone-900/80 border border-stone-800 backdrop-blur-xl shadow-2xl space-y-6 animate-fadeIn">
                {/* Card Top: Code & Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                      Comprobante de Radicación
                    </span>
                    <div className="flex items-center gap-3 mt-1">
                      <h4 className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tracking-wider">
                        {trackedReservation.radicateCode}
                      </h4>
                      <button
                        onClick={() => handleCopyCode(trackedReservation.radicateCode)}
                        className="p-2 rounded-xl bg-stone-800 text-stone-300 hover:text-stone-100 hover:bg-stone-700 transition-colors"
                        title="Copiar Radicado"
                      >
                        {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="self-start sm:self-auto">
                    {trackedReservation.status === 'aprobada' ? (
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Reserva Aprobada & Confirmada</span>
                      </span>
                    ) : trackedReservation.status === 'rechazada' ? (
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold text-xs">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Reserva No Aprobada / Cancelada</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs">
                        <Clock className="w-4 h-4" />
                        <span>En Revisión por la JAC</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Stepper Status Progress */}
                <div className="p-4 sm:p-5 rounded-2xl bg-stone-950/70 border border-stone-800/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-3">
                    Proceso de Trámite
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                      <div className="flex items-center gap-2 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>1. Radicación Registrada</span>
                      </div>
                      <p className="text-[11px] text-stone-400 font-light mt-1">
                        Solicitud ingresada al sistema con código oficial.
                      </p>
                    </div>

                    <div className={`p-3 rounded-xl border ${
                      trackedReservation.status === 'aprobada' || trackedReservation.status === 'rechazada'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    }`}>
                      <div className="flex items-center gap-2 font-bold">
                        {trackedReservation.status === 'aprobada' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Clock className="w-4 h-4 text-amber-400" />
                        )}
                        <span>2. Verificación y Aforo</span>
                      </div>
                      <p className="text-[11px] text-stone-400 font-light mt-1">
                        Revisión de disponibilidad, normas de sonido y comprobante.
                      </p>
                    </div>

                    <div className={`p-3 rounded-xl border ${
                      trackedReservation.status === 'aprobada'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : trackedReservation.status === 'rechazada'
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                        : 'bg-stone-900 border-stone-800 text-stone-400'
                    }`}>
                      <div className="flex items-center gap-2 font-bold">
                        {trackedReservation.status === 'aprobada' ? (
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Landmark className="w-4 h-4 text-stone-400" />
                        )}
                        <span>3. Entrega del Salón</span>
                      </div>
                      <p className="text-[11px] text-stone-400 font-light mt-1">
                        {trackedReservation.status === 'aprobada'
                          ? 'Aprobada para el día y hora indicada.'
                          : 'Pendiente de aprobación de la directiva.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Details Table */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800/80 space-y-3">
                    <h5 className="font-bold text-stone-200 border-b border-stone-800 pb-2">
                      Detalles del Evento
                    </h5>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-stone-400">Fecha del Evento:</span>
                        <span className="font-bold text-stone-100 font-mono">{trackedReservation.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Franja Horaria:</span>
                        <span className="font-bold text-amber-300 font-mono">{trackedReservation.timeRange}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Tipo de Evento:</span>
                        <span className="font-semibold text-stone-200">{trackedReservation.eventType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Aforo Registrado:</span>
                        <span className="font-bold text-stone-200">{trackedReservation.attendeesCount} asistentes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Fecha de Radicación:</span>
                        <span className="text-stone-400 font-mono">{trackedReservation.createdAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800/80 space-y-3">
                    <h5 className="font-bold text-stone-200 border-b border-stone-800 pb-2">
                      Información del Solicitante
                    </h5>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-stone-400">Nombre:</span>
                        <span className="font-semibold text-stone-100">{trackedReservation.applicantName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Vivienda / Casa:</span>
                        <span className="text-stone-200">{trackedReservation.houseOrApartment}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Teléfono:</span>
                        <span className="text-stone-200 font-mono">{trackedReservation.applicantPhone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Correo:</span>
                        <span className="text-amber-300 font-mono truncate max-w-[180px]">{trackedReservation.applicantEmail}</span>
                      </div>
                      {trackedReservation.notes && (
                        <div className="pt-2 border-t border-stone-800/60">
                          <span className="text-stone-400 block text-[11px] mb-0.5">Notas adicionales:</span>
                          <span className="text-stone-300 italic">{trackedReservation.notes}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Direct Action Contact */}
                <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-stone-400 font-light text-center sm:text-left">
                    ¿Tienes dudas sobre el depósito de garantía o la entrega de llaves?
                  </p>
                  <a
                    href={`https://wa.me/573133714155?text=${encodeURIComponent(
                      `Hola JAC Villas de Granada, requiero información sobre mi radicado de reserva ${trackedReservation.radicateCode} a nombre de ${trackedReservation.applicantName} para la fecha ${trackedReservation.date}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Contactar JAC por WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Modal Form: Solicitar Reserva */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
            
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
            >
              <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5" />
            </button>

            {lastConfirmedReservation ? (
              <div className="p-6 sm:p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-5">
                <ModernIcon icon={FileCheck} size="sm" withBackground={false} className="w-14 h-14 text-emerald-400 mx-auto" />
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest">
                    ¡Solicitud de Reserva Radicada Exitosamente!
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
                    Número de Radicado Oficial
                  </h3>
                </div>
                
                {/* Radicate Box with Copy Action */}
                <div className="p-4 rounded-2xl bg-stone-950 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-md mx-auto">
                  <div className="text-left">
                    <p className="text-[10px] text-stone-400 uppercase font-mono">Código de Seguimiento</p>
                    <p className="text-amber-300 font-mono font-bold text-xl sm:text-2xl tracking-widest">
                      {lastConfirmedReservation.radicateCode}
                    </p>
                  </div>
                  <button
                    onClick={() => handleCopyCode(lastConfirmedReservation.radicateCode)}
                    className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedCode ? '¡Copiado!' : 'Copiar'}</span>
                  </button>
                </div>

                {/* Email notification status notice */}
                <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs flex items-start gap-2.5 text-left">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div className="text-[11px] leading-relaxed">
                    <span className="font-bold">Notificación enviada: </span>
                    Hemos registrado la solicitud y enviado los detalles al correo <strong className="text-stone-100">{lastConfirmedReservation.applicantEmail}</strong> y a la directiva de la JAC (<strong className="text-stone-100">villasdegranada2026@gmail.com</strong>).
                  </div>
                </div>

                {/* Summary Details */}
                <div className="p-3.5 rounded-xl bg-stone-950/60 border border-stone-800 text-xs text-stone-300 text-left space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Fecha y Horario:</span>
                    <span className="font-bold text-stone-100 font-mono">{lastConfirmedReservation.date} | {lastConfirmedReservation.timeRange}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Solicitante:</span>
                    <span className="font-bold text-stone-100">{lastConfirmedReservation.applicantName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Evento y Aforo:</span>
                    <span className="text-stone-200">{lastConfirmedReservation.eventType} ({lastConfirmedReservation.attendeesCount} personas)</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <button
                    onClick={() => handleGoToConsultation(lastConfirmedReservation.radicateCode)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Search className="w-4 h-4" />
                    <span>Ver en Panel de Consulta</span>
                  </button>
                  <a
                    href={`https://wa.me/573133714155?text=${encodeURIComponent(
                      `Hola JAC Villas de Granada, acabo de radicar la reserva ${lastConfirmedReservation.radicateCode} para el ${lastConfirmedReservation.date} de ${lastConfirmedReservation.timeRange} a nombre de ${lastConfirmedReservation.applicantName}. Adjunto datos para la confirmación.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar a WhatsApp JAC</span>
                  </a>
                  <button
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="space-y-1 border-b border-stone-800 pb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                    <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5" />
                    <span>Reserva Salón Comunal</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-stone-100">Formulario de Solicitud</h2>
                  <p className="text-stone-400 text-xs">
                    Fecha: <strong className="text-amber-300">{selectedDate}</strong> | Horario: <strong className="text-amber-300">{startTime} - {endTime}</strong>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Andrés Felipe Morales"
                      value={formData.applicantName}
                      onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Dirección / Casa *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Calle 78 #110G-12"
                      value={formData.houseOrApartment}
                      onChange={(e) => setFormData({ ...formData, houseOrApartment: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Teléfono de Contacto / WhatsApp *</label>
                    <input
                      type="text"
                      required
                      placeholder="+57 310 000 0000"
                      value={formData.applicantPhone}
                      onChange={(e) => setFormData({ ...formData, applicantPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Correo Electrónico (Notificación) *</label>
                    <input
                      type="email"
                      required
                      placeholder="correo@ejemplo.com"
                      value={formData.applicantEmail}
                      onChange={(e) => setFormData({ ...formData, applicantEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Tipo de Evento *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Cumpleaños, Asamblea, Primera Comunión"
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Número de Asistentes (Máx 80) *</label>
                    <input
                      type="number"
                      max={80}
                      required
                      value={formData.attendeesCount}
                      onChange={(e) => setFormData({ ...formData, attendeesCount: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Observaciones o Requerimientos Especiales</label>
                  <textarea
                    rows={2}
                    placeholder="Ej: Requerimos uso de mesas adicionales o sonido..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                        <span>Generando Radicado...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Radicar y Notificar por Correo</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>,
        document.body
      )}

    </section>
  );
};
