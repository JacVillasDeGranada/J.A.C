import re

with open('src/components/PqrsSection.tsx', 'r') as f:
    content = f.read()

import_statement = "import { createPQRS } from '../lib/api/pqrs';\n"
if "createPQRS" not in content:
    start_imports = content.find("import ")
    content = content[:start_imports] + import_statement + content[start_imports:]


# find handleFormSubmit
start_handle = content.find('const handleFormSubmit =')
end_handle = content.find('};', start_handle) + 2

new_handle = """  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await createPQRS({
        type: formData.category,
        subject: formData.subject,
        description: formData.description,
        applicant_name: formData.applicantName,
        applicant_email: formData.applicantEmail,
        applicant_phone: formData.applicantPhone,
      });
      // Also update the local state to show the success message
      const created = onCreatePqrs(formData);
      // Let's use the ID from supabase as radicate code
      if (result && result[0]) {
         created.radicateCode = result[0].id.substring(0, 8).toUpperCase();
      }
      setNewlyCreatedPqrs(created);
    } catch (err) {
      console.error('Error creating PQRS in Supabase:', err);
      // Fallback to local
      const created = onCreatePqrs(formData);
      setNewlyCreatedPqrs(created);
    } finally {
      setIsSubmitting(false);
    }
  };"""

if "setIsSubmitting" not in content:
    content = content.replace("import React, { useState } from 'react';", "import React, { useState } from 'react';")
    content = content[:start_handle] + new_handle + content[end_handle:]
    
    # Also fix the button to show loading
    button_start = content.find('<span>Generar Radicado</span>')
    if button_start != -1:
        content = content.replace('<span>Generar Radicado</span>', '{isSubmitting ? <span>Enviando...</span> : <span>Generar Radicado</span>}')

with open('src/components/PqrsSection.tsx', 'w') as f:
    f.write(content)
