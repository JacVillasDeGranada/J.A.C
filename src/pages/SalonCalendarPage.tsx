import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SalonReservation, Course } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getAllOccupiedIntervals, TimeInterval } from '../lib/availabilityEngine';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
  ArrowRight,
  Info,
  Award,
  Landmark,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface SalonCalendarPageProps {
  existingReservations: SalonReservation[];
  courses?: Course[];
}

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export const SalonCalendarPage: React.FC<SalonCalendarPageProps> = ({ existingReservations, courses = [] }) => {
  const todayStr = useMemo(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }, []);

  const [selectedDate, setSelectedDate] = useState<string>(todayStr);

  const [currentYear, setCurrentYear] = useState<number>(() => {
    const [y] = todayStr.split('-').map(Number);
    return y;
  });
  const [currentMonth, setCurrentMonth] = useState<number>(() => {
    const [, m] = todayStr.split('-').map(Number);
    return m - 1;
  });

  const allOccupiedIntervals = useMemo(() => {
    return getAllOccupiedIntervals(courses, existingReservations);
  }, [courses, existingReservations]);

  const getEventsForDate = (dateStr: string): TimeInterval[] => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dayStart = new Date(y, m - 1, d, 0, 0, 0);
    const dayEnd = new Date(y, m - 1, d, 23, 59, 59);

    const filtered = allOccupiedIntervals.filter(interval => {
      return interval.start < dayEnd && interval.end > dayStart;
    });

    return filtered.sort((a, b) => a.start.getTime() - b.start.getTime());
  };

  const selectedDateEvents = useMemo(() => {
    return getEventsForDate(selectedDate);
  }, [selectedDate, allOccupiedIntervals]);

  // Calendar calculations
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7;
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

  const formatTime = (d: Date) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      <Breadcrumbs
        items={[
          { label: 'Servicios', path: '/servicios' },
          { label: 'Calendario Mensual de Disponibilidad' }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
          Ocupación en Tiempo Real
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-100 tracking-tight">
          Calendario Mensual Centralizado
        </h1>
        <p className="text-stone-400 text-sm font-light leading-relaxed">
          Consulta la disponibilidad del Salón Comunal para todo el mes. En cada recuadro encontrarás las horas y actividades programadas.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 p-4 rounded-2xl bg-stone-900/80 border border-stone-800 text-xs font-semibold">
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
          <span>Día Disponible</span>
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

      {/* MONTH GRID */}
      <div className="rounded-3xl bg-stone-900/70 border border-stone-800 backdrop-blur-xl p-4 sm:p-7 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-100 capitalize">
                {MONTH_NAMES[currentMonth]} {currentYear}
              </h2>
              <p className="text-stone-400 text-xs font-light">
                Haz clic sobre un día para ver su cronograma o solicitar una reserva.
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

        {/* Day of Week Headers */}
        <div className="grid grid-cols-7 gap-2 text-center">
          {DAY_NAMES.map((name, i) => (
            <div
              key={name}
              className={`py-2 text-xs font-bold uppercase tracking-wider rounded-lg ${
                i >= 5 ? 'text-amber-400/90 bg-amber-500/5' : 'text-stone-400 bg-stone-950/40'
              }`}
            >
              {name}
            </div>
          ))}
        </div>

        {/* Grid Cells */}
        <div className="grid grid-cols-7 gap-2">
          {/* Previous month days */}
          {Array.from({ length: firstDayOfWeek }).map((_, idx) => {
            const dayNum = prevMonthDaysCount - firstDayOfWeek + idx + 1;
            return (
              <div
                key={`prev-${idx}`}
                className="min-h-[110px] sm:min-h-[125px] p-2 rounded-2xl bg-stone-950/20 border border-stone-900/60 text-stone-600 opacity-40 select-none flex flex-col justify-between"
              >
                <span className="text-xs font-medium">{dayNum}</span>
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
            const hasEvents = events.length > 0;

            return (
              <div
                key={dateStr}
                onClick={() => setSelectedDate(dateStr)}
                className={`min-h-[110px] sm:min-h-[135px] p-2 sm:p-2.5 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex flex-col justify-between group relative overflow-hidden ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/50'
                    : isToday
                    ? 'bg-stone-950/90 border-stone-700 hover:border-amber-500/50 hover:bg-stone-900'
                    : hasEvents
                    ? 'bg-stone-950/60 border-stone-800/90 hover:border-stone-600 hover:bg-stone-900/90'
                    : 'bg-stone-950/40 border-stone-850 hover:border-emerald-500/40 hover:bg-emerald-500/5'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs sm:text-sm font-bold w-6 h-6 flex items-center justify-center rounded-lg ${
                        isSelected
                          ? 'bg-amber-500 text-stone-950 font-extrabold'
                          : isToday
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold'
                          : 'text-stone-300 group-hover:text-stone-100'
                      }`}
                    >
                      {dayNum}
                    </span>
                    {isToday && (
                      <span className="hidden sm:inline text-[9px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        Hoy
                      </span>
                    )}
                  </div>

                  {!hasEvents && (
                    <span className="text-[9px] font-semibold text-emerald-400/80 bg-emerald-500/10 px-1.5 py-0.5 rounded hidden sm:inline-block">
                      Libre
                    </span>
                  )}
                </div>

                <div className="my-1.5 space-y-1 overflow-y-auto max-h-[70px] sm:max-h-[85px] pr-0.5 scrollbar-thin">
                  {events.slice(0, 3).map((ev, evIdx) => {
                    const isCourse = ev.type === 'curso';
                    const isPending = ev.status === 'pendiente';

                    return (
                      <div
                        key={evIdx}
                        title={`${ev.title} (${formatTime(ev.start)} - ${formatTime(ev.end)})`}
                        className={`p-1 sm:p-1.5 rounded-lg border text-[10px] leading-tight transition-transform duration-150 ${
                          isCourse
                            ? 'bg-blue-500/15 border-blue-500/30 text-blue-300'
                            : isPending
                            ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                            : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                        }`}
                      >
                        <div className="font-bold font-mono text-[9px] sm:text-[10px] flex items-center gap-1 opacity-90 truncate">
                          <Clock className="w-2.5 h-2.5 shrink-0 opacity-70" />
                          <span>{formatTime(ev.start)}-{formatTime(ev.end)}</span>
                        </div>
                        <div className="font-medium text-stone-100 truncate text-[10px]">
                          {ev.title}
                        </div>
                      </div>
                    );
                  })}

                  {events.length > 3 && (
                    <div className="text-[9px] font-bold text-stone-400 text-center bg-stone-900/80 py-0.5 rounded border border-stone-800">
                      +{events.length - 3} más
                    </div>
                  )}
                </div>

                <div className="text-[9px] text-stone-500 font-medium truncate pt-1 border-t border-stone-900">
                  {isSelected ? (
                    <span className="text-amber-400 font-bold">✓ Seleccionado</span>
                  ) : hasEvents ? (
                    <span className="text-stone-400">{events.length} {events.length === 1 ? 'actividad' : 'actividades'}</span>
                  ) : (
                    <span className="text-stone-600 group-hover:text-emerald-400">Disponible</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Agenda for the selected date */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-12 p-6 sm:p-8 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                Detalle del Día
              </span>
              <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2 mt-1">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>Agenda para {selectedDate}</span>
              </h2>
            </div>
            <Link
              to="/servicios/reserva"
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-stone-950 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Solicitar Reserva en este Salón</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {selectedDateEvents.length === 0 ? (
              <div className="p-10 rounded-2xl border border-stone-800 border-dashed text-center space-y-3 bg-stone-950/50">
                <CheckCircle className="w-10 h-10 text-emerald-500/50 mx-auto" />
                <p className="text-stone-300 font-bold text-lg">Día completamente libre</p>
                <p className="text-stone-400 text-xs font-light max-w-sm mx-auto">
                  No hay cursos ni eventos programados para esta fecha. ¡Aprovecha y agenda tu evento en el salón comunal!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedDateEvents.map((ev, idx) => {
                  const isCourse = ev.type === 'curso';
                  const isPending = ev.status === 'pendiente';

                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl border transition-all space-y-3 ${
                        isCourse
                          ? 'bg-blue-500/10 border-blue-500/30'
                          : isPending
                          ? 'bg-amber-500/10 border-amber-500/30'
                          : 'bg-rose-500/10 border-rose-500/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                            isCourse
                              ? 'text-blue-400 border-blue-500/30 bg-blue-500/10'
                              : isPending
                              ? 'text-amber-400 border-amber-500/30 bg-amber-500/10'
                              : 'text-rose-400 border-rose-500/30 bg-rose-500/10'
                          }`}
                        >
                          {isCourse ? 'Curso' : isPending ? 'Pendiente' : 'Aprobada'}
                        </span>
                        <div className="font-mono text-xs text-stone-300 flex items-center gap-1 font-semibold">
                          <Clock className="w-3.5 h-3.5 text-stone-400" />
                          <span>{formatTime(ev.start)} - {formatTime(ev.end)}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        {isCourse ? (
                          <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                        ) : (
                          <Landmark className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <h4 className="font-bold text-stone-100 text-base">{ev.title}</h4>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};
