import React, { useState } from 'react';
import { TransparencyDocument } from '../types';
import { ModernIcon } from './ModernIcon';
import {
  ScrollText,
  Download,
  Search,
  CalendarCheck,
  HardDrive,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface TransparencySectionProps {
  documents: TransparencyDocument[];
}

export const TransparencySection: React.FC<TransparencySectionProps> = ({ documents }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [downloadCountState, setDownloadCountState] = useState<Record<string, number>>({});

  const categories = ['Todas', 'Acta', 'Informe Financiero', 'Estatuto', 'Presupuesto', 'Contrato', 'Circular', 'Reglamento'];

  const filteredDocs = documents.filter((doc) => {
    const matchesCat = selectedCategory === 'Todas' || doc.category === selectedCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (doc.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSimulatedDownload = (doc: TransparencyDocument) => {
    setDownloadCountState((prev) => ({
      ...prev,
      [doc.id]: (prev[doc.id] || 0) + 1
    }));
    
    if (!doc.fileUrl) {
      alert('Este documento no tiene un archivo adjunto.');
      return;
    }

    // If it's a data URL (base64 from upload)
    if (doc.fileUrl.startsWith('data:')) {
      const element = document.createElement('a');
      element.href = doc.fileUrl;
      
      // Try to determine the extension from the mime type
      let extension = 'pdf';
      const mimeMatch = doc.fileUrl.match(/data:([^;]+);/);
      if (mimeMatch) {
        const mimeType = mimeMatch[1];
        if (mimeType.includes('pdf')) extension = 'pdf';
        else if (mimeType.includes('word')) extension = 'docx';
        else if (mimeType.includes('sheet')) extension = 'xlsx';
        else if (mimeType.includes('image')) extension = 'jpg';
      }

      element.download = `${doc.title.replace(/\s+/g, '_')}.${extension}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } else {
      // If it's a regular URL (external link), open it in a new tab
      window.open(doc.fileUrl, '_blank');
    }
  };

  return (
    <section id="transparencia" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Gobierno Abierto & Confianza
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight">
            Portal de Transparencia & Documentos
          </h2>
          <p className="text-stone-400 text-sm font-light">
            Acceso público a actas de asamblea, balances de tesorería, contratos y reglamentos de Villas de Granada.
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 border border-stone-800 text-xs text-stone-300">
            <ModernIcon icon={ShieldCheck} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"   />
            <span><strong>{documents.length}</strong> Documentos Institucionales Publicados</span>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4 mb-10">
          <div className="relative max-w-md mx-auto">
            <ModernIcon icon={Search} size="sm" withBackground={false} className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"   />
            <input
              type="text"
              placeholder="Buscar documento o acta por palabra clave..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-500 text-stone-950 font-semibold shadow-md shadow-blue-500/20'
                    : 'bg-stone-900/80 text-stone-300 hover:bg-stone-800 border border-stone-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Documents List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDocs.map((doc) => {
            const currentDownloads = doc.downloads + (downloadCountState[doc.id] || 0);

            return (
              <div
                key={doc.id}
                className="group rounded-3xl bg-stone-900/60 border border-stone-800/90 hover:border-blue-500/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-blue-300 bg-blue-500/15 px-3 py-1 rounded-full border border-blue-500/30">
                      {doc.category}
                    </span>
                    <span className="text-[10px] font-mono text-stone-400 bg-stone-950 px-2 py-0.5 rounded border border-stone-800">
                      {doc.fileType}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-blue-300 transition-colors">
                    {doc.title}
                  </h3>

                  <p className="text-stone-400 text-xs font-light leading-relaxed mt-2">
                    {doc.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-[11px] text-stone-400">
                    <span className="flex items-center gap-1">
                      <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"   />
                      {doc.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <ModernIcon icon={HardDrive} size="sm" withBackground={false} className="w-3.5 h-3.5 text-stone-500"   />
                      {doc.fileSize}
                    </span>
                  </div>

                  <button
                    onClick={() => handleSimulatedDownload(doc)}
                    className="px-4 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500 text-blue-300 hover:text-stone-950 border border-blue-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <ModernIcon icon={Download} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
                    <span>Descargar ({currentDownloads})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
