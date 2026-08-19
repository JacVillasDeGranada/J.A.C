import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InstitutionalMapSection } from '../components/InstitutionalMapSection';
import { LocationConfig } from '../types';

interface UbicacionPageProps {
  config?: LocationConfig;
}

export const UbicacionPage: React.FC<UbicacionPageProps> = ({ config }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Ubicación Institucional' }]} />

      {/* Institutional Map Section */}
      <InstitutionalMapSection config={config} />

    </div>
  );
};

