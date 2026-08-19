import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AboutSection } from '../components/AboutSection';
import { AboutConfig } from '../types';

interface AboutPageProps {
  config?: AboutConfig;
}

export const AboutPage: React.FC<AboutPageProps> = ({ config }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Quiénes Somos' }]} />

      {/* About Section */}
      <AboutSection config={config} />

    </div>
  );
};


