import re

# Fix App.tsx
with open('src/App.tsx', 'r') as f:
    content = f.read()
content = content.replace("<Routes location={location} key={location.pathname}>", "<Routes location={location}>")
with open('src/App.tsx', 'w') as f:
    f.write(content)

# Fix AdminDashboardModal.tsx
with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Add Award to lucide-react import
import_lucide = re.search(r"import\s+\{([^}]+)\}\s+from\s+'lucide-react';", content)
if import_lucide and 'Award' not in import_lucide.group(1):
    new_import = import_lucide.group(0).replace("}", ", Award}")
    content = content.replace(import_lucide.group(0), new_import)

# Add Course to types import
import_types = re.search(r"import\s+\{([^}]+)\}\s+from\s+'\.\./types';", content)
if import_types and 'Course' not in import_types.group(1):
    new_import = import_types.group(0).replace("}", ", Course}")
    content = content.replace(import_types.group(0), new_import)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)

print("TS issues fixed.")
