with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

content = content.replace("import { Landmark, CalendarDays", "import { Briefcase, Landmark, CalendarDays")

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)
