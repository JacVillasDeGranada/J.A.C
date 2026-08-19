with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

content = content.replace('icon: Megaphone', 'icon: Newspaper')
content = content.replace('icon: FileText', 'icon: Briefcase')

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)
