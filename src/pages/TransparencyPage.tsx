import React from 'react';
import { TransparencyDocument } from '../types';
import { TransparencySection } from '../components/TransparencySection';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface TransparencyPageProps {
  documents: TransparencyDocument[];
}

export const TransparencyPage: React.FC<TransparencyPageProps> = ({ documents }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Portal de Transparencia' }]} />

      {/* Transparency Section Component */}
      <TransparencySection documents={documents} />

    </div>
  );
};
