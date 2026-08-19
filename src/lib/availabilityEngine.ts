import { Course, SalonReservation } from '../types';

export interface TimeInterval {
  id: string;
  title: string;
  type: 'curso' | 'reserva' | 'evento';
  status: 'aprobada' | 'pendiente' | 'ocupado';
  start: Date;
  end: Date;
}

export interface CourseSchedule {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  daysOfWeek: number[]; // 0=Sun, 1=Mon...
  startTime: string; // HH:mm
  endTime: string; // HH:mm
}

export function createDateWithTime(dateString: string, timeString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  const [hours, minutes] = timeString.split(':').map(Number);
  return new Date(year, month - 1, day, hours, minutes);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function parseCourseSchedule(course: Course): TimeInterval[] {
  if (!course.schedule || !course.schedule.startsWith('[')) return [];
  
  try {
    const blocks = JSON.parse(course.schedule);
    const intervals: TimeInterval[] = [];
    
    if (!Array.isArray(blocks)) return [];

    const dayMap: Record<string, number> = {
      'Domingo': 0,
      'Lunes': 1,
      'Martes': 2,
      'Miércoles': 3,
      'Jueves': 4,
      'Viernes': 5,
      'Sábado': 6
    };
    
    const today = new Date();
    today.setHours(0,0,0,0);
    // Default 60 days ahead if no end date provided
    const defaultEndWindow = addDays(today, 60);

    const startWindow = course.startDate ? new Date(course.startDate + 'T00:00:00') : today;
    const endWindow = course.endDate ? new Date(course.endDate + 'T23:59:59') : defaultEndWindow;

    for (const block of blocks) {
      if (!block.days || !Array.isArray(block.days)) continue;
      
      const targetDays = block.days.map((d: string) => dayMap[d]).filter((d: number) => d !== undefined);
      
      let currentD = new Date(startWindow);
      // Ensure we start checking from today or later if startWindow is in the past, or keep startWindow if it's in future? 
      // Actually we should show past classes if they are being queried, so we just iterate from startWindow.
      while (currentD <= endWindow) {
        if (targetDays.includes(currentD.getDay())) {
          const dateStr = `${currentD.getFullYear()}-${String(currentD.getMonth()+1).padStart(2,'0')}-${String(currentD.getDate()).padStart(2,'0')}`;
          const start = createDateWithTime(dateStr, block.openTime || '00:00');
          let end = createDateWithTime(dateStr, block.closeTime || '00:00');
          
          if (end <= start) {
            end = addDays(end, 1);
          }
          
          intervals.push({
            id: course.id,
            title: course.name,
            type: 'curso',
            status: 'ocupado',
            start,
            end
          });
        }
        currentD = addDays(currentD, 1);
      }
    }
    
    return intervals;
  } catch (e) {
    console.error("Failed to parse course schedule", e);
    return [];
  }
}

export function parseReservationSchedule(res: SalonReservation): TimeInterval[] {
  const parts = res.timeRange.split('-');
  if (parts.length < 2) return [];
  const startTime = parts[0].trim();
  const endTime = parts[1].trim();
  
  const start = createDateWithTime(res.date, startTime);
  let end = createDateWithTime(res.date, endTime);
  
  if (end <= start) {
    end = addDays(end, 1);
  }
  
  return [{
    id: res.id,
    title: res.eventType || 'Reserva del Salón',
    type: 'reserva',
    status: res.status === 'pendiente' ? 'pendiente' : 'aprobada',
    start,
    end
  }];
}

export function getAllOccupiedIntervals(courses: Course[], reservations: SalonReservation[]): TimeInterval[] {
  const intervals: TimeInterval[] = [];
  courses.filter(c => c.isActive).forEach(c => {
    intervals.push(...parseCourseSchedule(c));
  });
  reservations.filter(r => r.status !== 'rechazada').forEach(r => {
    intervals.push(...parseReservationSchedule(r));
  });
  return intervals;
}

export function checkConflict(newStart: Date, newEnd: Date, existingIntervals: TimeInterval[], excludeId?: string) {
  for (const interval of existingIntervals) {
    if (excludeId && interval.id === excludeId) continue;
    // Conflict if (newStart < existingEnd) && (newEnd > existingStart)
    if (newStart < interval.end && newEnd > interval.start) {
      return {
        conflict: true,
        conflictingInterval: interval
      };
    }
  }
  return { conflict: false };
}
