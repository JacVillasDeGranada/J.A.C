import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Add imports
if "import { getComercios } from" not in content:
    content = content.replace("import React, { useState } from 'react';", "import React, { useState, useEffect } from 'react';")
    content = content.replace("import { Routes", "import { getComercios } from './lib/api/comercios';\nimport { getNoticias } from './lib/api/noticias';\nimport { getDocumentos } from './lib/api/documentos';\nimport { getGaleria } from './lib/api/galeria';\nimport { Routes")


fetch_effect = """
  useEffect(() => {
    const fetchData = async () => {
      try {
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
             category: d.category || 'General',
             publishDate: d.published_date,
             size: 'PDF',
             url: d.file_url
           }));
           setTransparencyDocs(prev => [...mappedDocs, ...prev.filter(p => !mappedDocs.find((m: any) => m.id === p.id))]);
        }

      } catch (err) {
        console.error("Error fetching data from Supabase:", err);
      }
    };
    fetchData();
  }, []);
"""

start_effect = content.find('const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);')
if start_effect != -1:
    end_effect = content.find('return (', start_effect)
    content = content[:start_effect] + "const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);\n" + fetch_effect + content[end_effect:]


with open('src/App.tsx', 'w') as f:
    f.write(content)
