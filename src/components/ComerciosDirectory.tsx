import React, { useState } from 'react';
import { ModernIcon } from './ModernIcon';
import { createPortal } from 'react-dom';
import { Comercio } from '../types';
import {
  Store,
  MapPinned,
  Phone,
  MessageCircle,
  Clock,
  PlusCircle,
  Search,
  X,
  ExternalLink,
  Truck,
  CheckCircle2,
  Sparkles,
  Upload,
  Camera,
  Plus
} from 'lucide-react';

interface ComerciosDirectoryProps {
  comercios: Comercio[];
  onRegisterComercio: (comercioData: Omit<Comercio, 'id' | 'createdAt' | 'status'>) => void;
}

export const ComerciosDirectory: React.FC<ComerciosDirectoryProps> = ({
  comercios,
  onRegisterComercio
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedMapStore, setSelectedMapStore] = useState<Comercio | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Panadería & Granero' as Comercio['category'],
    description: '',
    imageUrl: '',
    phone: '',
    whatsapp: '',
    address: '',
    schedule: '',
    googleMapsUrl: '',
    latitude: 4.7185,
    longitude: -74.1205,
    deliveryAvailable: true,
    ownerName: '',
    ownerEmail: ''
  });

  const [scheduleBlocks, setScheduleBlocks] = useState([
    { days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'], openTime: '08:00', closeTime: '18:00' }
  ]);

  const [formSubmittedSuccess, setFormSubmittedSuccess] = useState(false);

  const categories = [
    'Todas',
    'Panadería & Granero',
    'Restaurantes & Comida',
    'Salud & Belleza',
    'Mascotas',
    'Ferretería & Hogar',
    'Servicios & Arreglos',
    'Educación & Tecnología'
  ];

  const approvedComercios = comercios.filter((c) => c.status === 'approved');

  const filteredComercios = approvedComercios.filter((c) => {
    const matchesCat = selectedCategory === 'Todas' || c.category === selectedCategory;
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.address.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegisterComercio({
      ...formData,
      schedule: JSON.stringify(scheduleBlocks),
      imageUrl:
        formData.imageUrl ||
        'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
      featured: false,
      googleMapsUrl: formData.googleMapsUrl || 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8'
    });
    setFormSubmittedSuccess(true);
    setTimeout(() => {
      setFormSubmittedSuccess(false);
      setIsRegisterModalOpen(false);
      setFormData({
        name: '',
        category: 'Panadería & Granero',
        description: '',
        imageUrl: '',
        phone: '',
        whatsapp: '',
        address: '',
        schedule: '',
        googleMapsUrl: '',
        latitude: 4.7185,
        longitude: -74.1205,
        deliveryAvailable: true,
        ownerName: '',
        ownerEmail: ''
      });
      setScheduleBlocks([{ days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'], openTime: '08:00', closeTime: '18:00' }]);
    }, 2500);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen no debe superar los 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const formatSchedule = (scheduleStr: string) => {
    try {
      const parsed = JSON.parse(scheduleStr);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Just return the first block summarized, e.g. "Lun-Vie: 08:00-18:00"
        const first = parsed[0];
        if (first.days && first.days.length > 0) {
          const daysStr = first.days.length === 7 ? 'Todos los días' : 
                          first.days.length > 1 ? `${first.days[0].slice(0,3)} a ${first.days[first.days.length-1].slice(0,3)}` : first.days[0];
          return `${daysStr}: ${first.openTime} - ${first.closeTime}${parsed.length > 1 ? '...' : ''}`;
        }
      }
      return scheduleStr;
    } catch {
      return scheduleStr;
    }
  };

  return (
    <section id="comercios" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Comercio Local
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight mt-2">
              Directorio Comercial de Villas de Granada
            </h2>
            <p className="text-stone-400 text-sm font-light mt-1">
              Encuentra los negocios, tiendas y servicios de tus vecinos con información de contacto y ubicación.
            </p>
          </div>

          <button
            onClick={() => setIsRegisterModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-stone-950 font-semibold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all self-start md:self-auto"
          >
            <ModernIcon icon={PlusCircle} size="sm" withBackground={false} className="w-4 h-4"  />
            <span>+ Inscribir mi Comercio</span>
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4 mb-10">
          <div className="relative max-w-md">
            <ModernIcon icon={Search} size="sm" withBackground={false} className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"  />
            <input
              type="text"
              placeholder="Buscar por nombre, producto o dirección..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500/60 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-stone-950 font-semibold shadow-md shadow-emerald-500/20'
                    : 'bg-stone-900/80 text-stone-300 hover:bg-stone-800 border border-stone-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Stores Grid */}
        {filteredComercios.length === 0 ? (
          <div className="text-center py-12 p-8 rounded-3xl bg-stone-900/40 border border-stone-800">
            <ModernIcon icon={Store} size="sm" withBackground={false} className="w-10 h-10 text-stone-600 mx-auto mb-3"  />
            <p className="text-stone-300 font-semibold text-sm">No se encontraron comercios en esta categoría</p>
            <p className="text-stone-500 text-xs mt-1">Intenta ajustando el término de búsqueda o selecciona otra categoría.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredComercios.map((store) => (
              <div
                key={store.id}
                className="group rounded-3xl bg-stone-900/60 border border-stone-800/90 hover:border-emerald-500/40 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="relative h-44 rounded-2xl overflow-hidden mb-4 bg-stone-950">
                    <img
                      src={store.imageUrl}
                      alt={store.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                    
                    <span className="absolute top-3 left-3 text-[10px] font-bold text-emerald-300 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-emerald-500/30">
                      {store.category}
                    </span>

                    {store.deliveryAvailable && (
                      <span className="absolute top-3 right-3 text-[10px] font-semibold text-stone-200 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-stone-800 flex items-center gap-1">
                        <ModernIcon icon={Truck} size="sm" withBackground={false} className="w-3 h-3 text-emerald-400"  />
                        <span>Domicilio</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-emerald-300 transition-colors">
                    {store.name}
                  </h3>

                  <p className="text-stone-400 text-xs leading-relaxed font-light mt-1 line-clamp-2">
                    {store.description}
                  </p>

                  <div className="mt-4 space-y-2 text-xs text-stone-300">
                    <p className="flex items-center gap-2">
                      <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400 flex-shrink-0"  />
                      <span className="truncate">{store.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <ModernIcon icon={Clock} size="sm" withBackground={false} className="w-3.5 h-3.5 text-stone-400 flex-shrink-0"  />
                      <span className="truncate">{formatSchedule(store.schedule)}</span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 border-t border-stone-800/80 grid grid-cols-2 gap-2">
                  {/* WhatsApp button */}
                  {store.whatsapp && (
                    <a
                      href={`https://wa.me/${store.whatsapp.replace(/\+/g, '')}?text=Hola,%20los%20contacté%20desde%20el%20portal%20Villas%20de%20Granada`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-stone-950 border border-emerald-500/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <ModernIcon icon={MessageCircle} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                      <span>WhatsApp</span>
                    </a>
                  )}

                  {/* Ver Ubicación button */}
                  <button
                    onClick={() => setSelectedMapStore(store)}
                    className="py-2 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
                    <span>Ver Ubicación</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modal: Ver Ubicación del Comercio */}
      {selectedMapStore && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-3xl bg-stone-900 border border-stone-800 p-6 shadow-2xl text-left space-y-4">
            <button
              onClick={() => setSelectedMapStore(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700"
            >
              <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"  />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <ModernIcon icon={Store} size="md" withBackground={false} className="w-5 h-5"  />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-100">{selectedMapStore.name}</h3>
                <p className="text-xs text-stone-400">{selectedMapStore.address}</p>
              </div>
            </div>

            {/* Embedded Google Maps Placeholder / Map Preview */}
            <div className="rounded-2xl overflow-hidden border border-stone-800 h-60 bg-stone-950 relative">
              <iframe
                title={`Mapa ${selectedMapStore.name}`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={`https://maps.google.com/maps?q=${selectedMapStore.latitude || 4.7185},${selectedMapStore.longitude || -74.1205}&z=16&output=embed`}
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-stone-400 flex items-center gap-1">
                <ModernIcon icon={Phone} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
                <span>{selectedMapStore.phone}</span>
              </span>

              <a
                href={selectedMapStore.googleMapsUrl || 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <span>Cómo Llegar (Google Maps)</span>
                <ModernIcon icon={ExternalLink} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Modal: Registrar Mi Comercio */}
      {isRegisterModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
            
            <button
              onClick={() => setIsRegisterModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700"
            >
              <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"  />
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                <span>Inscripción en el Directorio Comunitario</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-stone-100">Inscribir mi Comercio</h2>
              <p className="text-stone-400 text-xs font-light">
                Tu solicitud ingresará en moderación por la Junta de Acción Comunal antes de publicarse.
              </p>
            </div>

            {formSubmittedSuccess ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-12 h-12 text-emerald-400 mx-auto"  />
                <h3 className="font-serif text-xl font-bold text-stone-100">¡Inscripción Recibida con Éxito!</h3>
                <p className="text-stone-300 text-xs leading-relaxed">
                  Gracias por unirte al directorio comercial de Villas de Granada. La mesa directiva revisará los datos y habilitará la publicación en las próximas 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Nombre del Comercio *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Panadería La Espiga"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Categoría *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-emerald-500"
                    >
                      {categories.filter((c) => c !== 'Todas').map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Descripción del Negocio *</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Describe tus productos principales, especialidades o servicios..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Foto / Logo upload */}
                <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-3">
                  <label className="block text-xs font-semibold text-stone-200 flex items-center gap-1.5">
                    <ModernIcon icon={Camera} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                    <span>Foto o Logo del Comercio</span>
                  </label>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <label className="w-full sm:w-auto flex-1 cursor-pointer px-4 py-3 rounded-xl bg-stone-900 border border-dashed border-stone-700 hover:border-emerald-500 text-stone-300 hover:text-emerald-300 text-xs flex items-center justify-center gap-2 transition-all">
                      <ModernIcon icon={Upload} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                      <span>Subir foto desde computador o móvil</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageFileUpload}
                      />
                    </label>

                    {formData.imageUrl && (
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-emerald-500/60 group flex-shrink-0">
                        <img src={formData.imageUrl} alt="Vista previa" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, imageUrl: '' })}
                          className="absolute inset-0 bg-stone-950/80 text-rose-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold"
                        >
                          Eliminar
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] text-stone-400 font-light">
                    Sube una foto clara del local o logo de tu emprendimiento (PNG, JPG o WEBP).
                  </p>

                  <input
                    type="url"
                    placeholder="O pega un enlace directo de imagen (opcional)"
                    value={formData.imageUrl.startsWith('data:') ? '' : formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-[11px] focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Teléfono de Contacto *</label>
                    <input
                      type="text"
                      required
                      placeholder="+57 310 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">WhatsApp de Pedidos</label>
                    <input
                      type="text"
                      placeholder="573100000000"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Dirección en Villas de Granada *</label>
                    <input
                      type="text"
                      required
                      placeholder="Calle 78 #111-20"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-medium text-stone-300">Horario de Atención *</label>
                    {scheduleBlocks.map((block, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-stone-800 bg-stone-950/50 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-emerald-400 font-semibold">Bloque {idx + 1}</span>
                          {scheduleBlocks.length > 1 && (
                            <button
                              type="button"
                              onClick={() => setScheduleBlocks(scheduleBlocks.filter((_, i) => i !== idx))}
                              className="text-stone-500 hover:text-rose-400"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        
                        <div>
                          <label className="block text-[10px] text-stone-500 mb-1 uppercase tracking-wider">Días</label>
                          <div className="flex flex-wrap gap-1.5">
                            {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map(day => {
                              const isSelected = block.days.includes(day);
                              return (
                                <button
                                  key={day}
                                  type="button"
                                  onClick={() => {
                                    const newDays = isSelected 
                                      ? block.days.filter(d => d !== day)
                                      : [...block.days, day];
                                    const newBlocks = [...scheduleBlocks];
                                    newBlocks[idx] = { ...block, days: newDays };
                                    setScheduleBlocks(newBlocks);
                                  }}
                                  className={`px-2 py-1 text-[10px] font-medium rounded-lg border transition-colors ${
                                    isSelected 
                                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                                      : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-600'
                                  }`}
                                >
                                  {day.slice(0, 3)}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] text-stone-500 mb-1 uppercase tracking-wider">Apertura</label>
                            <input 
                              type="time" 
                              value={block.openTime}
                              onChange={e => {
                                const newBlocks = [...scheduleBlocks];
                                newBlocks[idx].openTime = e.target.value;
                                setScheduleBlocks(newBlocks);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-200 text-xs focus:border-emerald-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-stone-500 mb-1 uppercase tracking-wider">Cierre</label>
                            <input 
                              type="time" 
                              value={block.closeTime}
                              onChange={e => {
                                const newBlocks = [...scheduleBlocks];
                                newBlocks[idx].closeTime = e.target.value;
                                setScheduleBlocks(newBlocks);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-200 text-xs focus:border-emerald-500 outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <button
                      type="button"
                      onClick={() => setScheduleBlocks([...scheduleBlocks, { days: [], openTime: '08:00', closeTime: '18:00' }])}
                      className="text-xs text-emerald-400 font-medium flex items-center gap-1 hover:text-emerald-300 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Agregar otro horario
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">📍 Enlace de Google Maps (Ubicación)</label>
                  <input
                    type="url"
                    placeholder="https://maps.app.goo.gl/..."
                    value={formData.googleMapsUrl}
                    onChange={(e) => setFormData({ ...formData, googleMapsUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="delivery"
                    checked={formData.deliveryAvailable}
                    onChange={(e) => setFormData({ ...formData, deliveryAvailable: e.target.checked })}
                    className="rounded border-stone-800 text-emerald-500 focus:ring-0"
                  />
                  <label htmlFor="delivery" className="text-xs text-stone-300 cursor-pointer">
                    Ofrecemos servicio a domicilio en la zona
                  </label>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => setIsRegisterModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold shadow-lg shadow-emerald-500/20"
                  >
                    Enviar a Revición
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
