import React, { useRef, useState } from 'react';
import { ModernIcon } from './ModernIcon';
import { Upload, Images, ScrollText, X, Link as LinkIcon, CheckCircle2 } from 'lucide-react';

interface FileUploadInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onFileNameChange?: (name: string) => void;
  onFileTypeChange?: (type: string) => void;
  accept?: string;
  placeholder?: string;
  required?: boolean;
  helpText?: string;
  fileType?: 'image' | 'document' | 'any';
  className?: string;
}

export const FileUploadInput: React.FC<FileUploadInputProps> = ({
  label,
  value,
  onChange,
  onFileNameChange,
  onFileTypeChange,
  accept = 'image/*,.pdf,.doc,.docx',
  placeholder = 'Pega un enlace o sube un archivo...',
  required = false,
  helpText,
  fileType = 'image',
  className = ''
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert('El archivo seleccionado supera los 10MB. Por favor elige una imagen o documento más liviano.');
      return;
    }

    setFileName(file.name);
    if (onFileNameChange) {
      onFileNameChange(file.name);
    }
    if (onFileTypeChange) {
      onFileTypeChange(file.type);
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    onChange('');
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isDataUrl = value?.startsWith('data:');
  const isImage = fileType === 'image' || value?.startsWith('data:image/') || (value && /\.(jpg|jpeg|png|webp|gif|svg)($|\?)/i.test(value));

  return (
    <div className={`space-y-2 text-left ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-stone-200">
          {label} {required && <span className="text-amber-400">*</span>}
        </label>

        {/* Tab switch */}
        <div className="flex items-center gap-1 bg-stone-900 p-0.5 rounded-lg border border-stone-800 text-[10px]">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-2 py-0.5 rounded-md font-medium transition-colors ${
              activeTab === 'upload'
                ? 'bg-amber-500 text-stone-950 font-bold'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Subir desde Celular / PC
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`px-2 py-1 rounded-md font-medium transition-colors ${
              activeTab === 'url'
                ? 'bg-amber-500 text-stone-950 font-bold'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Pegar URL
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Preview block if value is present */}
      {value ? (
        <div className="p-3 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-hidden">
            {isImage ? (
              <img
                src={value}
                alt="Vista previa"
                className="w-12 h-12 object-cover rounded-xl border border-stone-800 bg-stone-900 flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center flex-shrink-0 text-blue-400">
                <ModernIcon icon={ScrollText} size="lg" withBackground={false} className="w-6 h-6"   />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-stone-100 truncate">
                {fileName || (isDataUrl ? 'Archivo local cargado' : value)}
              </p>
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-0.5 font-medium">
                <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-3 h-3"   />
                <span>{isDataUrl ? 'Cargado desde tu dispositivo' : 'Enlace web asignado'}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClear}
            className="p-2 rounded-xl bg-stone-900 hover:bg-rose-500/20 text-stone-400 hover:text-rose-300 transition-colors"
            title="Quitar / Cambiar archivo"
          >
            <ModernIcon icon={X} size="sm" withBackground={false} className="w-4 h-4"   />
          </button>
        </div>
      ) : (
        <>
          {activeTab === 'upload' ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className={`p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-center space-y-1.5 ${
                isHovered
                  ? 'border-amber-500 bg-amber-500/5'
                  : 'border-stone-800 bg-stone-950 hover:border-stone-700'
              }`}
            >
              <div className="p-2.5 rounded-full bg-stone-900 border border-stone-800 text-amber-400">
                <ModernIcon icon={Upload} size="md" withBackground={false} className="w-5 h-5"   />
              </div>
              <p className="text-xs font-semibold text-stone-200">
                Haz clic para seleccionar foto o archivo desde tu celular o computador
              </p>
              <p className="text-[10px] text-stone-400 font-light">
                {fileType === 'image'
                  ? 'Formatos aceptados: JPG, PNG, WEBP, GIF (Fotos de la cámara o galería)'
                  : 'Formatos aceptados: PDF, DOC, DOCX, JPG, PNG'}
              </p>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-500">
                <LinkIcon className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>
          )}
        </>
      )}

      {helpText && <p className="text-[10px] text-stone-400 font-light">{helpText}</p>}
    </div>
  );
};
