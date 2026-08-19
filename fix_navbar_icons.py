import re

with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

# find the second lucide-react import
start = content.find("import {", content.find("lucide-react';") + 14)
end = content.find("} from 'lucide-react';", start)

content = content[:end] + ", CalendarCheck, Sparkles " + content[end:]

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)
