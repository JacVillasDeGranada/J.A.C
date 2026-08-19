import React, { useState, useEffect } from 'react';
import { getPQRS, updatePqrsStatus, mapPqrsStatus } from './lib/api/pqrs';
import { getReservasDisponibilidad, getAllReservas, updateReservaStatus, updateReserva } from './lib/api/reservas';
import { createComercio, getAllComercios, updateComercioStatus, updateComercio } from './lib/api/comercios';
import { getComercios } from './lib/api/comercios';
import { getNoticias, deleteNews } from './lib/api/noticias';
import { getDocumentos, createDocumento, deleteDocumento } from './lib/api/documentos';
import { getGaleria } from './lib/api/galeria';
import { useAuth } from './contexts/AuthContext';
import { supabase } from './lib/supabaseClient';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { PageTransition } from './components/PageTransition';
import {
  Course,
  CommunityNews,
  Comercio,
  TransparencyDocument,
  GalleryItem,
  PQRS,
  SalonReservation,
  AuditLog,
  SiteConfig
} from './types';
import { INITIAL_SITE_CONFIG } from './data/initialSiteConfig';
import {
  INITIAL_COURSES,
  INITIAL_NEWS,
  INITIAL_COMERCIOS,
  INITIAL_TRANSPARENCY_DOCS,
  INITIAL_GALLERY,
  INITIAL_PQRS,
  INITIAL_RESERVATIONS,
  INITIAL_AUDIT_LOGS
} from './data/initialCommunityData';

import { BackgroundLayer } from './components/BackgroundLayer';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

import { AIConciergeModal } from './components/AIConciergeModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { SalonReservationPage } from './pages/SalonReservationPage';
import { SalonCalendarPage } from './pages/SalonCalendarPage';
import { PqrsPage } from './pages/PqrsPage';
import { ComerciosPage } from './pages/ComerciosPage';
import { ComercioDetailPage } from './pages/ComerciosDetailPage';
import { TransparencyPage } from './pages/TransparencyPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { UbicacionPage } from './pages/UbicacionPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';

export default function App() {
  const location = useLocation();
  const { isStaff } = useAuth();
  // Core State
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);
  const [coursesList, setCoursesList] = useState<Course[]>([]);
  const [newsList, setNewsList] = useState<CommunityNews[]>([]);
  // Listas PÚBLICAS (sin datos personales): se usan en páginas visibles para
  // cualquier visitante (directorio de comercios aprobados, disponibilidad
  // del salón comunal).
  const [comerciosList, setComerciosList] = useState<Comercio[]>([]);
  const [reservationsList, setReservationsList] = useState<SalonReservation[]>([]);
  const [pqrsList, setPqrsList] = useState<PQRS[]>([]);
  // Listas ADMINISTRATIVAS (con datos personales / todos los estados): solo
  // se cargan cuando `isStaff` es true (ver useEffect más abajo) y solo se
  // pasan al panel de administración, nunca a páginas públicas. La
  // autorización real de todas formas la impone RLS en Supabase, esta
  // separación es para no mostrar datos privados de terceros en páginas
  // públicas que el propio staff pueda estar navegando.
  const [adminComerciosList, setAdminComerciosList] = useState<Comercio[]>([]);
  const [adminReservationsList, setAdminReservationsList] = useState<SalonReservation[]>([]);
  const [adminPqrsList, setAdminPqrsList] = useState<PQRS[]>([]);
  const [transparencyDocs, setTransparencyDocs] = useState<TransparencyDocument[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  const getDriveToken = () => {
    return new Promise<string>((resolve, reject) => {
      const gWindow = window as any;
      if (!gWindow.google) {
        reject('Google Identity Services no está cargado.');
        return;
      }
      const client = gWindow.google.accounts.oauth2.initTokenClient({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/drive.file',
        callback: (response: any) => {
          if (response.error) {
            reject(response.error);
          } else {
            resolve(response.access_token);
          }
        },
      });
      client.requestAccessToken();
    });
  };

  const handleUploadToDrive = async (fileData: { fileName: string; fileType: string; base64Data: string }) => {
    try {
      const token = await getDriveToken();
      // P0 / SEC-05: además del token OAuth de Google (para hablar con la
      // API de Drive), se envía el JWT de la sesión actual de Supabase en un
      // header separado (X-Supabase-Auth). El servidor lo usa para
      // verificar criptográficamente que quien sube el archivo es staff
      // activo (ver server.ts, verifyStaffRequest) antes de aceptar nada —
      // ya no basta con "tener un token de Google" para poder subir.
      const { data: sessionData } = supabase ? await supabase.auth.getSession() : { data: { session: null } };
      const supabaseAccessToken = sessionData?.session?.access_token;
      if (!supabaseAccessToken) {
        throw new Error('Debes iniciar sesión como administrador para subir documentos.');
      }
      const response = await fetch('/api/documentos/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'X-Supabase-Auth': `Bearer ${supabaseAccessToken}`
        },
        body: JSON.stringify(fileData)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Error al subir a Google Drive');
      return result.webViewLink;
    } catch (err: any) {
      console.error('Error in handleUploadToDrive:', err);
      throw err;
    }
  };

  // Modals State

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Handlers
  const handleRequestBooking = (bookingData: any) => {
    const random6Digits = Math.floor(100000 + Math.random() * 900000).toString();
    const radCode = bookingData.radicateCode || random6Digits;
    const newRes: SalonReservation = {
      id: bookingData.id || Date.now().toString(),
      radicateCode: radCode,
      status: bookingData.status || 'pendiente',
      createdAt: bookingData.createdAt || new Date().toISOString().split('T')[0],
      ...bookingData
    };
    setReservationsList(prev => [newRes, ...prev]);
    return newRes;
  };
  const handleCreatePqrs = (pqrsData: any) => {
    const random6Digits = Math.floor(100000 + Math.random() * 900000).toString();
    const newPqrs = { 
      id: pqrsData.id || Date.now().toString(), 
      radicateCode: pqrsData.radicateCode || random6Digits, 
      status: pqrsData.status || 'Recibido', 
      createdAt: pqrsData.createdAt || new Date().toISOString(), 
      ...pqrsData 
    };
    setPqrsList(prev => [newPqrs, ...prev]);
    return newPqrs;
  };
  const handleRegisterComercio = async (comercioData: any) => {
    try {
      await createComercio({
        name: comercioData.name,
        description: comercioData.description,
        category: comercioData.category,
        contact_name: comercioData.contactName || comercioData.name,
        phone: comercioData.phone,
        address: comercioData.address,
        image_url: comercioData.imageUrl,
        status: 'pending'
      });
      const newCom = { id: Date.now().toString(), status: 'pending', createdAt: new Date().toISOString(), ...comercioData };
      setComerciosList(prev => [newCom, ...prev]);
    } catch (err) {
      console.error('Error creating comercio in Supabase:', err);
      const newCom = { id: Date.now().toString(), status: 'pending', createdAt: new Date().toISOString(), ...comercioData };
      setComerciosList(prev => [newCom, ...prev]);
    }
  };
  const handleUpdateSiteConfig = (section: keyof SiteConfig, data: any) => {
    setSiteConfig(prev => ({
      ...prev,
      [section]: data
    }));
  };
  // P0 / FUNC-01: estas acciones ahora persisten realmente en Supabase.
  // La autorización real la impone la policy "Staff puede actualizar
  // comercios/reservas/pqrs" (migraciones 004/005/006): si quien está
  // logueado no es staff, Supabase rechaza el UPDATE y el catch de abajo
  // se activa (nada se actualiza silenciosamente en el cliente).
  const handleApproveComercio = async (id: string) => {
    try {
      await updateComercioStatus(id, 'approved');
      setAdminComerciosList(prev => prev.map(c => c.id === id ? { ...c, status: 'approved' } : c));
    } catch (err) {
      console.error('Error aprobando comercio:', err);
      alert('No se pudo aprobar el comercio. Verifica tu sesión de administrador e intenta nuevamente.');
    }
  };
  const handleRejectComercio = async (id: string) => {
    try {
      await updateComercioStatus(id, 'rejected');
      setAdminComerciosList(prev => prev.map(c => c.id === id ? { ...c, status: 'rejected' } : c));
    } catch (err) {
      console.error('Error rechazando comercio:', err);
      alert('No se pudo rechazar el comercio. Verifica tu sesión de administrador e intenta nuevamente.');
    }
  };
  // handleEditComercio: ahora persiste realmente en Supabase (antes solo
  // mutaba estado local, y además recibía el objeto completo en vez de
  // (id, updates) por un bug de invocación en AdminDashboardModal.tsx, ya
  // corregido). Solo se envían a Supabase las columnas que el formulario de
  // edición realmente expone — nunca `status`/`approved_at`/`approved_by`/
  // `rejection_reason`, que se cambian exclusivamente vía
  // handleApproveComercio/handleRejectComercio. Si Supabase rechaza la
  // actualización (RLS, o el registro ya no existe), esta función lanza el
  // error tal cual para que AdminDashboardModal lo capture, muestre el
  // mensaje y NO cierre el formulario ni marque la operación como exitosa.
  const handleEditComercio = async (id: string, updates: Partial<Comercio>) => {
    const payload: Record<string, any> = {};
    if (updates.name !== undefined) payload.name = updates.name;
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.phone !== undefined) payload.phone = updates.phone;
    if (updates.address !== undefined) payload.address = updates.address;
    if (updates.description !== undefined) payload.description = updates.description;
    if (updates.imageUrl !== undefined) payload.image_url = updates.imageUrl;

    const updated = await updateComercio(id, payload);

    setAdminComerciosList(prev => prev.map(c => c.id === id ? {
      ...c,
      name: updated.name,
      category: updated.category,
      phone: updated.phone,
      address: updated.address,
      description: updated.description,
      imageUrl: updated.image_url || c.imageUrl,
    } : c));
  };
  const handleDeleteComercio = (id: string) => setAdminComerciosList(prev => prev.filter(c => c.id !== id));

  const handleApproveReservation = async (id: string) => {
    try {
      await updateReservaStatus(id, 'approved');
      setAdminReservationsList(prev => prev.map(r => r.id === id ? { ...r, status: 'aprobada' } : r));
    } catch (err) {
      console.error('Error aprobando reserva:', err);
      alert('No se pudo aprobar la reserva. Verifica tu sesión de administrador e intenta nuevamente.');
    }
  };
  const handleRejectReservation = async (id: string) => {
    try {
      await updateReservaStatus(id, 'rejected');
      setAdminReservationsList(prev => prev.map(r => r.id === id ? { ...r, status: 'rechazada' } : r));
    } catch (err) {
      console.error('Error rechazando reserva:', err);
      alert('No se pudo rechazar la reserva. Verifica tu sesión de administrador e intenta nuevamente.');
    }
  };
  // handleEditReservation: mismo tratamiento que handleEditComercio arriba.
  // "timeRange" (p. ej. "18:00 - 22:00") se descompone en start_time/end_time
  // porque así están separadas en la tabla `reservas`. "houseOrApartment" NO
  // se envía a Supabase: la tabla no tiene ninguna columna equivalente en el
  // esquema actual y no se debe modificar Supabase en esta tarea — se
  // mantiene únicamente en la UI (limitación preexistente, documentada, no
  // introducida por este cambio).
  const parseTimeRangeForDb = (timeRange: string): { start_time: string; end_time: string } | null => {
    const parts = timeRange.split(/\s*-\s*/).map(p => p.trim()).filter(Boolean);
    if (parts.length !== 2) return null;
    return { start_time: parts[0], end_time: parts[1] };
  };
  const mapReservationStatusToDb = (status: SalonReservation['status']): string => {
    if (status === 'aprobada') return 'approved';
    if (status === 'rechazada') return 'rejected';
    return 'pending';
  };
  const mapReservationStatusFromDb = (status: string): SalonReservation['status'] => {
    if (status === 'approved') return 'aprobada';
    if (status === 'rejected') return 'rechazada';
    return 'pendiente';
  };
  const handleEditReservation = async (id: string, updates: Partial<SalonReservation>) => {
    const payload: Record<string, any> = {};
    if (updates.applicantName !== undefined) payload.resident_name = updates.applicantName;
    if (updates.eventType !== undefined) payload.event_type = updates.eventType;
    if (updates.date !== undefined) payload.event_date = updates.date;
    if (updates.status !== undefined) payload.status = mapReservationStatusToDb(updates.status);
    if (updates.timeRange !== undefined) {
      const parsedTime = parseTimeRangeForDb(updates.timeRange);
      if (!parsedTime) {
        throw new Error('El horario debe tener el formato "HH:MM - HH:MM".');
      }
      payload.start_time = parsedTime.start_time;
      payload.end_time = parsedTime.end_time;
    }

    const updated = await updateReserva(id, payload);

    setAdminReservationsList(prev => prev.map(r => r.id === id ? {
      ...r,
      applicantName: updated.resident_name,
      eventType: updated.event_type,
      date: updated.event_date,
      timeRange: `${String(updated.start_time).substring(0, 5)} - ${String(updated.end_time).substring(0, 5)}`,
      status: mapReservationStatusFromDb(updated.status),
    } : r));
  };
  const handleDeleteReservation = (id: string) => setAdminReservationsList(prev => prev.filter(r => r.id !== id));

  // Antes: 2 argumentos (id, response), ignoraba el estado elegido por el
  // admin y no guardaba nada en Supabase (la columna `response` ni siquiera
  // existía). AdminDashboardModal ya invocaba onRespondPqrs con 3 argumentos
  // (id, status, responseText); esta firma ahora coincide con esa llamada
  // real y persiste ambos valores (migración 006 agrega las columnas).
  const handleRespondPqrs = async (id: string, status: PQRS['status'], responseText: string) => {
    try {
      await updatePqrsStatus(id, status, responseText);
      setAdminPqrsList(prev => prev.map(p => p.id === id ? { ...p, status, response: responseText } : p));
    } catch (err) {
      console.error('Error actualizando PQRS:', err);
      alert('No se pudo guardar la respuesta. Verifica tu sesión de administrador e intenta nuevamente.');
    }
  };
  const handleDeletePqrs = (id: string) => setAdminPqrsList(prev => prev.filter(p => p.id !== id));
  
  const handleCreateNews = (newsData: any) => setNewsList(prev => [{ id: Date.now().toString(), ...newsData }, ...prev]);
  const handleEditNews = (id: string, updates: any) => setNewsList(prev => prev.map(n => n.id === id ? { ...n, ...updates } : n));
  const handleDeleteNews = async (id: string) => {
    try {
      await deleteNews(id);
      setNewsList(prev => prev.filter(n => n.id !== id));
    } catch (err) {
      console.error('Error deleting news from Supabase:', err);
      setNewsList(prev => prev.filter(n => n.id !== id)); // Optimistic UI update
    }
  };
  
  const handleCreateDocument = async (docData: any) => {
    try {
      const result = await createDocumento({
        title: docData.title,
        category: docData.category,
        file_url: docData.fileUrl,
        file_name: docData.fileName,
        published_date: docData.date || new Date().toISOString().split('T')[0],
        description: docData.description
      });
      if (result && result[0]) {
        const newDoc: TransparencyDocument = {
          id: result[0].id,
          title: result[0].title,
          category: result[0].category as any,
          date: result[0].published_date ? new Date(result[0].published_date).toLocaleDateString('es-CO') : new Date().toLocaleDateString('es-CO'),
          fileUrl: result[0].file_url,
          
          fileSize: 'Cargado',
          fileType: (result[0].file_url || '').toLowerCase().includes('.pdf') ? 'PDF' : ((result[0].file_url || '').toLowerCase().includes('.doc') ? 'DOCX' : 'XLSX'),
          downloads: 0,
          description: result[0].description || ''
        };
        setTransparencyDocs(prev => [newDoc, ...prev.filter(d => d.id !== newDoc.id)]);
      }
    } catch (err) {
      console.error('Error creating document in Supabase:', err);
      // Fallback for UI responsiveness
      const fallbackDoc = { id: Date.now().toString(), ...docData };
      setTransparencyDocs(prev => [fallbackDoc, ...prev]);
    }
  };
  const handleEditDocument = (id: string, updates: any) => setTransparencyDocs(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  const handleDeleteDocument = async (id: string) => {
    try {
      await deleteDocumento(id);
      setTransparencyDocs(prev => prev.filter(d => d.id !== id));
    } catch (err) {
      console.error('Error deleting document from Supabase:', err);
      setTransparencyDocs(prev => prev.filter(d => d.id !== id));
    }
  };
  
  const handleCreateGalleryItem = (itemData: any) => setGalleryItems(prev => [{ id: Date.now().toString(), ...itemData }, ...prev]);
  const handleEditGalleryItem = (id: string, updates: any) => setGalleryItems(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  const handleDeleteGalleryItem = (id: string) => setGalleryItems(prev => prev.filter(g => g.id !== id));
  
  const handleClearAuditLogs = () => setAuditLogs([]);
  
  const handleCreateCourse = (courseData: any) => setCoursesList(prev => [{ id: Date.now().toString(), ...courseData }, ...prev]);
  const handleEditCourse = (id: string, updates: any) => setCoursesList(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  const handleDeleteCourse = (id: string) => setCoursesList(prev => prev.filter(c => c.id !== id));

  const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // P0 / SEC-02: ya no se carga el listado completo de PQRS aquí para
        // visitantes anónimos — la tabla dejó de ser públicamente legible
        // (migración 006). El listado completo solo se obtiene para staff en
        // el useEffect de más abajo (fetchAdminData, condicionado a isStaff).
        // La consulta pública de "mi PQRS por radicado" se resuelve aparte,
        // vía RPC, directamente en PqrsSection.tsx.

        // P0 / SEC-02: disponibilidad pública del salón, SIN datos
        // personales (nombre/correo/teléfono de quien reservó). Lee de la
        // vista reservas_disponibilidad (migración 005), no de la tabla
        // completa.
        const reservasData = await getReservasDisponibilidad();
        if (reservasData && reservasData.length > 0) {
          const mappedReservas = reservasData.map((r: any) => ({
            id: r.id,
            date: r.event_date,
            timeRange: r.start_time.substring(0, 5) + ' - ' + r.end_time.substring(0, 5),
            status: r.status === 'pending' ? 'pendiente' : (r.status === 'approved' ? 'aprobada' : 'rechazada'),
            eventType: r.event_type
          }));
          setReservationsList(prev => [...mappedReservas, ...prev.filter(p => !mappedReservas.find((m: any) => m.id === p.id))]);
        }
const comerciosData = await getComercios();
        if (comerciosData && comerciosData.length > 0) {
          const mappedComercios = comerciosData.map((c: any) => ({
            id: c.id,
            name: c.name,
            category: c.category || 'Otro',
            description: c.description || '',
            imageUrl: c.image_url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80',
            phone: c.phone || '',
            whatsapp: c.phone || '',
            address: c.address || '',
            schedule: 'Lunes a Sábado',
            googleMapsUrl: '',
            deliveryAvailable: false,
            featured: false,
            status: c.status,
            createdAt: c.created_at
          }));
          setComerciosList(prev => [...mappedComercios, ...prev.filter(p => !mappedComercios.find((m: any) => m.id === p.id))]);
        }

        const noticiasData = await getNoticias();
        if (noticiasData && noticiasData.length > 0) {
          const mappedNoticias = noticiasData.map((n: any) => ({
            id: n.id,
            title: n.title,
            summary: n.summary,
            content: n.content || '',
            imageUrl: n.image_url || 'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&q=80',
            category: n.category || 'General',
            publishDate: new Date(n.published_at).toISOString().split('T')[0],
            readTime: '3 min'
          }));
          setNewsList(prev => [...mappedNoticias, ...prev.filter(p => !mappedNoticias.find((m: any) => m.id === p.id))]);
        }

        const galleryData = await getGaleria();
        if (galleryData && galleryData.length > 0) {
          const mappedGallery = galleryData.map((g: any) => ({
            id: g.id,
            imageUrl: g.image_url,
            category: g.category || 'General',
            title: g.title || ''
          }));
          setGalleryItems(prev => [...mappedGallery, ...prev.filter(p => !mappedGallery.find((m: any) => m.id === p.id))]);
        }
        
        const docsData = await getDocumentos();
        if (docsData && docsData.length > 0) {
           const mappedDocs = docsData.map((d: any) => ({
             id: d.id,
             title: d.title,
             category: d.category || 'Informe Financiero',
             date: d.published_date ? new Date(d.published_date).toLocaleDateString('es-CO') : new Date().toLocaleDateString('es-CO'),
             fileUrl: d.file_url,
             
             fileSize: 'Cargado',
             fileType: (d.file_url || '').toLowerCase().includes('.pdf') ? 'PDF' : ((d.file_url || '').toLowerCase().includes('.doc') ? 'DOCX' : 'XLSX'),
             downloads: 0,
             description: d.description || ''
           }));
           setTransparencyDocs(prev => [...mappedDocs, ...prev.filter(p => !mappedDocs.find((m: any) => m.id === p.id))]);
        }

      } catch (err) {
        console.error("Error fetching data from Supabase:", err);
      }
    };
    fetchData();
  }, []);

  // P0: datos administrativos (con información personal / todos los
  // estados) solo se piden cuando la sesión actual pertenece a un
  // administrador activo (`isStaff`, derivado de la tabla `staff` vía
  // AuthContext). Si `isStaff` es false, las policies RLS igual impedirían
  // que estas consultas devolvieran algo — este `if` es solo para evitar
  // peticiones innecesarias, NO es la protección real.
  useEffect(() => {
    if (!isStaff) {
      setAdminComerciosList([]);
      setAdminReservationsList([]);
      setAdminPqrsList([]);
      return;
    }

    const fetchAdminData = async () => {
      try {
        const [pqrsData, reservasData, comerciosData] = await Promise.all([
          getPQRS(),
          getAllReservas(),
          getAllComercios(),
        ]);

        const mappedPqrs = (pqrsData || []).map((p: any) => ({
          id: p.id,
          radicateCode: p.radicate_code || p.id.substring(0, 8).toUpperCase(),
          category: p.type as any,
          subject: p.subject,
          description: p.description,
          applicantName: p.applicant_name,
          applicantEmail: p.applicant_email,
          applicantPhone: p.applicant_phone || '',
          addressOrUnit: '',
          status: mapPqrsStatus(p.status),
          response: p.response || '',
          createdAt: p.created_at,
          updatedAt: p.updated_at || p.created_at
        }));
        setAdminPqrsList(mappedPqrs);

        const mappedReservas = (reservasData || []).map((r: any) => ({
          id: r.id,
          radicateCode: r.id.substring(0, 8).toUpperCase(),
          date: r.event_date,
          timeRange: r.start_time.substring(0, 5) + ' - ' + r.end_time.substring(0, 5),
          status: r.status === 'pending' ? 'pendiente' : (r.status === 'approved' ? 'aprobada' : 'rechazada'),
          applicantName: r.resident_name,
          applicantEmail: r.resident_email,
          applicantPhone: r.resident_phone,
          houseOrApartment: '',
          eventType: r.event_type,
          attendeesCount: r.attendees_count,
          createdAt: r.created_at
        }));
        setAdminReservationsList(mappedReservas);

        const mappedComercios = (comerciosData || []).map((c: any) => ({
          id: c.id,
          name: c.name,
          category: c.category || 'Otro',
          description: c.description || '',
          imageUrl: c.image_url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80',
          phone: c.phone || '',
          whatsapp: c.phone || '',
          address: c.address || '',
          schedule: 'Lunes a Sábado',
          googleMapsUrl: '',
          deliveryAvailable: false,
          featured: false,
          status: c.status,
          createdAt: c.created_at
        }));
        setAdminComerciosList(mappedComercios);
      } catch (err) {
        console.error('Error fetching admin data from Supabase:', err);
      }
    };

    fetchAdminData();
  }, [isStaff]);

return (
    <>
      {/* Resets scroll on route transition */}
      <ScrollToTop />

      <div className="min-h-screen bg-stone-950 text-stone-100 font-sans antialiased selection:bg-amber-500 selection:text-stone-950 relative overflow-x-hidden flex flex-col justify-between">
        
        {/* Dynamic Background Layer */}
        <BackgroundLayer />

        {/* Navigation Header */}
        <Navbar
          onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
          onOpenAdminModal={() => setIsAdminModalOpen(true)}
        />

        {/* Main Content View Port */}
        <main className="relative z-10 flex-grow">
          <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage
                  coursesList={coursesList}
                  newsList={newsList}
                  comerciosList={comerciosList}
                  transparencyDocs={transparencyDocs}
                  galleryItems={galleryItems}
                  siteConfig={siteConfig}
                  onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
                />
                </PageTransition>
              }
            />

            <Route path="/nosotros" element={<PageTransition><AboutPage config={siteConfig.about} /></PageTransition>} />

            <Route
              path="/noticias"
              element={
                <PageTransition>
                  <NewsPage
                  coursesList={coursesList}
                  newsList={newsList}
                  onOpenCreateNews={() => setIsAdminModalOpen(true)}
                />
                </PageTransition>
              }
            />

            <Route
              path="/noticias/:id"
              element={<PageTransition><NewsDetailPage newsList={newsList} /></PageTransition>}
            />

            <Route path="/servicios" element={<PageTransition><ServicesPage config={siteConfig.services} /></PageTransition>} />

            <Route
              path="/servicios/reserva"
              element={
                <PageTransition>
                  <SalonReservationPage
                  existingReservations={reservationsList}
                  courses={coursesList}
                  onRequestBooking={handleRequestBooking}
                />
                </PageTransition>
              }
            />

            <Route
              path="/servicios/calendario"
              element={<PageTransition><SalonCalendarPage existingReservations={reservationsList} courses={coursesList} /></PageTransition>}
            />

            <Route
              path="/servicios/pqrs"
              element={
                <PageTransition>
                  <PqrsPage pqrsList={pqrsList} onCreatePqrs={handleCreatePqrs} />
                </PageTransition>
              }
            />

            <Route
              path="/comercios"
              element={
                <PageTransition>
                  <ComerciosPage
                  comercios={comerciosList}
                  onRegisterComercio={handleRegisterComercio}
                />
                </PageTransition>
              }
            />

            <Route
              path="/comercios/:id"
              element={<PageTransition><ComercioDetailPage comercios={comerciosList} /></PageTransition>}
            />

            <Route
              path="/transparencia"
              element={<PageTransition><TransparencyPage documents={transparencyDocs} /></PageTransition>}
            />

            <Route
              path="/galeria"
              element={<PageTransition><GalleryPage items={galleryItems} /></PageTransition>}
            />

            <Route path="/contacto" element={<PageTransition><ContactPage config={siteConfig.contact} /></PageTransition>} />

            <Route path="/ubicacion" element={<PageTransition><UbicacionPage config={siteConfig.location} /></PageTransition>} />

            {/*
              P0: estas 3 rutas existían como componentes (src/pages/auth/*)
              pero no estaban conectadas a ningún <Route> — no había forma de
              llegar a /login o /register en la app desplegada. Se agregan
              aquí porque son necesarias para: (a) que el primer
              administrador pueda registrarse vía Supabase Auth antes de
              asociarse a `staff` (ver supabase/migrations/001_...sql), y
              (b) que el enlace de "olvidé mi contraseña"
              (resetPasswordForEmail) tenga una página de destino funcional.
            */}
            <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
            <Route path="/register" element={<PageTransition><RegisterPage /></PageTransition>} />
            <Route path="/reset-password" element={<PageTransition><ResetPasswordPage /></PageTransition>} />

{/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </AnimatePresence>
        </main>

        {/* Institutional Footer */}
        <Footer
          onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
          onOpenAdminModal={() => setIsAdminModalOpen(true)}
          contactConfig={siteConfig.contact}
        />

        {/* AI Concierge Assistant Modal */}
        <AIConciergeModal
          isOpen={isAIConciergeOpen}
          onClose={() => setIsAIConciergeOpen(false)}
        />

        {/* Admin Board Panel Modal */}
        <AdminDashboardModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          siteConfig={siteConfig}
          onUpdateSiteConfig={handleUpdateSiteConfig}
          comercios={adminComerciosList}
          onApproveComercio={handleApproveComercio}
          onRejectComercio={handleRejectComercio}
          onEditComercio={handleEditComercio}
          onDeleteComercio={handleDeleteComercio}
          reservations={adminReservationsList}
          onApproveReservation={handleApproveReservation}
          onRejectReservation={handleRejectReservation}
          onEditReservation={handleEditReservation}
          onDeleteReservation={handleDeleteReservation}
          pqrsList={adminPqrsList}
          onRespondPqrs={handleRespondPqrs}
          onDeletePqrs={handleDeletePqrs}
          newsList={newsList}
          onCreateNews={handleCreateNews}
          onEditNews={handleEditNews}
          onDeleteNews={handleDeleteNews}
          documents={transparencyDocs}
          onCreateDocument={handleCreateDocument}
          onEditDocument={handleEditDocument}
          onDeleteDocument={handleDeleteDocument}
          galleryItems={galleryItems}
          onCreateGalleryItem={handleCreateGalleryItem}
          onUploadToDrive={handleUploadToDrive}
          onEditGalleryItem={handleEditGalleryItem}
          onDeleteGalleryItem={handleDeleteGalleryItem}
          auditLogs={auditLogs}
          onClearAuditLogs={handleClearAuditLogs}
          coursesList={coursesList}
          onCreateCourse={handleCreateCourse}
          onEditCourse={handleEditCourse}
          onDeleteCourse={handleDeleteCourse}
        />

      </div>
    </>
  );
}
