import React, { useState, useEffect } from 'react';
import { ModernIcon } from './ModernIcon';
import { createPortal } from 'react-dom';
import { LogoCoatOfArms } from './LogoCoatOfArms';
import { FileUploadInput } from './FileUploadInput';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import {
  Comercio,
  SalonReservation,
  PQRS,
  CommunityNews,
  TransparencyDocument,
  GalleryItem,
  AuditLog,
  SiteConfig,
  DirectivaMember
, Course} from '../types';
import {
  LayoutDashboard,
  Store,
  CalendarCheck,
  ClipboardList,
  ScrollText,
  Newspaper,
  Images,
  History,
  X,
  CheckCircle2,
  XCircle,
  Plus,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  Lock,
  Crown,
  Edit3,
  Trash2,
  Save,
  Globe,
  UsersRound,
  MapPinned,
  Phone,
  Mail,
  Clock,
  Sparkles,
  ChevronDown,
  Share2,
  AlertTriangle,
  Award
} from 'lucide-react';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  siteConfig?: SiteConfig;
  onUpdateSiteConfig?: (section: keyof SiteConfig, data: any) => void;
  comercios: Comercio[];
  onApproveComercio: (id: string) => void;
  onRejectComercio: (id: string) => void;
  onEditComercio?: (id: string, updates: Partial<Comercio>) => Promise<void>;
  onDeleteComercio?: (id: string) => void;
  reservations: SalonReservation[];
  onApproveReservation: (id: string) => void;
  onRejectReservation: (id: string) => void;
  onEditReservation?: (id: string, updates: Partial<SalonReservation>) => Promise<void>;
  onDeleteReservation?: (id: string) => void;
  pqrsList: PQRS[];
  onRespondPqrs: (id: string, status: PQRS['status'], responseText: string) => void;
  onDeletePqrs?: (id: string) => void;
  newsList: CommunityNews[];
  onCreateNews: (news: Omit<CommunityNews, 'id'>) => void;
  onEditNews?: (news: CommunityNews) => void;
  onDeleteNews?: (id: string) => void;
  documents: TransparencyDocument[];
  onCreateDocument: (doc: Omit<TransparencyDocument, 'id' | 'downloads'>) => void;
  onEditDocument?: (doc: TransparencyDocument) => void;
  onDeleteDocument?: (id: string) => void;
  onUploadToDrive?: (fileData: { fileName: string; fileType: string; base64Data: string }) => Promise<string>;
  galleryItems: GalleryItem[];
  onCreateGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  onEditGalleryItem?: (item: GalleryItem) => void;
  onDeleteGalleryItem?: (id: string) => void;
  auditLogs: AuditLog[];
  onClearAuditLogs?: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  siteConfig,
  onUpdateSiteConfig,
  comercios,
  onApproveComercio,
  onRejectComercio,
  onEditComercio,
  onDeleteComercio,
  reservations,
  onApproveReservation,
  onRejectReservation,
  onEditReservation,
  onDeleteReservation,
  pqrsList,
  onRespondPqrs,
  onDeletePqrs,
  newsList,
  onCreateNews,
  onEditNews,
  onDeleteNews,
  documents,
  onCreateDocument,
  onEditDocument,
  onDeleteDocument,
  onUploadToDrive,
  galleryItems,
  onCreateGalleryItem,
  onEditGalleryItem,
  onDeleteGalleryItem,
  auditLogs,
  onClearAuditLogs,
  coursesList = [],
  onCreateCourse,
  onEditCourse,
  onDeleteCourse,
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'site-config' | 'comercios' | 'reservas' | 'pqrs' | 'noticias' | 'transparencia' | 'galeria' | 'auditoria' | 'cursos'
  >('overview');

  // ==========================================================================
  // P0 / SEC-01: Autenticación administrativa
  // ==========================================================================
  // Antes: se comparaba `passcode` contra un valor guardado en
  // localStorage, con una contraseña hardcodeada como respaldo — visible en el bundle
  // público, verificada 100% en el cliente. Cualquiera podía saltárselo desde
  // la consola del navegador.
  //
  // Ahora: la identidad viene de Supabase Auth (`useAuth()`), y el rol de
  // administrador viene de la tabla `staff` (también vía `useAuth()`,
  // `isStaff`/`staffRole`). `isAuthenticated`/`isSuperuser` ya NO son estado
  // propio del modal: se derivan de la sesión real. Esto es solo la capa de
  // UX — la protección real de cada operación administrativa vive en las
  // políticas RLS de Supabase (función `is_staff()`), que se vuelven a
  // evaluar en el servidor sin importar lo que diga este componente.
  const { user, isStaff, staffRole, staffLoading, signOut } = useAuth();
  const isAuthenticated = !!user && isStaff;
  const isSuperuser = staffRole === 'admin' || staffRole === 'superadmin';

  // Formulario de login (email + contraseña vía Supabase Auth).
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Sub-tab for Site Config Editor
  const [siteSubTab, setSiteSubTab] = useState<'home' | 'about' | 'services' | 'contact' | 'location'>('home');

  // Site Config Editable Local Copies
  const [homeForm, setHomeForm] = useState(siteConfig?.home);
  const [aboutForm, setAboutForm] = useState(siteConfig?.about);
  const [servicesForm, setServicesForm] = useState(siteConfig?.services);
  const [contactForm, setContactForm] = useState(siteConfig?.contact);
  const [locationForm, setLocationForm] = useState(siteConfig?.location);

  // Editing state for News, Comercios, Reservations, PQRS, Documents, Gallery
  const [editingNews, setEditingNews] = useState<CommunityNews | null>(null);
  const [editingComercio, setEditingComercio] = useState<Comercio | null>(null);
  const [editingReservation, setEditingReservation] = useState<SalonReservation | null>(null);
  // Estado del guardado de estos dos formularios de edición: permiten
  // mostrar el error de Supabase (RLS, red, etc.) SIN cerrar el modal ni
  // marcar la operación como exitosa cuando en realidad falló.
  const [comercioEditError, setComercioEditError] = useState<string | null>(null);
  const [savingComercioEdit, setSavingComercioEdit] = useState(false);
  const [reservationEditError, setReservationEditError] = useState<string | null>(null);
  const [savingReservationEdit, setSavingReservationEdit] = useState(false);
  const [editingPqrs, setEditingPqrs] = useState<PQRS | null>(null);
  const [editingDocument, setEditingDocument] = useState<TransparencyDocument | null>(null);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [courseImageUrl, setCourseImageUrl] = useState<string>('');
  const [courseScheduleBlocks, setCourseScheduleBlocks] = useState([
    { days: ['Lunes', 'Miércoles'], openTime: '18:00', closeTime: '20:00' }
  ]);

  useEffect(() => {
    if (editingCourse) {
      setCourseImageUrl(editingCourse.imageUrl || '');
      try {
        const parsed = JSON.parse(editingCourse.schedule);
        if (Array.isArray(parsed)) {
          setCourseScheduleBlocks(parsed);
        }
      } catch (e) {
        // Fallback
        setCourseScheduleBlocks([{ days: ['Lunes', 'Miércoles'], openTime: '18:00', closeTime: '20:00' }]);
      }
    } else {
      setCourseImageUrl('');
      setCourseScheduleBlocks([{ days: ['Lunes', 'Miércoles'], openTime: '18:00', closeTime: '20:00' }]);
    }
  }, [editingCourse]);
  const [isAddingComercio, setIsAddingComercio] = useState(false);

  // Filters
  const [comercioFilter, setComercioFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [reservaFilter, setReservaFilter] = useState<'all' | 'pendiente' | 'aprobada' | 'rechazada'>('all');
  const [pqrsFilter, setPqrsFilter] = useState<'all' | 'pending' | 'resolved'>('all');

  // Editing State for Directiva Member
  const [editingMember, setEditingMember] = useState<DirectivaMember | null>(null);
  const [isNewMemberModal, setIsNewMemberModal] = useState(false);

  // PQRS Response Local State
  const [selectedPqrsId, setSelectedPqrsId] = useState<string | null>(null);
  const [pqrsStatusInput, setPqrsStatusInput] = useState<PQRS['status']>('Respondida');
  const [pqrsReplyText, setPqrsReplyText] = useState('');

  // News Creator Local State
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<CommunityNews['category']>('Junta Comunal');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImageUrl, setNewsImageUrl] = useState('');

  // Document Creator Local State
  const [docTitle, setDocTitle] = useState('');
  const [docDescription, setDocDescription] = useState('');
  const [docCategory, setDocCategory] = useState<TransparencyDocument['category']>('Informe Financiero');
  const [docFileUrl, setDocFileUrl] = useState('');
  const [originalFileName, setOriginalFileName] = useState('');
  const [fileType, setFileType] = useState('');
  const [isUploadingDrive, setIsUploadingDrive] = useState(false);

  // Gallery Creator Local State
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryItem['category']>('Eventos');
  const [galImageUrl, setGalImageUrl] = useState('');
  const [galDescription, setGalDescription] = useState('');
  
  // Recovery State
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);
  const [recoveryStep, setRecoveryStep] = useState<'options' | 'recover' | 'change' | 'success'>('options');
  const [recoveryInput, setRecoveryInput] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Delete Confirmation Modal State
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    itemType?: string;
    itemName?: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    description: '',
    onConfirm: () => {}
  });

  const requestDeleteConfirmation = (options: {
    title: string;
    description: string;
    itemType?: string;
    itemName?: string;
    onConfirm: () => void;
  }) => {
    setDeleteConfirmation({
      isOpen: true,
      title: options.title,
      description: options.description,
      itemType: options.itemType,
      itemName: options.itemName,
      onConfirm: options.onConfirm
    });
  };

  const closeDeleteConfirmation = () => {
    setDeleteConfirmation(prev => ({ ...prev, isOpen: false }));
  };

  // Sync state when props/modal opens.
  // P0: ya no se resetea "isAuthenticated"/"passcode" (no existen más como
  // estado propio: la sesión viene de Supabase Auth vía AuthContext y
  // persiste normalmente entre aperturas del modal, como es el
  // comportamiento estándar de Supabase). Solo se limpia el formulario de
  // login y la pestaña activa.
  useEffect(() => {
    if (isOpen) {
      setLoginEmail('');
      setLoginPassword('');
      setLoginError(null);
      setActiveTab('overview');
      if (siteConfig) {
        setHomeForm(siteConfig.home);
        setAboutForm(siteConfig.about);
        setServicesForm(siteConfig.services);
        setContactForm(siteConfig.contact);
        setLocationForm(siteConfig.location);
      }
    }
  }, [isOpen, siteConfig]);

  if (!isOpen) return null;

  // P0 / SEC-01: login real contra Supabase Auth (mismo flujo que usan los
  // vecinos en LoginPage.tsx — un solo sistema de autenticación para todos).
  // No hay una "contraseña de administrador" separada: quien inicia sesión
  // aquí es una cuenta normal de Supabase Auth que, además, tiene una fila
  // activa en la tabla `staff`. Si la cuenta no es staff, isAuthenticated
  // permanece false y se muestra un mensaje distinto (ver más abajo), sin
  // que el usuario normal pueda ver el panel.
  const handleAuthenticate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setLoginError('Supabase no está configurado en este entorno.');
      return;
    }
    setLoginLoading(true);
    setLoginError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });
    setLoginLoading(false);
    if (error) {
      setLoginError('Correo o contraseña incorrectos.');
      return;
    }
    // isStaff se recalcula automáticamente en AuthContext cuando cambia la
    // sesión; si la cuenta no es staff, el gate de abajo mostrará el
    // mensaje "no tienes permisos" en vez de la contraseña incorrecta.
  };

  const handleSignOut = async () => {
    await signOut();
  };

  // ==========================================================================
  // P0 / SEC-04: Recuperación de contraseña
  // ==========================================================================
  // Antes: se leía la contraseña admin de localStorage y se enviaba en texto
  // plano por correo vía /api/recovery/email (Resend). Se elimina por
  // completo ese modelo. Ahora se usan los dos mecanismos oficiales de
  // Supabase Auth:
  //  - "Olvidé mi contraseña" (no logueado): supabase.auth.resetPasswordForEmail
  //    envía un correo con un enlace de un solo uso; nunca viaja ninguna
  //    contraseña por correo ni por nuestro backend.
  //  - "Cambiar mi contraseña" (ya logueado): supabase.auth.updateUser.
  // Ninguna contraseña se guarda en localStorage, se hardcodea, ni pasa por
  // nuestro servidor.
  const handleRecoverySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (recoveryStep === 'options') return;

    if (recoveryStep === 'recover') {
      if (!recoveryInput.trim()) {
        alert('Ingresa el correo con el que inicias sesión.');
        return;
      }
      try {
        const redirectTo = `${window.location.origin}/reset-password`;
        const { error } = await supabase.auth.resetPasswordForEmail(recoveryInput.trim(), {
          redirectTo,
        });
        if (error) throw error;
        setRecoveryStep('success');
      } catch (err: any) {
        alert('No se pudo enviar el correo de recuperación: ' + (err.message || 'intenta nuevamente.'));
      }
    }

    if (recoveryStep === 'change') {
      if (!user) {
        alert('Debes iniciar sesión para cambiar tu contraseña.');
        return;
      }
      if (newPassword.length < 6) {
        alert('La nueva contraseña debe tener al menos 6 caracteres.');
        return;
      }
      try {
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) throw error;
        setRecoveryStep('success');
      } catch (err: any) {
        alert('No se pudo actualizar la contraseña: ' + (err.message || 'intenta nuevamente.'));
      }
    }
  };



  const handleSaveHome = (e: React.FormEvent) => {
    e.preventDefault();
    if (homeForm && onUpdateSiteConfig) {
      onUpdateSiteConfig('home', homeForm);
      alert('¡Sección Inicio actualizada con éxito!');
      setActiveTab('overview');
    }
  };

  const handleSaveAbout = (e: React.FormEvent) => {
    e.preventDefault();
    if (aboutForm && onUpdateSiteConfig) {
      onUpdateSiteConfig('about', aboutForm);
      alert('¡Sección Quiénes Somos actualizada con éxito!');
      setActiveTab('overview');
    }
  };

  const handleSaveServices = (e: React.FormEvent) => {
    e.preventDefault();
    if (servicesForm && onUpdateSiteConfig) {
      onUpdateSiteConfig('services', servicesForm);
      alert('¡Sección Servicios & Salón actualizada con éxito!');
      setActiveTab('overview');
    }
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm && onUpdateSiteConfig) {
      onUpdateSiteConfig('contact', contactForm);
      alert('¡Sección Contacto actualizada con éxito!');
      setActiveTab('overview');
    }
  };

  const handleSaveLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (locationForm && onUpdateSiteConfig) {
      onUpdateSiteConfig('location', locationForm);
      alert('¡Sección Ubicación actualizada con éxito!');
      setActiveTab('overview');
    }
  };

  // --- DIRECTIVA MEMBERS HANDLERS ---
  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember || !aboutForm) return;

    let updatedMembers = [...aboutForm.directivaMembers];
    if (isNewMemberModal) {
      updatedMembers.push({ ...editingMember, id: `dir-${Date.now()}` });
    } else {
      updatedMembers = updatedMembers.map((m) => (m.id === editingMember.id ? editingMember : m));
    }

    const updatedAbout = { ...aboutForm, directivaMembers: updatedMembers };
    setAboutForm(updatedAbout);
    if (onUpdateSiteConfig) {
      onUpdateSiteConfig('about', updatedAbout);
    }
    setEditingMember(null);
    setIsNewMemberModal(false);
    setActiveTab('site');
    setSiteSubTab('about');
  };

  const handleDeleteMember = (id: string) => {
    if (!aboutForm) return;
    const memberToDelete = aboutForm.directivaMembers.find(m => m.id === id);
    const memberName = memberToDelete ? `${memberToDelete.name} (${memberToDelete.role})` : 'este integrante';
    
    requestDeleteConfirmation({
      title: '¿Eliminar Integrante de la Directiva?',
      description: `Estás a punto de retirar a "${memberName}" de la directiva comunal. Esta acción no se puede deshacer.`,
      itemType: 'Integrante',
      itemName: memberName,
      onConfirm: () => {
        const updatedMembers = aboutForm.directivaMembers.filter((m) => m.id !== id);
        const updatedAbout = { ...aboutForm, directivaMembers: updatedMembers };
        setAboutForm(updatedAbout);
        if (onUpdateSiteConfig) {
          onUpdateSiteConfig('about', updatedAbout);
        }
      }
    });
  };

  // --- NEWS CREATOR / EDITOR ---
  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateNews({
      title: newsTitle,
      category: newsCategory,
      date: new Date().toISOString().split('T')[0],
      imageUrl: newsImageUrl || 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
      excerpt: newsExcerpt,
      content: newsContent,
      author: 'Junta de Acción Comunal',
      featured: false
    });
    setNewsTitle('');
    setNewsExcerpt('');
    setNewsContent('');
    setNewsImageUrl('');
    alert('¡Noticia publicada correctamente!');
  };

  const handleSaveEditingNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNews && onEditNews) {
      onEditNews(editingNews);
      setEditingNews(null);
      alert('¡Noticia actualizada correctamente!');
    }
  };

  // --- DOCUMENTS CREATOR / EDITOR ---
  const handleDocSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let finalFileUrl = docFileUrl;
    const fileNameToUse = originalFileName || `${docTitle || 'Documento'}.${fileType.split('/')[1] || 'pdf'}`;

    // Si es un archivo base64 (subido localmente), lo subimos a Drive
    if (docFileUrl.startsWith('data:') && onUploadToDrive) {
      try {
        setIsUploadingDrive(true);
        
        finalFileUrl = await onUploadToDrive({
          fileName: fileNameToUse,
          fileType,
          base64Data: docFileUrl
        });
        
        alert('✅ Archivo guardado exitosamente en Google Drive (Carpeta: Documentos Villas de Granada)');
      } catch (err: any) {
        alert('⚠️ Error al subir a Google Drive: ' + (err.message || err));
        setIsUploadingDrive(false);
        return;
      } finally {
        setIsUploadingDrive(false);
      }
    }

    onCreateDocument({
      title: docTitle,
      description: docDescription,
      category: docCategory,
      date: new Date().toISOString().split('T')[0],
      fileUrl: finalFileUrl || '#',
      fileName: fileNameToUse,
      fileSize: 'Cargado en Drive',
      fileType: finalFileUrl.toLowerCase().includes('.pdf') ? 'PDF' : 'DOCX'
    });
    setDocTitle('');
    setDocDescription('');
    setDocFileUrl('');
    alert('¡Documento publicado y vinculado correctamente!');
  };


  const handleCourseSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      schedule: JSON.stringify(courseScheduleBlocks),
      startDate: formData.get('startDate') as string,
      endDate: formData.get('endDate') as string,
      rate: formData.get('rate') as string,
      contactNumber: formData.get('contactNumber') as string,
      imageUrl: courseImageUrl || (formData.get('imageUrl') as string) || '',
      isActive: formData.get('isActive') === 'on'
    };

    if (editingCourse && onEditCourse) {
      onEditCourse({ ...editingCourse, ...data });
      setEditingCourse(null);
      setCourseImageUrl('');
      setCourseScheduleBlocks([{ days: ['Lunes', 'Miércoles'], openTime: '18:00', closeTime: '20:00' }]);
    } else if (onCreateCourse) {
      onCreateCourse(data);
      setCourseImageUrl('');
      setCourseScheduleBlocks([{ days: ['Lunes', 'Miércoles'], openTime: '18:00', closeTime: '20:00' }]);
    }
    e.currentTarget.reset();
  };

  // --- GALLERY CREATOR / EDITOR ---
  const handleGallerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateGalleryItem({
      title: galTitle,
      category: galCategory,
      imageUrl: galImageUrl || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      date: new Date().toISOString().split('T')[0],
      description: galDescription
    });
    setGalTitle('');
    setGalImageUrl('');
    setGalDescription('');
    alert('¡Imagen agregada a la galería correctamente!');
  };

  // --- PQRS RESPONSE ---
  const handlePqrsResponseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPqrsId) return;
    onRespondPqrs(selectedPqrsId, pqrsStatusInput, pqrsReplyText);
    setSelectedPqrsId(null);
    setPqrsReplyText('');
    alert('¡Respuesta registrada!');
  };

  // --- 1. LOGIN GATE SCREEN ---
  if (!isAuthenticated) {
    return createPortal(
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-xl animate-fadeIn">
        <div className="relative w-full max-w-md rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
          
          <button
            onClick={() => {
              if (isRecoveryModalOpen) {
                setIsRecoveryModalOpen(false);
                setRecoveryStep('options');
              } else {
                onClose();
              }
            }}
            className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
          >
            <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5" />
          </button>

          {!isRecoveryModalOpen ? (
            <>
              {/* NORMAL LOGIN */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <ModernIcon icon={Lock} size="lg" withBackground={false} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-stone-100 text-lg">Acceso Panel JAC 2026</h3>
                  <p className="text-xs text-amber-400 font-medium">Villas de Granada • Control de Cambios</p>
                </div>
              </div>

              {user && staffLoading ? (
                // P0: hay sesión de Supabase pero todavía se está resolviendo
                // si la cuenta es staff (consulta a la tabla `staff`). Se
                // muestra un estado de carga en vez del formulario de login
                // (que sería confuso para alguien que ya inició sesión) o del
                // panel completo (que sería prematuro antes de confirmar el
                // rol).
                <div className="py-8 text-center text-stone-400 text-xs">
                  Verificando permisos de administrador...
                </div>
              ) : user && !isStaff ? (
                // P0: sesión válida de Supabase, pero la cuenta no tiene una
                // fila activa en `staff`. Esto es solo un mensaje de UX; la
                // razón real por la que no puede administrar es que ninguna
                // policy RLS reconoce a esta cuenta como staff.
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs leading-relaxed">
                    Tu cuenta ({user.email}) inició sesión correctamente, pero no tiene permisos de administrador en el Portal Comunitario. Si crees que esto es un error, contacta a la Junta de Acción Comunal para que verifique tu acceso.
                  </div>
                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
                    >
                      Cerrar sesión
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <p className="text-stone-300 text-sm leading-relaxed font-medium">
                      INICIA SESIÓN CON TU CUENTA DE ADMINISTRADOR
                    </p>
                  </div>

                  <form onSubmit={handleAuthenticate} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        autoFocus
                        placeholder="tu-correo@dominio.com"
                        value={loginEmail}
                        onChange={(e) => {
                          setLoginEmail(e.target.value);
                          setLoginError(null);
                        }}
                        className={`w-full px-4 py-3 rounded-xl bg-stone-950 border text-stone-100 text-xs focus:outline-none transition-colors ${
                          loginError
                            ? 'border-rose-500/80 focus:border-rose-400'
                            : 'border-stone-800 focus:border-amber-500'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                        Contraseña *
                      </label>
                      <input
                        type="password"
                        required
                        placeholder="Ingresa tu contraseña"
                        value={loginPassword}
                        onChange={(e) => {
                          setLoginPassword(e.target.value);
                          setLoginError(null);
                        }}
                        className={`w-full px-4 py-3 rounded-xl bg-stone-950 border text-stone-100 text-xs focus:outline-none transition-colors ${
                          loginError
                            ? 'border-rose-500/80 focus:border-rose-400'
                            : 'border-stone-800 focus:border-amber-500'
                        }`}
                      />
                      {loginError && (
                        <p className="text-rose-400 text-[11px] mt-2 font-semibold flex items-center gap-1 animate-fadeIn">
                          <span>⚠️ {loginError}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={loginLoading}
                        className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all disabled:opacity-60"
                      >
                        {loginLoading ? 'Ingresando...' : 'Ingresar al Panel'}
                      </button>
                    </div>
                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsRecoveryModalOpen(true);
                          setRecoveryStep('options');
                          setRecoveryInput(loginEmail);
                        }}
                        className="text-stone-400 hover:text-amber-400 text-[11px] underline underline-offset-2 transition-colors"
                      >
                        ¿Olvidó su contraseña?
                      </button>
                    </div>
                  </form>
                </>
              )}
            </>
          ) : (
            <>
              {/* RECOVERY MODALS */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <ModernIcon icon={ShieldCheck} size="lg" withBackground={false} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-stone-100 text-lg">
                    {recoveryStep === 'options' && "Opciones de Seguridad"}
                    {recoveryStep === 'recover' && "Recuperar Contraseña"}
                    {recoveryStep === 'change' && "Modificar Contraseña"}
                    {recoveryStep === 'success' && "¡Operación Exitosa!"}
                  </h3>
                  <p className="text-xs text-amber-400 font-medium">Asistencia para Administradores</p>
                </div>
              </div>

              {recoveryStep === 'options' && (
                <div className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    ¿Qué acción deseas realizar con tu contraseña de Superusuario?
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => setRecoveryStep('recover')}
                      className="w-full p-4 rounded-xl border border-stone-700 hover:border-amber-500/50 bg-stone-950 text-left transition-colors flex items-center gap-3 group"
                    >
                      <div className="p-2 rounded-lg bg-stone-900 text-stone-300 group-hover:text-amber-400">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-stone-200 group-hover:text-amber-400">Olvidé mi contraseña</p>
                        <p className="text-[10px] text-stone-500">Recibir un enlace de recuperación por correo.</p>
                      </div>
                    </button>

                  </div>
                  <div className="pt-2 text-center border-t border-stone-800">
                    <button
                      onClick={() => setIsRecoveryModalOpen(false)}
                      className="text-stone-400 hover:text-stone-200 text-xs transition-colors underline underline-offset-2"
                    >
                      Volver al inicio de sesión
                    </button>
                  </div>
                </div>
              )}

              {recoveryStep === 'recover' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    Ingresa el correo con el que inicias sesión. Te enviaremos un enlace oficial de Supabase para crear una nueva contraseña; nunca se envía la contraseña por correo.
                  </p>
                  
                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="tu-correo@dominio.com"
                      value={recoveryInput}
                      onChange={(e) => setRecoveryInput(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
                    <button
                      type="button"
                      onClick={() => setRecoveryStep('options')}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
                    >
                      Enviar Enlace de Recuperación
                    </button>
                  </div>
                </form>
              )}

              {recoveryStep === 'change' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-4">
                  <p className="text-stone-300 text-xs leading-relaxed font-light">
                    Como ya iniciaste sesión, solo necesitas escribir tu nueva contraseña.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                      Nueva Contraseña *
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Mínimo 6 caracteres"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
                    <button
                      type="button"
                      onClick={() => setIsRecoveryModalOpen(false)}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
                    >
                      Guardar Cambios
                    </button>
                  </div>
                </form>
              )}

              {recoveryStep === 'success' && (
                <div className="space-y-4 text-center">
                  <div className="flex justify-center py-4">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
                  </div>
                  <p className="text-stone-300 text-sm font-medium">
                    Operación realizada correctamente. Si solicitaste cambiar la contraseña, usa la nueva clave para ingresar.
                  </p>
                  <div className="pt-4 border-t border-stone-800">
                    <button
                      type="button"
                      onClick={() => {
                        setIsRecoveryModalOpen(false);
                        setRecoveryStep('options');
                        setRecoveryInput('');
                        setNewPassword('');
                      }}
                      className="w-full px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold transition-all"
                    >
                      Volver e Iniciar Sesión
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </div>,
      document.body
    );
  }

  const pendingComercios = comercios.filter((c) => c.status === 'pending');
  const pendingReservations = reservations.filter((r) => r.status === 'pendiente');
  const pendingPqrs = pqrsList.filter((p) => p.status !== 'Respondida' && p.status !== 'Cerrada');

  // P0: modal de "cambiar mi contraseña" para cuando ya se está autenticado
  // (accesible desde el botón en la barra lateral). Reutiliza el mismo
  // estado (`isRecoveryModalOpen`/`recoveryStep`/`newPassword`) que el flujo
  // de recuperación de la pantalla de login, pero se renderiza por separado
  // porque ese otro modal solo existe dentro del `return` de la pantalla de
  // login (bloque `if (!isAuthenticated)`, ya finalizado en este punto).
  const changePasswordModal = isRecoveryModalOpen && createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-md rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
        <button
          onClick={() => {
            setIsRecoveryModalOpen(false);
            setRecoveryStep('options');
            setNewPassword('');
          }}
          className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
        >
          <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <ModernIcon icon={ShieldCheck} size="lg" withBackground={false} className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-stone-100 text-lg">
              {recoveryStep === 'success' ? '¡Contraseña Actualizada!' : 'Cambiar Contraseña'}
            </h3>
            <p className="text-xs text-amber-400 font-medium">{user?.email}</p>
          </div>
        </div>

        {recoveryStep === 'success' ? (
          <div className="space-y-4 text-center">
            <div className="flex justify-center py-2">
              <CheckCircle2 className="w-14 h-14 text-emerald-500" />
            </div>
            <p className="text-stone-300 text-sm font-medium">Tu contraseña se actualizó correctamente.</p>
            <button
              type="button"
              onClick={() => {
                setIsRecoveryModalOpen(false);
                setRecoveryStep('options');
                setNewPassword('');
              }}
              className="w-full px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold transition-all"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleRecoverySubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-200 mb-1.5">
                Nueva Contraseña *
              </label>
              <input
                type="password"
                required
                autoFocus
                placeholder="Mínimo 6 caracteres"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
            <div className="pt-2 flex justify-end gap-3 border-t border-stone-800/80">
              <button
                type="button"
                onClick={() => setIsRecoveryModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );

  return (
    <>
      {changePasswordModal}
      {createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-stone-950/90 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-6xl h-[92vh] rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl overflow-hidden flex flex-col lg:flex-row text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
        >
          <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"  />
        </button>

        {/* Sidebar / Navigation Bar */}
        <aside className="w-full lg:w-64 bg-stone-950/90 border-b lg:border-b-0 lg:border-r border-stone-800 p-3 sm:p-4 flex flex-col justify-between flex-shrink-0 overflow-x-auto lg:overflow-y-auto">
          <div className="space-y-3 lg:space-y-6">
            <div className="flex items-center justify-between lg:justify-start gap-3 px-1 pt-1">
              <div className="flex items-center gap-2.5">
                <LogoCoatOfArms size="sm" />
                <div>
                  <h3 className="font-serif font-bold text-stone-100 text-sm">Panel JAC 2026</h3>
                  <p className="text-[10px] text-amber-400 font-medium">Villas de Granada</p>
                </div>
              </div>


            </div>

            {/* Navigation Menu - Horizontal Scroll on Mobile/Tablet, Vertical List on Desktop */}
            <nav className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-1 lg:pb-0 scrollbar-none">
              <button
                onClick={() => setActiveTab('overview')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'overview'
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <ModernIcon icon={LayoutDashboard} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                <span>Visión General</span>
              </button>

              {/* SUPERUSER SPECIFIC SITE CONFIG TAB */}
              <button
                onClick={() => setActiveTab('site-config')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-300 ${
                  activeTab === 'site-config' && siteSubTab !== 'contact'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'text-amber-300 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ModernIcon icon={Globe} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                  <span>🎨 Gestión Sitio</span>
                </span>
                <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400 hidden lg:inline-block"  />
              </button>

              {/* DEDICATED SOCIAL MEDIA & CONTACT BUTTON */}
              <button
                onClick={() => {
                  setActiveTab('site-config');
                  setSiteSubTab('contact');
                }}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-300 ${
                  activeTab === 'site-config' && siteSubTab === 'contact'
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'text-amber-400 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ModernIcon icon={Share2} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  <span>🌐 Redes Sociales</span>
                </span>
                <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400 hidden lg:inline-block"  />
              </button>

              <button
                onClick={() => setActiveTab('comercios')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-300 ${
                  activeTab === 'comercios'
                    ? 'bg-emerald-500 text-stone-950 shadow-md shadow-emerald-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                  <span>Comercios</span>
                </span>
                {pendingComercios.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-stone-950">
                    {pendingComercios.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('reservas')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-300 ${
                  activeTab === 'reservas'
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                  <span>Reservas</span>
                </span>
                {pendingReservations.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-stone-950">
                    {pendingReservations.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('pqrs')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-300 ${
                  activeTab === 'pqrs'
                    ? 'bg-purple-500 text-stone-950 shadow-md shadow-purple-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ModernIcon icon={ClipboardList} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                  <span>PQRS</span>
                </span>
                {pendingPqrs.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-400 text-stone-950">
                    {pendingPqrs.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('noticias')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'noticias'
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <ModernIcon icon={Newspaper} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                <span>Noticias</span>
              </button>

              <button
                onClick={() => setActiveTab('transparencia')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'transparencia'
                    ? 'bg-blue-500 text-stone-950 shadow-md shadow-blue-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <ModernIcon icon={ScrollText} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                <span>Transparencia</span>
              </button>


              <button
                onClick={() => setActiveTab('cursos')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'cursos'
                    ? 'bg-blue-500 text-stone-950 shadow-md shadow-blue-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <ModernIcon icon={Award} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"  />
                <span>Cursos</span>
              </button>
              <button
                onClick={() => setActiveTab('galeria')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'galeria'
                    ? 'bg-emerald-500 text-stone-950 shadow-md shadow-emerald-500/20 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <ModernIcon icon={Images} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                <span>Galería Fotos</span>
              </button>

              <button
                onClick={() => setActiveTab('auditoria')}
                className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === 'auditoria'
                    ? 'bg-stone-700 text-stone-100 font-bold'
                    : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100 bg-stone-900/60 lg:bg-transparent'
                }`}
              >
                <ModernIcon icon={History} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                <span>Auditoría</span>
              </button>
            </nav>
          </div>

          <div className="hidden lg:block pt-4 border-t border-stone-800 text-[11px] text-stone-500 space-y-2">
            <div>
              Sesión: {isSuperuser ? 'Superusuario Full' : 'Directivo JAC'}
              {user?.email && <div className="text-stone-600 truncate">{user.email}</div>}
            </div>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsRecoveryModalOpen(true);
                  setRecoveryStep('change');
                }}
                className="text-left text-stone-500 hover:text-amber-400 transition-colors underline underline-offset-2"
              >
                Cambiar mi contraseña
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-left text-stone-500 hover:text-rose-400 transition-colors underline underline-offset-2"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 overflow-y-auto p-3.5 sm:p-6 lg:p-8 space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Panel de Control & Indicadores</h2>
                <p className="text-stone-400 text-xs mt-0.5">Resumen en tiempo real del estado institucional de la comunidad.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  onClick={() => setActiveTab('reservas')}
                  className="p-5 rounded-2xl bg-stone-950 hover:bg-stone-900 border border-stone-800 hover:border-amber-500/50 space-y-2 text-left transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-stone-400 group-hover:text-amber-400 transition-colors">Reservas Salón</span>
                    <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  </div>
                  <p className="text-3xl font-bold font-serif text-stone-100">{reservations.length}</p>
                  <p className="text-[10px] text-amber-300 font-medium">({pendingReservations.length} pendientes)</p>
                </button>

                <button
                  onClick={() => setActiveTab('comercios')}
                  className="p-5 rounded-2xl bg-stone-950 hover:bg-stone-900 border border-stone-800 hover:border-emerald-500/50 space-y-2 text-left transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-stone-400 group-hover:text-emerald-400 transition-colors">Comercios</span>
                    <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                  </div>
                  <p className="text-3xl font-bold font-serif text-stone-100">{comercios.length}</p>
                  <p className="text-[10px] text-emerald-300 font-medium">({pendingComercios.length} por aprobar)</p>
                </button>

                <button
                  onClick={() => setActiveTab('pqrs')}
                  className="p-5 rounded-2xl bg-stone-950 hover:bg-stone-900 border border-stone-800 hover:border-purple-500/50 space-y-2 text-left transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-stone-400 group-hover:text-purple-400 transition-colors">Gestión PQRS</span>
                    <ModernIcon icon={ClipboardList} size="sm" withBackground={false} className="w-4 h-4 text-purple-400"  />
                  </div>
                  <p className="text-3xl font-bold font-serif text-stone-100">{pqrsList.length}</p>
                  <p className="text-[10px] text-purple-300 font-medium">({pendingPqrs.length} activas)</p>
                </button>

                <button
                  onClick={() => setActiveTab('transparencia')}
                  className="p-5 rounded-2xl bg-stone-950 hover:bg-stone-900 border border-stone-800 hover:border-blue-500/50 space-y-2 text-left transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-stone-400 group-hover:text-blue-400 transition-colors">Transparencia</span>
                    <ModernIcon icon={ScrollText} size="sm" withBackground={false} className="w-4 h-4 text-blue-400"  />
                  </div>
                  <p className="text-3xl font-bold font-serif text-stone-100">{documents.length}</p>
                  <p className="text-[10px] text-blue-300 font-medium">Documentos vigentes</p>
                </button>
              </div>

              {/* Quick Modules Shortcuts */}
              <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <h3 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                  <ModernIcon icon={Globe} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  <span>Acceso Rápido a Edición de Módulos</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    onClick={() => {
                      setActiveTab('site-config');
                      setSiteSubTab('contact');
                    }}
                    className="p-3.5 rounded-xl bg-amber-500/20 border border-amber-500/40 hover:bg-amber-500/30 text-left transition-all shadow-md shadow-amber-500/10"
                  >
                    <ModernIcon icon={Share2} size="sm" withBackground={false} className="w-4 h-4 text-amber-400 mb-1"  />
                    <p className="text-xs font-bold text-amber-300">🌐 Redes Sociales & Contacto</p>
                    <p className="text-[10px] text-stone-300">Facebook, TikTok, IG, YT, WhatsApp</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('site-config')}
                    className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={Crown} size="sm" withBackground={false} className="w-4 h-4 text-amber-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">🎨 Gestión Total Sitio</p>
                    <p className="text-[10px] text-stone-400">Inicio, Quiénes Somos, Contacto...</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('comercios')}
                    className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Comercios</p>
                    <p className="text-[10px] text-stone-400">Aprobar, editar o crear negocios</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('reservas')}
                    className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-amber-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Reservas Salón</p>
                    <p className="text-[10px] text-stone-400">Aprobar y modificar horarios</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('pqrs')}
                    className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={ClipboardList} size="sm" withBackground={false} className="w-4 h-4 text-purple-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Gestión PQRS</p>
                    <p className="text-[10px] text-stone-400">Responder solicitudes vecinales</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('noticias')}
                    className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={Newspaper} size="sm" withBackground={false} className="w-4 h-4 text-amber-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Noticias</p>
                    <p className="text-[10px] text-stone-400">Publicar, editar comunicados</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('transparencia')}
                    className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={ScrollText} size="sm" withBackground={false} className="w-4 h-4 text-blue-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Transparencia</p>
                    <p className="text-[10px] text-stone-400">Informes financieros y actas</p>
                  </button>


                  <button
                    onClick={() => setActiveTab('cursos')}
                    className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={Award} size="sm" withBackground={false} className="w-4 h-4 text-blue-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Cursos & Talleres</p>
                    <p className="text-[10px] text-stone-400">Gestionar cursos del salón</p>
                  </button>
                  <button
                    onClick={() => setActiveTab('galeria')}
                    className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-left transition-all"
                  >
                    <ModernIcon icon={Images} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Galería Fotos</p>
                    <p className="text-[10px] text-stone-400">Subir y gestionar fotos</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('auditoria')}
                    className="p-3.5 rounded-xl bg-stone-800/80 border border-stone-700 hover:bg-stone-800 text-left transition-all"
                  >
                    <ModernIcon icon={History} size="sm" withBackground={false} className="w-4 h-4 text-stone-300 mb-1"  />
                    <p className="text-xs font-bold text-stone-100">Registro Auditoría</p>
                    <p className="text-[10px] text-stone-400">Historial de cambios e insumos</p>
                  </button>
                </div>
              </div>

              {/* Superuser Quick Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/10 to-transparent border border-amber-500/30 text-xs text-stone-300 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-amber-300">
                  <ModernIcon icon={Crown} size="md" withBackground={false} className="w-5 h-5 text-amber-400"  />
                  <span>Control Total de Secciones (Superusuario)</span>
                </div>
                <p className="text-stone-300 font-light leading-relaxed">
                  Puedes editar textos e imágenes de <strong>Inicio, Quiénes Somos, Noticias, Servicios, Comercios, Transparencia, Galería, Contacto y Ubicación</strong> usando la pestaña <strong className="text-amber-400">🎨 Gestión Total Sitio</strong> en el menú lateral.
                </p>
              </div>

              {/* Pending Queue Alerts */}
              {(pendingComercios.length > 0 || pendingReservations.length > 0) && (
                <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <ModernIcon icon={AlertCircle} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                    <span>Tareas Pendientes de Aprobación</span>
                  </div>
                  <p className="text-stone-300 font-light">
                    Tienes {pendingComercios.length} comercios solicitando inscripción y {pendingReservations.length} reservas del salón por confirmar. Usa el menú lateral para responderlas.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SITE CONFIGURATION (SUPERUSER CONTROL TOTAL) */}
          {activeTab === 'site-config' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
                    <ModernIcon icon={Crown} size="lg" withBackground={false} className="w-6 h-6 text-amber-400"  />
                    <span>Gestión Total del Sitio Web</span>
                  </h2>
                  <p className="text-stone-400 text-xs mt-0.5">Control directo sobre textos, imágenes, datos e integrantes de las 9 secciones.</p>
                </div>

                {/* Sub-tabs selector */}
                <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-stone-950 border border-stone-800 text-xs">
                  <button
                    onClick={() => setSiteSubTab('home')}
                    className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                      siteSubTab === 'home' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100'
                    }`}
                  >
                    Inicio
                  </button>
                  <button
                    onClick={() => setSiteSubTab('about')}
                    className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                      siteSubTab === 'about' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100'
                    }`}
                  >
                    Quiénes Somos
                  </button>
                  <button
                    onClick={() => setSiteSubTab('services')}
                    className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                      siteSubTab === 'services' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100'
                    }`}
                  >
                    Servicios
                  </button>
                  <button
                    onClick={() => setSiteSubTab('contact')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                      siteSubTab === 'contact'
                        ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20'
                        : 'text-amber-400 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20'
                    }`}
                  >
                    🌐 Redes Sociales & Contacto
                  </button>
                  <button
                    onClick={() => setSiteSubTab('location')}
                    className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                      siteSubTab === 'location' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-100'
                    }`}
                  >
                    Ubicación
                  </button>
                </div>
              </div>

              {/* SITE SUBTAB: HOME */}
              {siteSubTab === 'home' && homeForm && (
                <form onSubmit={handleSaveHome} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                  <h3 className="font-serif font-bold text-stone-100 text-base text-amber-400 flex items-center gap-2">
                    <ModernIcon icon={Globe} size="md" withBackground={false} className="w-5 h-5"  />
                    <span>Sección Inicio (Hero & Banner Principal)</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Insignia Hero (Texto Superior) *</label>
                      <input
                        type="text"
                        required
                        value={homeForm.heroBadge}
                        onChange={(e) => setHomeForm({ ...homeForm, heroBadge: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Título Principal (Hero) *</label>
                      <input
                        type="text"
                        required
                        value={homeForm.heroTitle}
                        onChange={(e) => setHomeForm({ ...homeForm, heroTitle: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-300 font-semibold text-xs mb-1">Subtítulo Destacado *</label>
                    <input
                      type="text"
                      required
                      value={homeForm.heroSubtitle}
                      onChange={(e) => setHomeForm({ ...homeForm, heroSubtitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 font-semibold text-xs mb-1">Lema o Descripción General *</label>
                    <textarea
                      required
                      rows={3}
                      value={homeForm.lema}
                      onChange={(e) => setHomeForm({ ...homeForm, lema: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Estadística Habitantes</label>
                      <input
                        type="text"
                        value={homeForm.statsHabitantes}
                        onChange={(e) => setHomeForm({ ...homeForm, statsHabitantes: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Estadística Años Fundación</label>
                      <input
                        type="text"
                        value={homeForm.statsAnios}
                        onChange={(e) => setHomeForm({ ...homeForm, statsAnios: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Estadística Familias</label>
                      <input
                        type="text"
                        value={homeForm.statsFamilias}
                        onChange={(e) => setHomeForm({ ...homeForm, statsFamilias: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                    >
                      <ModernIcon icon={Save} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                      <span>Guardar Cambios de Inicio</span>
                    </button>
                  </div>
                </form>
              )}

              {/* SITE SUBTAB: ABOUT (MESA DIRECTIVA & INSTITUCIONAL) */}
              {siteSubTab === 'about' && aboutForm && (
                <div className="space-y-6">
                  <form onSubmit={handleSaveAbout} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                    <h3 className="font-serif font-bold text-stone-100 text-base text-amber-400 flex items-center gap-2">
                      <ModernIcon icon={UsersRound} size="md" withBackground={false} className="w-5 h-5"  />
                      <span>Sección Quiénes Somos (Misión, Visión y Personería)</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Título de la Sección *</label>
                        <input
                          type="text"
                          required
                          value={aboutForm.title}
                          onChange={(e) => setAboutForm({ ...aboutForm, title: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Personería Jurídica *</label>
                        <input
                          type="text"
                          required
                          value={aboutForm.personeriaJuridica}
                          onChange={(e) => setAboutForm({ ...aboutForm, personeriaJuridica: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-stone-300 font-semibold text-xs mb-1">Misión Institucional *</label>
                      <textarea
                        required
                        rows={3}
                        value={aboutForm.mision}
                        onChange={(e) => setAboutForm({ ...aboutForm, mision: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-300 font-semibold text-xs mb-1">Visión Institucional *</label>
                      <textarea
                        required
                        rows={3}
                        value={aboutForm.vision}
                        onChange={(e) => setAboutForm({ ...aboutForm, vision: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5"
                      >
                        <ModernIcon icon={Save} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                        <span>Guardar Textos Institucionales</span>
                      </button>
                    </div>
                  </form>

                  {/* Mesa Directiva Management */}
                  <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                        <ModernIcon icon={UsersRound} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                        <span>Gestión de Integrantes de la Mesa Directiva</span>
                      </h4>

                      <button
                        onClick={() => {
                          setEditingMember({
                            id: '',
                            name: '',
                            role: 'Presidente / Dignatario',
                            email: '',
                            phone: '',
                            photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
                            bio: ''
                          });
                          setIsNewMemberModal(true);
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs flex items-center gap-1"
                      >
                        <ModernIcon icon={Plus} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                        <span>Agregar Integrante</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {aboutForm.directivaMembers.map((member) => (
                        <div
                          key={member.id}
                          className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex items-start gap-3 justify-between"
                        >
                          <img
                            src={member.photoUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'}
                            alt={member.name}
                            className="w-12 h-12 rounded-xl object-cover border border-stone-700 flex-shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 space-y-1 text-xs">
                            <span className="text-[10px] font-bold text-amber-400 uppercase">{member.role}</span>
                            <h5 className="font-bold text-stone-100">{member.name}</h5>
                            <p className="text-stone-400 text-[11px] font-light line-clamp-2">{member.bio}</p>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => {
                                setEditingMember(member);
                                setIsNewMemberModal(false);
                              }}
                              className="p-1.5 rounded-lg bg-stone-800 text-stone-300 hover:text-amber-400"
                            >
                              <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                            </button>
                            <button
                              onClick={() => handleDeleteMember(member.id)}
                              className="p-1.5 rounded-lg bg-stone-800 text-rose-400 hover:bg-rose-500/20"
                            >
                              <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SITE SUBTAB: SERVICES */}
              {siteSubTab === 'services' && servicesForm && (
                <form onSubmit={handleSaveServices} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                  <h3 className="font-serif font-bold text-stone-100 text-base text-amber-400 flex items-center gap-2">
                    <ModernIcon icon={CalendarCheck} size="md" withBackground={false} className="w-5 h-5"  />
                    <span>Sección Servicios & Tarifas del Salón Comunal</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Título de la Sección *</label>
                      <input
                        type="text"
                        required
                        value={servicesForm.title}
                        onChange={(e) => setServicesForm({ ...servicesForm, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Dirección del Salón *</label>
                      <input
                        type="text"
                        required
                        value={servicesForm.salonAddress}
                        onChange={(e) => setServicesForm({ ...servicesForm, salonAddress: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Capacidad Máxima *</label>
                      <input
                        type="text"
                        required
                        value={servicesForm.salonCapacity}
                        onChange={(e) => setServicesForm({ ...servicesForm, salonCapacity: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Tarifa por Hora *</label>
                      <input
                        type="text"
                        required
                        value={servicesForm.salonHourlyRate}
                        onChange={(e) => setServicesForm({ ...servicesForm, salonHourlyRate: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Depósito de Garantía *</label>
                      <input
                        type="text"
                        required
                        value={servicesForm.salonDeposit}
                        onChange={(e) => setServicesForm({ ...servicesForm, salonDeposit: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5"
                    >
                      <ModernIcon icon={Save} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                      <span>Guardar Ajustes de Servicios</span>
                    </button>
                  </div>
                </form>
              )}

              {/* SITE SUBTAB: CONTACT */}
              {siteSubTab === 'contact' && contactForm && (
                <form onSubmit={handleSaveContact} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-5">
                  <div className="border-b border-stone-800 pb-3">
                    <h3 className="font-serif font-bold text-stone-100 text-base text-amber-400 flex items-center gap-2">
                      <ModernIcon icon={Phone} size="md" withBackground={false} className="w-5 h-5"  />
                      <span>Configuración de Canales de Contacto & Redes Sociales</span>
                    </h3>
                    <p className="text-stone-400 text-xs mt-0.5">
                      Configura los números telefónicos de redirección, WhatsApp y perfiles de redes sociales que se muestran en la plataforma.
                    </p>
                  </div>

                  {/* Section 1: Phone & WhatsApp Redirects */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span>📞 Teléfonos & Redirección Inmediata</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">
                          Línea Telefónica Directa (Redirección Llamadas) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="+57 313 3714155"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:border-amber-500"
                        />
                        <span className="text-[10px] text-stone-400 mt-1 block">Número para llamadas directas (link tel:)</span>
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">
                          Número o Enlace WhatsApp de Atención *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="+57 313 3714155 o wa.me/..."
                          value={contactForm.whatsappNumber || ''}
                          onChange={(e) => setContactForm({ ...contactForm, whatsappNumber: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:border-emerald-500"
                        />
                        <span className="text-[10px] text-stone-400 mt-1 block">Se usa para redirección automática al chat de WhatsApp</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Social Media Networks */}
                  <div className="space-y-3 pt-2 border-t border-stone-800/80">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span>🌐 Cuentas & Enlaces de Redes Sociales</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">
                          Facebook (URL o Nombre de Usuario)
                        </label>
                        <input
                          type="text"
                          placeholder="https://facebook.com/JACVillasDeGranada"
                          value={contactForm.facebookUrl || ''}
                          onChange={(e) => setContactForm({ ...contactForm, facebookUrl: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">
                          TikTok (URL o @usuario)
                        </label>
                        <input
                          type="text"
                          placeholder="https://tiktok.com/@jacvillasdegranada"
                          value={contactForm.tiktokUrl || ''}
                          onChange={(e) => setContactForm({ ...contactForm, tiktokUrl: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:border-stone-400"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">
                          Instagram (URL o @usuario)
                        </label>
                        <input
                          type="text"
                          placeholder="https://instagram.com/jacvillasdegranada"
                          value={contactForm.instagramUrl || ''}
                          onChange={(e) => setContactForm({ ...contactForm, instagramUrl: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:border-rose-500"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">
                          YouTube (URL o Canal)
                        </label>
                        <input
                          type="text"
                          placeholder="https://youtube.com/@JACVillasDeGranada"
                          value={contactForm.youtubeUrl || ''}
                          onChange={(e) => setContactForm({ ...contactForm, youtubeUrl: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:border-red-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Email, Address, Schedule */}
                  <div className="space-y-3 pt-2 border-t border-stone-800/80">
                    <h4 className="text-xs font-bold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
                      <span>🏛️ Datos Generales & Atención</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Correo Electrónico JAC *</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Línea de Emergencia / CAI *</label>
                        <input
                          type="text"
                          required
                          value={contactForm.emergencyPhone}
                          onChange={(e) => setContactForm({ ...contactForm, emergencyPhone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-stone-300 font-semibold text-xs mb-1">Dirección Física Salón Comunal *</label>
                      <input
                        type="text"
                        required
                        value={contactForm.address}
                        onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-300 font-semibold text-xs mb-1">Horarios de Atención Presencial *</label>
                      <textarea
                        required
                        rows={2}
                        value={contactForm.schedule}
                        onChange={(e) => setContactForm({ ...contactForm, schedule: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition-all"
                    >
                      <ModernIcon icon={Save} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                      <span>Guardar Canales & Redes Sociales</span>
                    </button>
                  </div>
                </form>
              )}

              {/* SITE SUBTAB: LOCATION */}
              {siteSubTab === 'location' && locationForm && (
                <form onSubmit={handleSaveLocation} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                  <h3 className="font-serif font-bold text-stone-100 text-base text-amber-400 flex items-center gap-2">
                    <ModernIcon icon={MapPinned} size="md" withBackground={false} className="w-5 h-5"  />
                    <span>Sección Ubicación & Mapa de Google</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Coordenadas GPS *</label>
                      <input
                        type="text"
                        required
                        value={locationForm.coordinates}
                        onChange={(e) => setLocationForm({ ...locationForm, coordinates: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Enlace Mapa Google *</label>
                      <input
                        type="text"
                        required
                        value={locationForm.googleMapsUrl}
                        onChange={(e) => setLocationForm({ ...locationForm, googleMapsUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Límite Norte</label>
                      <input
                        type="text"
                        value={locationForm.limitsNorth}
                        onChange={(e) => setLocationForm({ ...locationForm, limitsNorth: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Límite Sur</label>
                      <input
                        type="text"
                        value={locationForm.limitsSouth}
                        onChange={(e) => setLocationForm({ ...locationForm, limitsSouth: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Límite Oriente</label>
                      <input
                        type="text"
                        value={locationForm.limitsEast}
                        onChange={(e) => setLocationForm({ ...locationForm, limitsEast: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Límite Occidente</label>
                      <input
                        type="text"
                        value={locationForm.limitsWest}
                        onChange={(e) => setLocationForm({ ...locationForm, limitsWest: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-[11px]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5"
                    >
                      <ModernIcon icon={Save} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                      <span>Guardar Datos de Ubicación</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: COMERCIOS MODERATION & MANAGEMENT */}
          {activeTab === 'comercios' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Gestión de Comercios del Barrio</h2>
                <p className="text-stone-400 text-xs mt-0.5">Aprueba solicitudes, edita información de negocios o elimínalos.</p>
              </div>

              {comercios.length === 0 ? (
                <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 text-center text-xs text-stone-400">
                  No hay comercios registrados en la plataforma.
                </div>
              ) : (
                <div className="space-y-4">
                  {comercios.map((com) => (
                    <div
                      key={com.id}
                      className="p-5 rounded-2xl bg-stone-950 border border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={com.imageUrl || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80'}
                          alt={com.name}
                          className="w-14 h-14 rounded-xl object-cover border border-stone-800 flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full">
                              {com.category}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              com.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' :
                              com.status === 'pending' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                            }`}>
                              {com.status === 'approved' ? 'Aprobado' : com.status === 'pending' ? 'Pendiente' : 'Rechazado'}
                            </span>
                          </div>
                          <h4 className="font-bold text-stone-100 text-base">{com.name}</h4>
                          <p className="text-xs text-stone-400 font-light">{com.description}</p>
                          <p className="text-[11px] text-stone-500">
                            Teléfono: {com.phone} | Dirección: {com.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {com.status === 'pending' && (
                          <>
                            <button
                              onClick={() => onApproveComercio(com.id)}
                              className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold flex items-center gap-1 transition-colors"
                            >
                              <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                              <span>Aprobar</span>
                            </button>
                            <button
                              onClick={() => onRejectComercio(com.id)}
                              className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-stone-950 text-xs font-semibold flex items-center gap-1 transition-colors"
                            >
                              <ModernIcon icon={XCircle} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                              <span>Rechazar</span>
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => { setComercioEditError(null); setEditingComercio(com); }}
                          className="px-3 py-2 rounded-xl bg-stone-800 text-stone-300 hover:text-amber-400 text-xs font-semibold flex items-center gap-1"
                        >
                          <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                          <span>Editar</span>
                        </button>

                        {onDeleteComercio && (
                          <button
                            onClick={() => {
                              requestDeleteConfirmation({
                                title: '¿Eliminar Comercio / Emprendimiento?',
                                description: `¿Estás seguro de que deseas eliminar permanentemente a "${com.name}" (${com.ownerName}) del directorio comunal?`,
                                itemType: 'Comercio',
                                itemName: com.name,
                                onConfirm: () => onDeleteComercio(com.id)
                              });
                            }}
                            className="p-2 rounded-xl bg-stone-800 hover:bg-rose-500/20 text-rose-400"
                            title="Eliminar comercio"
                          >
                            <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: RESERVATIONS APPROVAL */}
          {activeTab === 'reservas' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Solicitudes de Reserva de Salón</h2>
                <p className="text-stone-400 text-xs mt-0.5">Confirma o rechaza reservas según la validación del comprobante.</p>
              </div>

              {reservations.length === 0 ? (
                <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 text-center text-xs text-stone-400">
                  No hay solicitudes de reserva registradas.
                </div>
              ) : (
                <div className="space-y-4">
                  {reservations.map((res) => (
                    <div
                      key={res.id}
                      className="p-5 rounded-2xl bg-stone-950 border border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full">
                            {res.radicateCode}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            res.status === 'confirmada' ? 'bg-emerald-500/20 text-emerald-400' :
                            res.status === 'pendiente' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {res.status.toUpperCase()}
                          </span>
                        </div>
                        <h4 className="font-bold text-stone-100 text-base">{res.applicantName} ({res.houseOrApartment})</h4>
                        <p className="text-xs text-amber-300 font-semibold">
                          Fecha: {res.date} | Horario: {res.timeRange}
                        </p>
                        <p className="text-[11px] text-stone-400">
                          Evento: {res.eventType} | Asistentes: {res.attendeesCount} | Tel: {res.applicantPhone}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {res.status === 'pendiente' && (
                          <>
                            <button
                              onClick={() => onApproveReservation(res.id)}
                              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
                            >
                              <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                              <span>Aprobar Reserva</span>
                            </button>

                            <button
                              onClick={() => onRejectReservation(res.id)}
                              className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-stone-950 border border-rose-500/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                            >
                              <ModernIcon icon={XCircle} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                              <span>Rechazar</span>
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => { setReservationEditError(null); setEditingReservation(res); }}
                          className="px-3 py-2 rounded-xl bg-stone-800 text-stone-300 hover:text-amber-400 text-xs font-semibold flex items-center gap-1"
                        >
                          <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                          <span>Editar</span>
                        </button>

                        {onDeleteReservation && (
                          <button
                            onClick={() => {
                              requestDeleteConfirmation({
                                title: '¿Eliminar Reserva del Salón Comunal?',
                                description: `¿Estás seguro de que deseas eliminar la reserva de "${res.applicantName}" para la fecha ${res.eventDate}?`,
                                itemType: 'Reserva',
                                itemName: `${res.applicantName} - ${res.eventDate}`,
                                onConfirm: () => onDeleteReservation(res.id)
                              });
                            }}
                            className="p-2 rounded-xl bg-stone-800 hover:bg-rose-500/20 text-rose-400"
                            title="Eliminar reserva"
                          >
                            <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: PQRS MANAGER */}
          {activeTab === 'pqrs' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Gestión de PQRS</h2>
                <p className="text-stone-400 text-xs mt-0.5">Responde a solicitudes e ingresa actualizaciones oficiales de estado.</p>
              </div>

              <div className="space-y-4">
                {pqrsList.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30">
                          <span className="text-[9px] font-bold text-purple-400 uppercase">Radicado:</span>
                          <span className="text-[10px] font-mono font-bold text-purple-100">
                            {item.radicateCode}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-stone-300 bg-stone-900 px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-amber-300">{item.status}</span>
                    </div>

                    <div>
                      <h4 className="font-bold text-stone-100 text-sm">{item.subject}</h4>
                      <p className="text-xs text-stone-400 font-light mt-1">{item.description}</p>
                      <p className="text-[11px] text-stone-500 mt-1">
                        Solicitante: {item.applicantName} ({item.addressOrUnit}) - {item.applicantPhone}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-stone-900">
                      <div className="flex items-center gap-2">
                        {!item.response && (
                          <button
                            onClick={() => setSelectedPqrsId(item.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-stone-950 text-xs font-bold transition-colors"
                          >
                            Redactar Respuesta Oficial
                          </button>
                        )}
                        <button
                          onClick={() => setEditingPqrs(item)}
                          className="px-3 py-1.5 rounded-xl bg-stone-800 text-stone-300 hover:text-amber-400 text-xs font-semibold flex items-center gap-1"
                        >
                          <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                          <span>Editar</span>
                        </button>
                      </div>

                      {onDeletePqrs && (
                        <button
                          onClick={() => {
                            requestDeleteConfirmation({
                              title: '¿Eliminar Solicitud PQRS?',
                              description: `¿Estás seguro de que deseas eliminar el radicado ${item.radicateCode} ("${item.subject}") de ${item.applicantName}?`,
                              itemType: 'PQRS',
                              itemName: `${item.radicateCode} - ${item.subject}`,
                              onConfirm: () => onDeletePqrs(item.id)
                            });
                          }}
                          className="p-1.5 rounded-xl bg-stone-800 hover:bg-rose-500/20 text-rose-400"
                          title="Eliminar PQRS"
                        >
                          <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                        </button>
                      )}
                    </div>

                    {/* Respond Inline Form */}
                    {selectedPqrsId === item.id && (
                      <form onSubmit={handlePqrsResponseSubmit} className="p-4 rounded-2xl bg-stone-900 border border-purple-500/40 space-y-3">
                        <h5 className="font-serif font-bold text-stone-100 text-xs">Responder a {item.radicateCode}</h5>
                        
                        <div>
                          <label className="block text-[11px] text-stone-300 mb-1">Nuevo Estado:</label>
                          <select
                            value={pqrsStatusInput}
                            onChange={(e) => setPqrsStatusInput(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                          >
                            <option value="En revisión">En revisión</option>
                            <option value="En proceso">En proceso</option>
                            <option value="Respondida">Respondida</option>
                            <option value="Cerrada">Cerrada</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] text-stone-300 mb-1">Texto de la Respuesta:</label>
                          <textarea
                            required
                            rows={3}
                            value={pqrsReplyText}
                            onChange={(e) => setPqrsReplyText(e.target.value)}
                            placeholder="Escribe la respuesta oficial que verá el residente..."
                            className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                          />
                        </div>

                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedPqrsId(null)}
                            className="px-3 py-1.5 rounded-xl bg-stone-800 text-stone-300 text-xs"
                          >
                            Cancelar
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-1.5 rounded-xl bg-purple-500 text-stone-950 text-xs font-bold"
                          >
                            Guardar Respuesta
                          </button>
                        </div>
                      </form>
                    )}

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: NOTICIAS MANAGER */}
          {activeTab === 'noticias' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Noticias y Comunicados Oficiales</h2>
                <p className="text-stone-400 text-xs mt-0.5">Publica nuevas noticias o administra/elimina las existentes.</p>
              </div>

              {/* Form Create News */}
              <form onSubmit={handleNewsSubmit} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <h3 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                  <ModernIcon icon={Plus} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  <span>Publicar Nueva Noticia</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-stone-300 mb-1">Título de la Noticia *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Mantenimiento de luminarias en la Calle 78"
                      value={newsTitle}
                      onChange={(e) => setNewsTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-stone-300 mb-1">Categoría *</label>
                    <select
                      value={newsCategory}
                      onChange={(e) => setNewsCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    >
                      <option value="Junta Comunal">Junta Comunal</option>
                      <option value="Mantenimiento">Mantenimiento</option>
                      <option value="Eventos">Eventos</option>
                      <option value="Seguridad">Seguridad</option>
                      <option value="Proyectos">Proyectos</option>
                    </select>
                  </div>
                </div>

                <FileUploadInput
                  label="Fotografía / Imagen Destacada de la Noticia"
                  value={newsImageUrl}
                  onChange={setNewsImageUrl}
                  fileType="image"
                  helpText="Puedes subir una foto directamente desde tu celular o PC, o bien pegar una URL web"
                />

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Resumen Corto (Excerpt) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Breve descripción de 1 o 2 frases..."
                    value={newsExcerpt}
                    onChange={(e) => setNewsExcerpt(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Contenido Completo *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Redacta todo el contenido oficial del comunicado..."
                    value={newsContent}
                    onChange={(e) => setNewsContent(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs"
                  >
                    Publicar Noticia
                  </button>
                </div>
              </form>

              {/* News List to Edit/Delete */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-stone-100 text-sm">Noticias Publicadas Actuales</h4>
                {newsList.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1 text-xs">
                      <span className="text-[10px] font-bold text-amber-400 uppercase">{item.category} • {item.date}</span>
                      <h5 className="font-bold text-stone-100">{item.title}</h5>
                      <p className="text-stone-400 text-[11px] font-light">{item.excerpt}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingNews(item)}
                        className="px-3 py-1.5 rounded-xl bg-stone-800 text-stone-300 hover:text-amber-400 text-xs flex items-center gap-1"
                      >
                        <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                        <span>Editar</span>
                      </button>

                      {onDeleteNews && (
                        <button
                          onClick={() => {
                            requestDeleteConfirmation({
                              title: '¿Eliminar Noticia / Comunicado?',
                              description: `¿Estás seguro de que deseas eliminar permanentemente la noticia "${item.title}"?`,
                              itemType: 'Noticia',
                              itemName: item.title,
                              onConfirm: () => onDeleteNews(item.id)
                            });
                          }}
                          className="p-2 rounded-xl bg-stone-800 hover:bg-rose-500/20 text-rose-400"
                          title="Eliminar noticia"
                        >
                          <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: TRANSPARENCIA MANAGER */}
          {activeTab === 'transparencia' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Documentos de Transparencia</h2>
                <p className="text-stone-400 text-xs mt-0.5">Sube o edita informes de cuentas, estados financieros y actas públicas.</p>
              </div>

              {/* Create Document Form */}
              <form onSubmit={handleDocSubmit} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <h3 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                  <ModernIcon icon={Plus} size="sm" withBackground={false} className="w-4 h-4 text-blue-400"  />
                  <span>Publicar Nuevo Documento</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-stone-300 mb-1">Título del Documento *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Estado Financiero Q2 2026"
                      value={docTitle}
                      onChange={(e) => setDocTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-stone-300 mb-1">Categoría *</label>
                    <select
                      value={docCategory}
                      onChange={(e) => setDocCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    >
                      <option value="Informe Financiero">Informe Financiero</option>
                      <option value="Acta">Acta</option>
                      <option value="Estatuto">Estatuto</option>
                      <option value="Presupuesto">Presupuesto</option>
                      <option value="Contrato">Contrato</option>
                      <option value="Circular">Circular</option>
                      <option value="Reglamento">Reglamento</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs text-stone-300 mb-1">Descripción Breve</label>
                    <textarea
                      placeholder="Resumen de qué trata el documento..."
                      value={docDescription}
                      onChange={(e) => setDocDescription(e.target.value)}
                      rows={2}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs resize-none"
                    />
                  </div>
                </div>

                <FileUploadInput
                  label="Archivo o Documento Oficial (PDF, DOC, Imagen)"
                  value={docFileUrl}
                  onChange={setDocFileUrl}
                  onFileNameChange={setOriginalFileName}
                  onFileTypeChange={setFileType}
                  fileType="document"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,image/*"
                  helpText="Sube directamente un archivo PDF o documento de tu PC/Celular, o bien escribe una URL de Google Drive"
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isUploadingDrive}
                    className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all ${
                      isUploadingDrive 
                        ? 'bg-stone-700 text-stone-400 cursor-not-allowed' 
                        : 'bg-blue-500 hover:bg-blue-400 text-stone-950'
                    }`}
                  >
                    {isUploadingDrive ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 animate-spin" />
                        Subiendo a Drive...
                      </span>
                    ) : (
                      'Publicar Documento'
                    )}
                  </button>
                </div>
              </form>

              {/* Documents List */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-stone-100 text-sm">Documentos Vigentes</h4>
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1 text-xs">
                      <span className="text-[10px] font-bold text-blue-400 uppercase">{doc.category} • {doc.date}</span>
                      <h5 className="font-bold text-stone-100">{doc.title}</h5>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingDocument(doc)}
                        className="px-3 py-1.5 rounded-xl bg-stone-800 text-stone-300 hover:text-amber-400 text-xs font-semibold flex items-center gap-1"
                      >
                        <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                        <span>Editar</span>
                      </button>

                      {onDeleteDocument && (
                        <button
                          onClick={() => {
                            requestDeleteConfirmation({
                              title: '¿Eliminar Documento de Transparencia?',
                              description: `¿Estás seguro de que deseas eliminar permanentemente el documento "${doc.title}" (${doc.category})?`,
                              itemType: 'Documento',
                              itemName: doc.title,
                              onConfirm: () => onDeleteDocument(doc.id)
                            });
                          }}
                          className="p-2 rounded-xl bg-stone-800 hover:bg-rose-500/20 text-rose-400"
                          title="Eliminar documento"
                        >
                          <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"  />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: GALERIA MANAGER */}

          {activeTab === 'cursos' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Gestión de Cursos</h2>
                <p className="text-stone-400 text-xs mt-0.5">Administra los cursos y actividades del salón comunal.</p>
              </div>

              {/* Create/Edit Course Form */}
              <form onSubmit={handleCourseSubmit} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                    <ModernIcon icon={editingCourse ? Edit3 : Plus} size="sm" withBackground={false} className="w-4 h-4 text-blue-400" />
                    <span>{editingCourse ? 'Editar Curso' : 'Agregar Nuevo Curso'}</span>
                  </h3>
                  {editingCourse && (
                    <button
                      type="button"
                      onClick={() => setEditingCourse(null)}
                      className="text-xs text-stone-400 hover:text-stone-300"
                    >
                      Cancelar edición
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Nombre del Curso</label>
                    <input
                      name="name"
                      required
                      defaultValue={editingCourse?.name}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. Taekwondo"
                    />
                  </div>
                  <div className="sm:col-span-2 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Fecha de Inicio</label>
                      <input
                        type="date"
                        name="startDate"
                        required
                        defaultValue={editingCourse?.startDate || new Date().toISOString().split('T')[0]}
                        className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Fecha de Fin</label>
                      <input
                        type="date"
                        name="endDate"
                        required
                        defaultValue={editingCourse?.endDate || ''}
                        className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Horario del Curso</label>
                    <div className="space-y-3">
                      {courseScheduleBlocks.map((block, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-stone-800 bg-stone-900/50 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-blue-400 font-semibold">Horario {idx + 1}</span>
                            {courseScheduleBlocks.length > 1 && (
                              <button
                                type="button"
                                onClick={() => setCourseScheduleBlocks(courseScheduleBlocks.filter((_, i) => i !== idx))}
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
                                      const newBlocks = [...courseScheduleBlocks];
                                      newBlocks[idx] = { ...block, days: newDays };
                                      setCourseScheduleBlocks(newBlocks);
                                    }}
                                    className={`px-2 py-1 text-[10px] font-medium rounded-lg border transition-colors ${
                                      isSelected 
                                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/40' 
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
                              <label className="block text-[10px] text-stone-500 mb-1 uppercase tracking-wider">Inicio</label>
                              <input 
                                type="time" 
                                value={block.openTime}
                                onChange={e => {
                                  const newBlocks = [...courseScheduleBlocks];
                                  newBlocks[idx].openTime = e.target.value;
                                  setCourseScheduleBlocks(newBlocks);
                                }}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-200 text-xs focus:border-blue-500 outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-stone-500 mb-1 uppercase tracking-wider">Fin</label>
                              <input 
                                type="time" 
                                value={block.closeTime}
                                onChange={e => {
                                  const newBlocks = [...courseScheduleBlocks];
                                  newBlocks[idx].closeTime = e.target.value;
                                  setCourseScheduleBlocks(newBlocks);
                                }}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-200 text-xs focus:border-blue-500 outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      <button
                        type="button"
                        onClick={() => setCourseScheduleBlocks([...courseScheduleBlocks, { days: [], openTime: '18:00', closeTime: '20:00' }])}
                        className="text-xs text-blue-400 font-medium flex items-center gap-1 hover:text-blue-300 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Agregar otro horario
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Tarifa / Costo</label>
                    <input
                      name="rate"
                      required
                      defaultValue={editingCourse?.rate}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. $40.000 / mes"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Teléfono o WhatsApp</label>
                    <input
                      name="contactNumber"
                      required
                      defaultValue={editingCourse?.contactNumber}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors"
                      placeholder="Ej. +57 312 345 6789"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Descripción</label>
                    <textarea
                      name="description"
                      required
                      defaultValue={editingCourse?.description}
                      rows={2}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-blue-500/50 outline-none transition-colors resize-none"
                      placeholder="Descripción detallada del curso..."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <FileUploadInput
                      label="Fotografía / Imagen del Curso"
                      value={courseImageUrl}
                      onChange={setCourseImageUrl}
                      fileType="image"
                      helpText="Sube una foto desde tu celular o computador, o pega una URL web"
                    />
                  </div>

                  <div className="sm:col-span-2 flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="isActive"
                      id="isActiveCourse"
                      defaultChecked={editingCourse ? editingCourse.isActive : true}
                      className="w-4 h-4 rounded border-stone-800 text-blue-500 focus:ring-blue-500 bg-stone-900"
                    />
                    <label htmlFor="isActiveCourse" className="text-xs text-stone-300">
                      Curso activo (Visible en la página de inicio)
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-stone-950 font-bold text-xs rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2"
                  >
                    <ModernIcon icon={Save} size="sm" withBackground={false} className="w-4 h-4" />
                    <span>{editingCourse ? 'Guardar Cambios' : 'Publicar Curso'}</span>
                  </button>
                </div>
              </form>

              {/* Courses List */}
              <div className="space-y-4">
                {coursesList.map((course) => (
                  <div key={course.id} className="p-4 rounded-2xl bg-stone-900/60 border border-stone-800/80 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`w-2 h-2 rounded-full ${course.isActive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        <h4 className="font-bold text-stone-100 text-sm">{course.name}</h4>
                        <span className="text-[10px] font-bold text-stone-500 bg-stone-900 px-2 py-0.5 rounded-full border border-stone-800">
                          {course.rate}
                        </span>
                      </div>
                      <p className="text-stone-400 text-xs mb-1">{course.schedule} • {course.contactNumber}</p>
                      <p className="text-stone-500 text-xs line-clamp-1">{course.description}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          if (onEditCourse) {
                            onEditCourse({ ...course, isActive: !course.isActive });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${course.isActive ? 'text-amber-400 border-amber-500/30 hover:bg-amber-500/10' : 'text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10'}`}
                      >
                        {course.isActive ? 'Desactivar' : 'Activar'}
                      </button>
                      <button
                        onClick={() => setEditingCourse(course)}
                        className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
                        title="Editar"
                      >
                        <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-4 h-4" />
                      </button>
                      {onDeleteCourse && (
                        <button
                          onClick={() => {
                            requestDeleteConfirmation({
                              title: '¿Eliminar Curso / Taller Comunal?',
                              description: `¿Estás seguro de que deseas eliminar permanentemente el curso "${course.name}"?`,
                              itemType: 'Curso',
                              itemName: course.name,
                              onConfirm: () => onDeleteCourse(course.id)
                            });
                          }}
                          className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400 transition-colors"
                          title="Eliminar curso"
                        >
                          <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {coursesList.length === 0 && (
                  <div className="text-center py-8 bg-stone-900/40 rounded-2xl border border-stone-800 border-dashed">
                    <p className="text-stone-500 text-xs">No hay cursos registrados.</p>
                  </div>
                )}
              </div>
            </div>
          )}
          {activeTab === 'galeria' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100">Galería de Fotografías Comunitarias</h2>
                <p className="text-stone-400 text-xs mt-0.5">Agrega fotos de eventos, obras e integración vecinal.</p>
              </div>

              {/* Create Gallery Form */}
              <form onSubmit={handleGallerySubmit} className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <h3 className="font-serif font-bold text-stone-100 text-sm flex items-center gap-2">
                  <ModernIcon icon={Plus} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                  <span>Sugerir / Agregar Foto</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-stone-300 mb-1">Título de la Fotografía *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Jornada de Reforestación Parque Principal"
                      value={galTitle}
                      onChange={(e) => setGalTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-stone-300 mb-1">Categoría *</label>
                    <select
                      value={galCategory}
                      onChange={(e) => setGalCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                    >
                      <option value="Eventos">Eventos</option>
                      <option value="Obras e Infraestructura">Obras e Infraestructura</option>
                      <option value="Deportes">Deportes</option>
                      <option value="Cultura">Cultura</option>
                      <option value="Asambleas">Asambleas</option>
                    </select>
                  </div>
                </div>

                <FileUploadInput
                  label="Fotografía para la Galería *"
                  value={galImageUrl}
                  onChange={setGalImageUrl}
                  required
                  fileType="image"
                  helpText="Sube la foto directamente desde tu celular o computador, o pega una URL de imagen"
                />

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Descripción Breve</label>
                  <input
                    type="text"
                    placeholder="Detalles del evento o actividad..."
                    value={galDescription}
                    onChange={(e) => setGalDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs"
                  >
                    Agregar a Galería
                  </button>
                </div>
              </form>

              {/* Gallery Items Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {galleryItems.map((img) => (
                  <div key={img.id} className="relative rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 group">
                    <img src={img.imageUrl} alt={img.title} className="w-full h-32 object-cover" referrerPolicy="no-referrer" />
                    <div className="p-3">
                      <span className="text-[9px] font-bold text-amber-400 uppercase">{img.category}</span>
                      <h5 className="font-bold text-stone-100 text-xs truncate">{img.title}</h5>
                    </div>

                    <div className="absolute top-2 right-2 flex items-center gap-1">
                      <button
                        onClick={() => setEditingGallery(img)}
                        className="p-1.5 rounded-lg bg-stone-950/80 text-stone-300 hover:text-amber-400"
                        title="Editar foto"
                      >
                        <ModernIcon icon={Edit3} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                      </button>

                      {onDeleteGalleryItem && (
                        <button
                          onClick={() => {
                            requestDeleteConfirmation({
                              title: '¿Eliminar Foto de la Galería?',
                              description: `¿Estás seguro de que deseas eliminar permanentemente la foto "${img.title}" (${img.category})?`,
                              itemType: 'Fotografía',
                              itemName: img.title,
                              onConfirm: () => onDeleteGalleryItem(img.id)
                            });
                          }}
                          className="p-1.5 rounded-lg bg-stone-950/80 text-rose-400 hover:bg-rose-500 hover:text-white"
                          title="Eliminar foto"
                        >
                          <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: AUDIT TRAIL LOGS */}
          {activeTab === 'auditoria' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-stone-100">Registro de Auditoría & Acciones</h2>
                  <p className="text-stone-400 text-xs mt-0.5">Historial inmutable de cambios administrativos en la plataforma.</p>
                </div>

                {onClearAuditLogs && auditLogs.length > 0 && (
                  <button
                    onClick={() => {
                      requestDeleteConfirmation({
                        title: '¿Limpiar Historial de Auditoría?',
                        description: 'Esta acción borrará todo el registro de actividades y cambios administrativos realizados hasta el momento. ¿Deseas continuar?',
                        itemType: 'Auditoría',
                        itemName: `${auditLogs.length} registros`,
                        onConfirm: () => onClearAuditLogs()
                      });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-rose-500/20 text-stone-300 hover:text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                    <span>Limpiar Historial</span>
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-4 rounded-2xl bg-stone-950 border border-stone-800 flex items-center justify-between text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-amber-300">{log.action}</span>
                        <span className="text-stone-400">• Módulo: {log.module}</span>
                      </div>
                      <p className="text-stone-300 font-light">{log.details}</p>
                      <p className="text-[10px] text-stone-500">Por: {log.user}</p>
                    </div>

                    <span className="text-[11px] font-mono text-stone-500">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>

      </div>

      {/* --- EDITING MODAL FOR DIRECTIVA MEMBER --- */}
      {editingMember && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fadeIn">
          <form onSubmit={handleSaveMember} className="w-full max-w-md p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 text-left">
            <h4 className="font-serif font-bold text-stone-100 text-base">
              {isNewMemberModal ? 'Agregar Dignatario' : 'Editar Dignatario de la Directiva'}
            </h4>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Nombre Completo *</label>
              <input
                type="text"
                required
                value={editingMember.name}
                onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Cargo / Rol en la Junta *</label>
              <input
                type="text"
                required
                value={editingMember.role}
                onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-stone-300 mb-1">Teléfono</label>
                <input
                  type="text"
                  value={editingMember.phone}
                  onChange={(e) => setEditingMember({ ...editingMember, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100"
                />
              </div>
              <div>
                <label className="block text-stone-300 mb-1">Correo Electrónico</label>
                <input
                  type="email"
                  value={editingMember.email}
                  onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100"
                />
              </div>
            </div>

            <FileUploadInput
              label="Fotografía del Dignatario"
              value={editingMember.photoUrl || ''}
              onChange={(val) => setEditingMember({ ...editingMember, photoUrl: val })}
              fileType="image"
              helpText="Sube una foto de perfil desde el PC o celular"
            />

            <div>
              <label className="block text-xs text-stone-300 mb-1">Perfil / Biografía Corta</label>
              <textarea
                rows={2}
                value={editingMember.bio}
                onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
              >
                Guardar Integrante
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- EDITING MODAL FOR COMERCIO --- */}
      {editingComercio && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fadeIn">
          <form onSubmit={async (e) => {
            e.preventDefault();
            if (!onEditComercio || !editingComercio || !editingComercio.id) return;
            setComercioEditError(null);
            setSavingComercioEdit(true);
            try {
              await onEditComercio(editingComercio.id, editingComercio);
              setEditingComercio(null);
            } catch (err: any) {
              // No se cierra el modal ni se muestra éxito: el administrador
              // ve el error real y puede corregir/reintentar.
              setComercioEditError(err?.message || 'No se pudo guardar el comercio. Intenta nuevamente.');
            } finally {
              setSavingComercioEdit(false);
            }
          }} className="w-full max-w-md p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 text-left">
            <h4 className="font-serif font-bold text-stone-100 text-base">Editar Comercio</h4>

            {comercioEditError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {comercioEditError}
              </div>
            )}

            <div>
              <label className="block text-xs text-stone-300 mb-1">Nombre del Comercio *</label>
              <input
                type="text"
                required
                value={editingComercio.name}
                onChange={(e) => setEditingComercio({ ...editingComercio, name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Categoría</label>
              <input
                type="text"
                value={editingComercio.category}
                onChange={(e) => setEditingComercio({ ...editingComercio, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Teléfono</label>
              <input
                type="text"
                value={editingComercio.phone}
                onChange={(e) => setEditingComercio({ ...editingComercio, phone: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Dirección</label>
              <input
                type="text"
                value={editingComercio.address}
                onChange={(e) => setEditingComercio({ ...editingComercio, address: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Descripción</label>
              <textarea
                rows={2}
                value={editingComercio.description}
                onChange={(e) => setEditingComercio({ ...editingComercio, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <FileUploadInput
              label="Logo o Foto del Comercio"
              value={editingComercio.imageUrl || ''}
              onChange={(val) => setEditingComercio({ ...editingComercio, imageUrl: val })}
              fileType="image"
              helpText="Sube el logo o foto del negocio desde tu dispositivo"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingComercio(null)}
                disabled={savingComercioEdit}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={savingComercioEdit}
                className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs disabled:opacity-60"
              >
                {savingComercioEdit ? 'Guardando...' : 'Guardar Comercio'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- EDITING MODAL FOR NEWS --- */}
      {editingNews && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fadeIn">
          <form onSubmit={handleSaveEditingNews} className="w-full max-w-lg p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 text-left">
            <h4 className="font-serif font-bold text-stone-100 text-base">Editar Noticia</h4>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Título *</label>
              <input
                type="text"
                required
                value={editingNews.title}
                onChange={(e) => setEditingNews({ ...editingNews, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Resumen Corto *</label>
              <input
                type="text"
                required
                value={editingNews.excerpt}
                onChange={(e) => setEditingNews({ ...editingNews, excerpt: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Contenido Completo *</label>
              <textarea
                required
                rows={4}
                value={editingNews.content}
                onChange={(e) => setEditingNews({ ...editingNews, content: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <FileUploadInput
              label="Fotografía / Imagen Destacada de la Noticia"
              value={editingNews.imageUrl || ''}
              onChange={(val) => setEditingNews({ ...editingNews, imageUrl: val })}
              fileType="image"
              helpText="Carga una foto desde tu celular o computador"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingNews(null)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
              >
                Guardar Noticia
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- EDITING MODAL FOR RESERVATION --- */}
      {editingReservation && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fadeIn">
          <form onSubmit={async (e) => {
            e.preventDefault();
            if (!onEditReservation || !editingReservation || !editingReservation.id) return;
            setReservationEditError(null);
            setSavingReservationEdit(true);
            try {
              await onEditReservation(editingReservation.id, editingReservation);
              setEditingReservation(null);
            } catch (err: any) {
              setReservationEditError(err?.message || 'No se pudo guardar la reserva. Intenta nuevamente.');
            } finally {
              setSavingReservationEdit(false);
            }
          }} className="w-full max-w-md p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 text-left">
            <h4 className="font-serif font-bold text-stone-100 text-base">Editar Reserva ({editingReservation.radicateCode})</h4>

            {reservationEditError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {reservationEditError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-stone-300 mb-1">Solicitante *</label>
                <input
                  type="text"
                  required
                  value={editingReservation.applicantName}
                  onChange={(e) => setEditingReservation({ ...editingReservation, applicantName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Casa / Apto *</label>
                <input
                  type="text"
                  required
                  value={editingReservation.houseOrApartment}
                  onChange={(e) => setEditingReservation({ ...editingReservation, houseOrApartment: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-stone-300 mb-1">Fecha (YYYY-MM-DD) *</label>
                <input
                  type="date"
                  required
                  value={editingReservation.date}
                  onChange={(e) => setEditingReservation({ ...editingReservation, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Horario *</label>
                <input
                  type="text"
                  required
                  value={editingReservation.timeRange}
                  onChange={(e) => setEditingReservation({ ...editingReservation, timeRange: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-stone-300 mb-1">Tipo de Evento</label>
                <input
                  type="text"
                  value={editingReservation.eventType}
                  onChange={(e) => setEditingReservation({ ...editingReservation, eventType: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Estado de la Reserva</label>
                <select
                  value={editingReservation.status}
                  onChange={(e) => setEditingReservation({ ...editingReservation, status: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="aprobada">Aprobada</option>
                  <option value="rechazada">Rechazada</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingReservation(null)}
                disabled={savingReservationEdit}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={savingReservationEdit}
                className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs disabled:opacity-60"
              >
                {savingReservationEdit ? 'Guardando...' : 'Guardar Cambios'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- EDITING MODAL FOR PQRS --- */}
      {editingPqrs && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fadeIn">
          <form onSubmit={(e) => {
            e.preventDefault();
            onRespondPqrs(editingPqrs.id, editingPqrs.status, editingPqrs.response || '');
            setEditingPqrs(null);
          }} className="w-full max-w-md p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 text-left">
            <h4 className="font-serif font-bold text-stone-100 text-base">Editar PQRS ({editingPqrs.radicateCode})</h4>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Asunto *</label>
              <input
                type="text"
                required
                value={editingPqrs.subject}
                onChange={(e) => setEditingPqrs({ ...editingPqrs, subject: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-stone-300 mb-1">Categoría</label>
                <select
                  value={editingPqrs.category}
                  onChange={(e) => setEditingPqrs({ ...editingPqrs, category: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                >
                  <option value="Petición">Petición</option>
                  <option value="Queja">Queja</option>
                  <option value="Reclamo">Reclamo</option>
                  <option value="Sugerencia">Sugerencia</option>
                  <option value="Mantenimiento">Mantenimiento</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Estado Actual</label>
                <select
                  value={editingPqrs.status}
                  onChange={(e) => setEditingPqrs({ ...editingPqrs, status: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
                >
                  <option value="Recibida">Recibida</option>
                  <option value="En revisión">En revisión</option>
                  <option value="En proceso">En proceso</option>
                  <option value="Respondida">Respondida</option>
                  <option value="Cerrada">Cerrada</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Descripción del Residente</label>
              <textarea
                rows={2}
                value={editingPqrs.description}
                onChange={(e) => setEditingPqrs({ ...editingPqrs, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Respuesta Oficial</label>
              <textarea
                rows={3}
                value={editingPqrs.response || ''}
                onChange={(e) => setEditingPqrs({ ...editingPqrs, response: e.target.value })}
                placeholder="Escribe la respuesta administrativa oficial..."
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingPqrs(null)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-purple-500 text-stone-950 font-bold text-xs"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- EDITING MODAL FOR TRANSPARENCY DOCUMENT --- */}
      {editingDocument && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fadeIn">
          <form onSubmit={(e) => {
            e.preventDefault();
            if (onEditDocument && editingDocument) {
              onEditDocument(editingDocument);
              setEditingDocument(null);
            }
          }} className="w-full max-w-md p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 text-left">
            <h4 className="font-serif font-bold text-stone-100 text-base">Editar Documento de Transparencia</h4>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Título del Documento *</label>
              <input
                type="text"
                required
                value={editingDocument.title}
                onChange={(e) => setEditingDocument({ ...editingDocument, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Categoría</label>
              <input
                type="text"
                value={editingDocument.category}
                onChange={(e) => setEditingDocument({ ...editingDocument, category: e.target.value as any })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <FileUploadInput
              label="Archivo o Documento Adjunto (PDF, DOC, Imagen)"
              value={editingDocument.fileUrl || ''}
              onChange={(val) => setEditingDocument({ ...editingDocument, fileUrl: val })}
              fileType="document"
              accept=".pdf,.doc,.docx,.xls,.xlsx,image/*"
              helpText="Selecciona un archivo desde tu dispositivo o pega un enlace de Google Drive"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingDocument(null)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-500 text-stone-950 font-bold text-xs"
              >
                Guardar Documento
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- EDITING MODAL FOR GALLERY ITEM --- */}
      {editingGallery && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fadeIn">
          <form onSubmit={(e) => {
            e.preventDefault();
            if (onEditGalleryItem && editingGallery) {
              onEditGalleryItem(editingGallery);
              setEditingGallery(null);
            }
          }} className="w-full max-w-md p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 text-left">
            <h4 className="font-serif font-bold text-stone-100 text-base">Editar Fotografía de Galería</h4>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Título *</label>
              <input
                type="text"
                required
                value={editingGallery.title}
                onChange={(e) => setEditingGallery({ ...editingGallery, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-300 mb-1">Categoría</label>
              <input
                type="text"
                value={editingGallery.category}
                onChange={(e) => setEditingGallery({ ...editingGallery, category: e.target.value as any })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <FileUploadInput
              label="Fotografía para Galería *"
              value={editingGallery.imageUrl || ''}
              onChange={(val) => setEditingGallery({ ...editingGallery, imageUrl: val })}
              required
              fileType="image"
              helpText="Carga una foto desde tu celular o computador"
            />

            <div>
              <label className="block text-xs text-stone-300 mb-1">Descripción</label>
              <textarea
                rows={2}
                value={editingGallery.description}
                onChange={(e) => setEditingGallery({ ...editingGallery, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingGallery(null)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-500 text-stone-950 font-bold text-xs"
              >
                Guardar Fotografía
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CUSTOM CONFIRMATION MODAL FOR DELETIONS */}
      {deleteConfirmation.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-stone-900 border border-stone-800 rounded-2xl shadow-2xl p-6 overflow-hidden">
            {/* Ambient accent highlight */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 shrink-0">
                <ModernIcon icon={AlertTriangle} size="md" withBackground={false} className="w-6 h-6" />
              </div>

              <div className="space-y-1.5 flex-1 min-w-0">
                <h3 className="font-serif text-lg font-bold text-stone-100 leading-snug">
                  {deleteConfirmation.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {deleteConfirmation.description}
                </p>
                {deleteConfirmation.itemName && (
                  <div className="mt-2.5 p-2.5 rounded-xl bg-stone-950/80 border border-stone-800/80 text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block mb-0.5">
                      {deleteConfirmation.itemType ? `Elemento a eliminar (${deleteConfirmation.itemType}):` : 'Elemento a eliminar:'}
                    </span>
                    <span className="font-medium text-stone-200 break-words block">
                      {deleteConfirmation.itemName}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-stone-800/70">
              <button
                type="button"
                onClick={closeDeleteConfirmation}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-semibold text-xs transition-colors"
              >
                No, cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  const onConfirmAction = deleteConfirmation.onConfirm;
                  closeDeleteConfirmation();
                  if (onConfirmAction) {
                    onConfirmAction();
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 flex items-center gap-2 transition-colors"
              >
                <ModernIcon icon={Trash2} size="sm" withBackground={false} className="w-4 h-4" />
                <span>Sí, eliminar</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>,
    document.body
  )}
    </>
  );
};
