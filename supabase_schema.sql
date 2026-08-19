-- 1. Tabla de Comercios
CREATE TABLE IF NOT EXISTS comercios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  contact_name TEXT,
  phone TEXT,
  address TEXT,
  image_url TEXT,
  status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Tabla de Reservas del Salón Comunal
CREATE TABLE IF NOT EXISTS reservas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  resident_name TEXT NOT NULL,
  resident_email TEXT NOT NULL,
  resident_phone TEXT NOT NULL,
  event_type TEXT NOT NULL,
  event_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  attendees_count INTEGER,
  status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. Tabla de PQRS
CREATE TABLE IF NOT EXISTS pqrs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL, -- Petición, Queja, Reclamo, Sugerencia
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  applicant_name TEXT NOT NULL,
  applicant_email TEXT NOT NULL,
  applicant_phone TEXT,
  radicate_code TEXT,
  status TEXT DEFAULT 'open', -- 'open', 'in_progress', 'resolved'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 4. Tabla de Noticias
CREATE TABLE IF NOT EXISTS noticias (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT,
  image_url TEXT,
  category TEXT,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 5. Tabla de Galería
CREATE TABLE IF NOT EXISTS galeria (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT,
  image_url TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 6. Tabla de Documentos (Transparencia)
CREATE TABLE IF NOT EXISTS documentos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  file_url TEXT NOT NULL,
  published_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Configuración de Seguridad (RLS - Row Level Security)
-- Permitir lectura pública de noticias, galería, documentos y comercios aprobados
ALTER TABLE noticias ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Noticias visibles para todos" ON noticias FOR SELECT USING (true);

ALTER TABLE galeria ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Galería visible para todos" ON galeria FOR SELECT USING (true);

ALTER TABLE documentos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Documentos visibles para todos" ON documentos FOR SELECT USING (true);
CREATE POLICY "Admin puede insertar documentos" ON documentos FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin puede borrar documentos" ON documentos FOR DELETE USING (true);

ALTER TABLE comercios ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Comercios aprobados visibles para todos" ON comercios FOR SELECT USING (status = 'approved');
CREATE POLICY "Cualquiera puede registrar un comercio" ON comercios FOR INSERT WITH CHECK (true);

-- Reservas y PQRS: Permitir que cualquier persona envíe (INSERT)
ALTER TABLE reservas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cualquiera puede crear una reserva" ON reservas FOR INSERT WITH CHECK (true);
CREATE POLICY "Cualquiera puede consultar una reserva" ON reservas FOR SELECT USING (true);

ALTER TABLE pqrs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cualquiera puede crear un PQRS" ON pqrs FOR INSERT WITH CHECK (true);
CREATE POLICY "Cualquiera puede consultar un PQRS" ON pqrs FOR SELECT USING (true);
