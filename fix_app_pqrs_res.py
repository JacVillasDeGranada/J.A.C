import re

with open('src/lib/api/pqrs.ts', 'r') as f:
    content = f.read()

if "export const getPQRS =" not in content:
    content += """
export const getPQRS = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('pqrs').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching pqrs:', error);
    return [];
  }
  return data;
};
"""
    with open('src/lib/api/pqrs.ts', 'w') as f:
        f.write(content)

with open('src/lib/api/reservas.ts', 'r') as f:
    content = f.read()

if "export const getReservas =" not in content:
    content += """
export const getReservas = async () => {
  if (!supabase) return [];
  const { data, error } = await supabase.from('reservas').select('*').order('event_date', { ascending: true });
  if (error) {
    console.error('Error fetching reservas:', error);
    return [];
  }
  return data;
};
"""
    with open('src/lib/api/reservas.ts', 'w') as f:
        f.write(content)

with open('src/App.tsx', 'r') as f:
    content = f.read()

import_statement = "import { getPQRS } from './lib/api/pqrs';\nimport { getReservas } from './lib/api/reservas';\n"
if "import { getPQRS } from" not in content:
    content = content.replace("import { getComercios } from", import_statement + "import { getComercios } from")

fetch_effect = """
        const pqrsData = await getPQRS();
        if (pqrsData && pqrsData.length > 0) {
          const mappedPqrs = pqrsData.map((p: any) => ({
            id: p.id,
            radicateCode: p.id.substring(0, 8).toUpperCase(),
            category: p.type as any,
            subject: p.subject,
            description: p.description,
            applicantName: p.applicant_name,
            applicantEmail: p.applicant_email,
            applicantPhone: p.applicant_phone || '',
            addressOrUnit: '',
            status: p.status === 'open' ? 'Recibido' : (p.status === 'in_progress' ? 'En Trámite' : 'Resuelto'),
            createdAt: p.created_at
          }));
          setPqrsList(prev => [...mappedPqrs, ...prev.filter(p => !mappedPqrs.find((m: any) => m.radicateCode === p.radicateCode))]);
        }

        const reservasData = await getReservas();
        if (reservasData && reservasData.length > 0) {
          const mappedReservas = reservasData.map((r: any) => ({
            id: r.id,
            date: r.event_date,
            timeRange: r.start_time.substring(0, 5) + ' - ' + r.end_time.substring(0, 5),
            status: r.status === 'pending' ? 'pendiente' : (r.status === 'approved' ? 'aprobada' : 'rechazada'),
            applicantName: r.resident_name,
            eventType: r.event_type
          }));
          setReservationsList(prev => [...mappedReservas, ...prev.filter(p => !mappedReservas.find((m: any) => m.id === p.id))]);
        }
"""
if "const pqrsData = await getPQRS();" not in content:
    insert_pos = content.find('const comerciosData = await getComercios();')
    content = content[:insert_pos] + fetch_effect + content[insert_pos:]
    with open('src/App.tsx', 'w') as f:
        f.write(content)
