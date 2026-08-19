import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    "'overview' | 'site-config' | 'comercios' | 'reservas' | 'pqrs' | 'noticias' | 'transparencia' | 'galeria' | 'auditoria'",
    "'overview' | 'site-config' | 'comercios' | 'reservas' | 'pqrs' | 'noticias' | 'transparencia' | 'galeria' | 'auditoria' | 'cursos'"
)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
