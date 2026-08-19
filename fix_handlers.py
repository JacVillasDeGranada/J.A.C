import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

handlers = """
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Handlers
  const handleRequestBooking = (bookingData: any) => {
    const newRes = { id: Date.now().toString(), status: 'pendiente', ...bookingData };
    setReservationsList(prev => [newRes, ...prev]);
    return newRes;
  };
  const handleCreatePqrs = (pqrsData: any) => {
    const newPqrs = { id: Date.now().toString(), radicateCode: Date.now().toString().slice(-6), status: 'Recibido', createdAt: new Date().toISOString(), ...pqrsData };
    setPqrsList(prev => [newPqrs, ...prev]);
    return newPqrs;
  };
  const handleRegisterComercio = (comercioData: any) => {
    const newCom = { id: Date.now().toString(), status: 'pending', createdAt: new Date().toISOString(), ...comercioData };
    setComerciosList(prev => [newCom, ...prev]);
  };
  const handleUpdateSiteConfig = (newConfig: any) => setSiteConfig(newConfig);
  const handleApproveComercio = (id: string) => setComerciosList(prev => prev.map(c => c.id === id ? { ...c, status: 'approved' } : c));
  const handleRejectComercio = (id: string) => setComerciosList(prev => prev.map(c => c.id === id ? { ...c, status: 'rejected' } : c));
  const handleEditComercio = (id: string, updates: any) => setComerciosList(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  const handleDeleteComercio = (id: string) => setComerciosList(prev => prev.filter(c => c.id !== id));
  
  const handleApproveReservation = (id: string) => setReservationsList(prev => prev.map(r => r.id === id ? { ...r, status: 'aprobada' } : r));
  const handleRejectReservation = (id: string) => setReservationsList(prev => prev.map(r => r.id === id ? { ...r, status: 'rechazada' } : r));
  const handleEditReservation = (id: string, updates: any) => setReservationsList(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  const handleDeleteReservation = (id: string) => setReservationsList(prev => prev.filter(r => r.id !== id));
  
  const handleRespondPqrs = (id: string, response: string) => setPqrsList(prev => prev.map(p => p.id === id ? { ...p, status: 'Resuelto' } : p));
  const handleDeletePqrs = (id: string) => setPqrsList(prev => prev.filter(p => p.id !== id));
  
  const handleCreateNews = (newsData: any) => setNewsList(prev => [{ id: Date.now().toString(), ...newsData }, ...prev]);
  const handleEditNews = (id: string, updates: any) => setNewsList(prev => prev.map(n => n.id === id ? { ...n, ...updates } : n));
  const handleDeleteNews = (id: string) => setNewsList(prev => prev.filter(n => n.id !== id));
  
  const handleCreateDocument = (docData: any) => setTransparencyDocs(prev => [{ id: Date.now().toString(), ...docData }, ...prev]);
  const handleEditDocument = (id: string, updates: any) => setTransparencyDocs(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  const handleDeleteDocument = (id: string) => setTransparencyDocs(prev => prev.filter(d => d.id !== id));
  
  const handleCreateGalleryItem = (itemData: any) => setGalleryItems(prev => [{ id: Date.now().toString(), ...itemData }, ...prev]);
  const handleEditGalleryItem = (id: string, updates: any) => setGalleryItems(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  const handleDeleteGalleryItem = (id: string) => setGalleryItems(prev => prev.filter(g => g.id !== id));
  
  const handleClearAuditLogs = () => setAuditLogs([]);
  
  const handleCreateCourse = (courseData: any) => setCoursesList(prev => [{ id: Date.now().toString(), ...courseData }, ...prev]);
  const handleEditCourse = (id: string, updates: any) => setCoursesList(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  const handleDeleteCourse = (id: string) => setCoursesList(prev => prev.filter(c => c.id !== id));

"""

insert_pos = content.find('  const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);')
content = content[:insert_pos] + handlers + content[insert_pos:]

with open('src/App.tsx', 'w') as f:
    f.write(content)
