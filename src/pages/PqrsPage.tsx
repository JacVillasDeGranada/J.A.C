import React from 'react';
import { PQRS } from '../types';
import { PqrsSection } from '../components/PqrsSection';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface PqrsPageProps {
  pqrsList: PQRS[];
  onCreatePqrs: (
    pqrsData: Omit<PQRS, 'id' | 'radicateCode' | 'status' | 'createdAt' | 'updatedAt'>
  ) => PQRS;
}

export const PqrsPage: React.FC<PqrsPageProps> = ({ pqrsList, onCreatePqrs }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Servicios', path: '/servicios' },
          { label: 'Sistema PQRS' }
        ]}
      />

      {/* PQRS Section Component */}
      <PqrsSection
        pqrsList={pqrsList}
        onCreatePqrs={onCreatePqrs}
      />

    </div>
  );
};
