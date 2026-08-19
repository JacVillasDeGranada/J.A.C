import React from 'react';
import { SalonReservation, Course } from '../types';
import { SalonReservationSection } from '../components/SalonReservation';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface SalonReservationPageProps {
  existingReservations: SalonReservation[];
  courses: Course[];
  onRequestBooking: (
    bookingData: Omit<SalonReservation, 'id' | 'radicateCode' | 'createdAt' | 'status'> & { radicateCode?: string }
  ) => SalonReservation;
}

export const SalonReservationPage: React.FC<SalonReservationPageProps> = ({
  existingReservations,
  courses,
  onRequestBooking,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Servicios', path: '/servicios' },
          { label: 'Reserva de Salón Comunal' }
        ]}
      />

      {/* Salon Reservation Component */}
      <SalonReservationSection
        existingReservations={existingReservations}
        courses={courses}
        onRequestBooking={onRequestBooking}
      />

    </div>
  );
};
