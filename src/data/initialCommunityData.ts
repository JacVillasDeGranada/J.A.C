import {
  CommunityNews,
  Comercio,
  TransparencyDocument,
  GalleryItem,
  PQRS,
  SalonReservation,
  AuditLog,
  Course
} from '../types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    name: 'Taekwondo',
    description: 'Curso dirigido a personas de todas las edades, sin límite de edad. Aprende defensa personal y disciplina.',
    schedule: 'Martes y Jueves, 6:00 PM - 8:00 PM',
    rate: '$40.000 / mes',
    contactNumber: '+57 312 345 6789',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    id: 'course-2',
    name: 'Rumba Terapia',
    description: 'Ejercítate al ritmo de la música. Espacio para todas las edades.',
    schedule: 'Lunes y Miércoles, 7:00 PM - 8:00 PM',
    rate: '$30.000 / mes',
    contactNumber: '+57 312 345 6789',
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    isActive: true
  }
];

export const INITIAL_NEWS: CommunityNews[] = [
  {
    id: 'news-1',
    title: 'Asamblea General Ordinaria de Residentes de Villas de Granada 2026',
    category: 'Junta Comunal',
    date: '2026-08-01',
    imageUrl: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Convocatoria oficial a todos los propietarios y arrendatarios de Villas de Granada para la presentación de presupuestos y gestión anual.',
    content: `Estimada comunidad de Villas de Granada:

La Junta de Acción Comunal (JAC) convoca cordialmente a la Asamblea General Ordinaria correspondiente al período 2026.

Lugar: Salón Comunal Villas de Granada (Cl. 78 #111-51, Bogotá)
Fecha: Domingo 24 de Agosto de 2026
Hora: 8:00 a.m. (Primera citación) / 8:30 a.m. (Segunda citación)

Puntos del Orden del Día:
1. Verificación del quórum.
2. Elección del presidente y secretario de la asamblea.
3. Presentación del informe de gestión de la Junta.
4. Dictamen del fiscal e informe financiero 2025-2026.
5. Aprobación del presupuesto de mantenimiento del parque y salón comunal.
6. Proposiciones y varios.

Agradecemos puntual asistencia para tomar decisiones en beneficio de nuestro barrio.`,
    featured: true,
    author: 'Junta de Acción Comunal'
  },
  {
    id: 'news-2',
    title: 'Jornada de Mantenimiento y Embellecimiento del Parque Comunal',
    category: 'Mantenimiento',
    date: '2026-07-28',
    imageUrl: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Avanzan las obras de poda, pintura de bancas y mantenimiento de luminarias solares LED en las zonas verdes comunitarias.',
    content: `Durante esta semana se llevaron a cabo trabajos de poda de mantenimiento arbóreo y recuperación de la cancha deportiva del barrio en alianza con el Jardín Botánico y la Alcaldía Local de Engativá.

Asimismo, se instalaron 12 reflectores solares LED en los senderos peatonales de la Calle 78 con Carrera 111A para fortalecer la iluminación y seguridad nocturna.`,
    featured: false,
    author: 'Comité de Infraestructura'
  },
  {
    id: 'news-3',
    title: 'Feria de Emprendimiento y Mercado Comunitario de Villas de Granada',
    category: 'Eventos',
    date: '2026-07-15',
    imageUrl: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Gran éxito en la edición de verano con más de 35 comercios locales participando en el salón comunal y plazoleta.',
    content: `Más de 300 vecinos disfrutaron de gastronomía, artesanías, viveros y productos para mascotas en nuestra feria del emprendedor. Agradecemos a todos los comerciantes que hacen parte de nuestro directorio del portal web.`,
    featured: false,
    author: 'Comité de Cultura y Comercio'
  }
];

export const INITIAL_COMERCIOS: Comercio[] = [
  {
    id: 'com-1',
    name: 'Panadería & Pastelería La Espiga de Granada',
    category: 'Panadería & Granero',
    description: 'Pan artesanal recien horneado, desayunos, tinto campesino, pastelería personalizada y hojaldres tradicionales en Villas de Granada.',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    phone: '+57 310 890 1234',
    whatsapp: '573108901234',
    address: 'Calle 78 #111-20, Villas de Granada, Bogotá',
    schedule: 'Lunes a Domingo: 6:00 a.m. - 9:30 p.m.',
    googleMapsUrl: 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8',
    latitude: 4.7185,
    longitude: -74.1205,
    deliveryAvailable: true,
    featured: true,
    status: 'approved',
    createdAt: '2026-06-10'
  },
  {
    id: 'com-2',
    name: 'Supermercado Granero El Vecino',
    category: 'Panadería & Granero',
    description: 'Frutas y verduras frescas cosechadas diariamente, víveres, abarrotes, lácteos y carnes selectas a los mejores precios de la comunidad.',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    phone: '+57 315 456 7890',
    whatsapp: '573154567890',
    address: 'Carrera 112 #77A-15, Villas de Granada, Bogotá',
    schedule: 'Lunes a Sábado: 7:00 a.m. - 8:30 p.m. / Domingo: 8:00 a.m. - 3:00 p.m.',
    googleMapsUrl: 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8',
    latitude: 4.7190,
    longitude: -74.1210,
    deliveryAvailable: true,
    featured: true,
    status: 'approved',
    createdAt: '2026-06-12'
  },
  {
    id: 'com-3',
    name: 'Restaurante Sabor Colombiano & Asadero',
    category: 'Restaurantes & Comida',
    description: 'Almuerzos ejecutivos caseros, pollo asado a la broaster y a la brasa, bandeja paisa, sancocho los domingos y picadas comunitarias.',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    phone: '+57 312 333 4455',
    whatsapp: '573123334455',
    address: 'Calle 78 #110G-42, Villas de Granada, Bogotá',
    schedule: 'Lunes a Domingo: 11:30 a.m. - 6:00 p.m.',
    googleMapsUrl: 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8',
    latitude: 4.7182,
    longitude: -74.1198,
    deliveryAvailable: true,
    featured: true,
    status: 'approved',
    createdAt: '2026-06-18'
  },
  {
    id: 'com-4',
    name: 'Droguería & Farmacia Salud Granada',
    category: 'Salud & Belleza',
    description: 'Medicamentos éticos, genéricos, cuidado personal, toma de tensión arterial e inyectología con personal altamente certificado.',
    imageUrl: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80',
    phone: '+57 601 435 6789',
    whatsapp: '573189998877',
    address: 'Calle 78 #111-50 (Frente al Salón Comunal), Bogotá',
    schedule: 'Abierto 24 Horas / Domicilios de 7:00 a.m. a 10:00 p.m.',
    googleMapsUrl: 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8',
    latitude: 4.7186,
    longitude: -74.1203,
    deliveryAvailable: true,
    featured: false,
    status: 'approved',
    createdAt: '2026-06-20'
  },
  {
    id: 'com-5',
    name: 'Veterinaria & Pet Shop Huellitas de Granada',
    category: 'Mascotas',
    description: 'Consulta veterinaria profesional, vacunación, peluquería canina y felina, concentrados premium y accesorios.',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
    phone: '+57 300 777 8899',
    whatsapp: '573007778899',
    address: 'Carrera 111 #78A-08, Villas de Granada, Bogotá',
    schedule: 'Lunes a Sábado: 8:00 a.m. - 7:00 p.m.',
    googleMapsUrl: 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8',
    latitude: 4.7188,
    longitude: -74.1208,
    deliveryAvailable: true,
    featured: false,
    status: 'approved',
    createdAt: '2026-07-01'
  },
  {
    id: 'com-6',
    name: 'Ferretería & Soluciones El Constructor Granada',
    category: 'Ferretería & Hogar',
    description: 'Materiales de construcción, electricidad, plomería, pinturas, cerrajería y duplicado de llaves en el acto.',
    imageUrl: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=800&q=80',
    phone: '+57 601 700 1122',
    whatsapp: '573132221100',
    address: 'Calle 78 #111B-30, Villas de Granada, Bogotá',
    schedule: 'Lunes a Sábado: 7:30 a.m. - 6:30 p.m.',
    googleMapsUrl: 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8',
    latitude: 4.7184,
    longitude: -74.1212,
    deliveryAvailable: true,
    featured: false,
    status: 'approved',
    createdAt: '2026-07-05'
  }
];

export const INITIAL_TRANSPARENCY_DOCS: TransparencyDocument[] = [
  {
    id: 'doc-1',
    title: 'Acta Oficial Asamblea General Ordinaria 2025',
    category: 'Acta',
    date: '2025-09-10',
    fileUrl: '#',
    fileSize: '2.4 MB',
    fileType: 'PDF',
    downloads: 142,
    description: 'Registro de acuerdos, votaciones de mesa directiva y decisiones aprobadas por la comunidad.'
  },
  {
    id: 'doc-2',
    title: 'Informe Financiero y Balance General Ejercicio 2025',
    category: 'Informe Financiero',
    date: '2026-01-15',
    fileUrl: '#',
    fileSize: '3.1 MB',
    fileType: 'PDF',
    downloads: 98,
    description: 'Estado de ingresos, egresos, fondo de imprevistos y recaudos del Salón Comunal.'
  },
  {
    id: 'doc-3',
    title: 'Estatutos Vigentes de la Junta de Acción Comunal Engativá',
    category: 'Estatuto',
    date: '2024-03-20',
    fileUrl: '#',
    fileSize: '1.8 MB',
    fileType: 'PDF',
    downloads: 210,
    description: 'Normativa legal, deberes y derechos de los residentes afiliados en Villas de Granada.'
  },
  {
    id: 'doc-4',
    title: 'Presupuesto Aprobado para Mantenimiento Parque & Salón 2026',
    category: 'Presupuesto',
    date: '2026-02-01',
    fileUrl: '#',
    fileSize: '1.2 MB',
    fileType: 'PDF',
    downloads: 76,
    description: 'Desglose detallado de inversiones proyectadas en luminarias, pintura, aseo y vigilancia comunal.'
  },
  {
    id: 'doc-5',
    title: 'Reglamento de Uso y Alquiler del Salón Comunal',
    category: 'Reglamento',
    date: '2025-11-05',
    fileUrl: '#',
    fileSize: '850 KB',
    fileType: 'PDF',
    downloads: 315,
    description: 'Horarios permitidos, niveles de decibeles, depósitos de garantía y protocolo de limpieza.'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Fachada y Salón Comunal Villas de Granada',
    category: 'Salón Comunal',
    imageUrl: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
    date: '2026-07-01',
    description: 'Vista principal del Salón Comunal tras la remodelación de pintura y ventanalería.'
  },
  {
    id: 'gal-2',
    title: 'Cancha Múltiple y Parque de Juegos',
    category: 'Parque',
    imageUrl: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?auto=format&fit=crop&w=1200&q=80',
    date: '2026-06-15',
    description: 'Espacio deportivo integrado para niños y jóvenes de la comunidad.'
  },
  {
    id: 'gal-3',
    title: 'Feria de Emprendimiento Vecinal',
    category: 'Eventos',
    imageUrl: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=1200&q=80',
    date: '2026-07-15',
    description: 'Integración comunitaria con la participación de emprendedores del barrio.'
  },
  {
    id: 'gal-4',
    title: 'Instalación de Luminarias LED Solariadas',
    category: 'Obras',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    date: '2026-05-20',
    description: 'Modernización del alumbrado público en senderos de la Calle 78.'
  },
  {
    id: 'gal-5',
    title: 'Celebración Navideña y Novena Comunitaria',
    category: 'Navidad & Festival',
    imageUrl: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1200&q=80',
    date: '2025-12-24',
    description: 'Encuentro navideño con entrega de regalos a niños residentes.'
  },
  {
    id: 'gal-6',
    title: 'Asamblea Anual de Copropietarios',
    category: 'Asambleas',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    date: '2025-08-20',
    description: 'Participación masiva en el salón comunitario para toma de decisiones.'
  }
];

export const INITIAL_PQRS: PQRS[] = [
  {
    id: 'pqrs-101',
    radicateCode: '394812',
    category: 'Sugerencia',
    subject: 'Aumento de canecas para recolección de heces de mascotas en el parque',
    description: 'Sugerimos instalar 3 puntos adicionales de recolección ecológica cerca a la cancha múltiple de la Carrera 111A.',
    applicantName: 'María Fernanda Gómez',
    applicantEmail: 'm.gomez@gmail.com',
    applicantPhone: '+57 311 234 5678',
    addressOrUnit: 'Calle 78 #111-34 Casa 12',
    status: 'Respondida',
    response: 'Agradecemos su valiosa sugerencia. En el comité del 10 de julio se aprobó la compra e instalación de 4 nuevas canecas ecológicas.',
    createdAt: '2026-07-02',
    updatedAt: '2026-07-08'
  },
  {
    id: 'pqrs-102',
    radicateCode: '852194',
    category: 'Mantenimiento',
    subject: 'Revisión de reflector en la esquina de la Calle 78 con Cr 111B',
    description: 'La luminaria del poste frente al parqueadero comunitario presenta intermitencia nocturna.',
    applicantName: 'Carlos Alberto Restrepo',
    applicantEmail: 'carlos.restrepo@outlook.com',
    applicantPhone: '+57 300 888 9911',
    addressOrUnit: 'Carrera 111B #78-05',
    status: 'En proceso',
    createdAt: '2026-08-01',
    updatedAt: '2026-08-03'
  }
];

export const INITIAL_RESERVATIONS: SalonReservation[] = [
  {
    id: 'res-201',
    radicateCode: '482915',
    date: '2026-08-15',
    timeRange: '13:00 - 17:00',
    applicantName: 'Andrés Felipe Morales',
    applicantPhone: '+57 314 555 6677',
    applicantEmail: 'af.morales@hotmail.com',
    houseOrApartment: 'Calle 78 #110G-12',
    eventType: 'Cumpleaños Infantil',
    attendeesCount: 35,
    status: 'aprobada',
    createdAt: '2026-07-20',
    notes: 'Requiere uso de sonido básico del salón.'
  },
  {
    id: 'res-202',
    radicateCode: '739104',
    date: '2026-08-20',
    timeRange: '18:00 - 22:00',
    applicantName: 'Junta de Acción Comunal',
    applicantPhone: '+57 313 3714155',
    applicantEmail: 'villasdegranada2026@gmail.com',
    houseOrApartment: 'Sede Comunal',
    eventType: 'Reunión de Preparación Asamblea',
    attendeesCount: 20,
    status: 'aprobada',
    createdAt: '2026-07-25'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-08 14:32',
    user: 'Admin JAC Engativá',
    action: 'Aprobar',
    module: 'Comercios',
    details: 'Aprobada publicación del comercio "Panadería La Espiga de Granada"'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-07 10:15',
    user: 'Secretaría Comunal',
    action: 'Aprobar',
    module: 'Reservas',
    details: 'Aprobada solicitud de reserva #482915 para el 15 de Agosto'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-05 16:45',
    user: 'Admin JAC Engativá',
    action: 'Actualizar Estado',
    module: 'PQRS',
    details: 'PQRS #394812 marcada como Respondida con mensaje oficial'
  }
];
