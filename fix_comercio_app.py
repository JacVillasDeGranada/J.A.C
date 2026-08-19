import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

import_statement = "import { createComercio } from './lib/api/comercios';\n"
if "import { createComercio } from" not in content:
    content = content.replace("import { getComercios } from", import_statement + "import { getComercios } from")

new_handle = """  const handleRegisterComercio = async (comercioData: any) => {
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
  };"""

start = content.find('  const handleRegisterComercio =')
end = content.find('  const handleUpdateSiteConfig =', start)
content = content[:start] + new_handle + "\n" + content[end:]

with open('src/App.tsx', 'w') as f:
    f.write(content)
