import React from 'react';
import { GalleryItem } from '../types';
import { GallerySection } from '../components/GallerySection';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface GalleryPageProps {
  items: GalleryItem[];
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ items }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Galería Fotográfica' }]} />

      {/* Gallery Section Component */}
      <GallerySection items={items} />

    </div>
  );
};
