import re

with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

# Update imports
content = re.sub(
    r"import \{\s*Building2,\s*MapPin,\s*Bot,\s*ShieldCheck,\s*Menu,\s*X,\s*FileText,\s*Store,\s*Calendar,\s*Image as ImageIcon,\s*Newspaper,\s*Info,\s*PhoneCall,\s*Briefcase\s*\} from 'lucide-react';",
    "import {\\n  Home,\\n  MapPinned,\\n  Bot,\\n  Menu,\\n  X,\\n  ScrollText,\\n  Store,\\n  Images,\\n  Newspaper,\\n  UsersRound,\\n  PhoneCall,\\n  HeartHandshake\\n} from 'lucide-react';",
    content
)

content = content.replace("icon: Building2", "icon: Home")
content = content.replace("icon: Info", "icon: UsersRound")
content = content.replace("icon: Briefcase", "icon: HeartHandshake")
content = content.replace("icon: FileText", "icon: ScrollText")
content = content.replace("icon: ImageIcon", "icon: Images")
content = content.replace("icon: MapPin", "icon: MapPinned")

content = content.replace("<MapPin ", "<MapPinned ")

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)

