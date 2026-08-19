import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

start = content.find('  const handlePromoteToSuperuser = () => {')
if start != -1:
    end = content.find('  };', start) + 4
    content = content[:start] + content[end:]

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
