import re

with open('src/components/QuickAccessServices.tsx', 'r') as f:
    content = f.read()

# Update imports
content = re.sub(
    r"import \{\s*Calendar,\s*Store,\s*FileText,\s*MessageSquare,\s*Image as ImageIcon,\s*MapPin,\s*ArrowRight\s*\} from 'lucide-react';",
    "import {\\n  CalendarCheck,\\n  Store,\\n  ScrollText,\\n  ClipboardList,\\n  Images,\\n  MapPinned,\\n  ArrowRight\\n} from 'lucide-react';",
    content
)

content = content.replace("icon: Calendar,", "icon: CalendarCheck,")
content = content.replace("icon: FileText,", "icon: ScrollText,")
content = content.replace("icon: MessageSquare,", "icon: ClipboardList,")
content = content.replace("icon: ImageIcon,", "icon: Images,")
content = content.replace("icon: MapPin,", "icon: MapPinned,")

content = content.replace(
    'className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform"',
    'className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-900/40 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_10px_rgba(245,158,11,0.1)] group-hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:scale-110 transition-all duration-300 group-hover:border-amber-400/50"'
)

content = content.replace(
    '<Icon className="w-6 h-6" />',
    '<Icon className="w-6 h-6 drop-shadow-md group-hover:drop-shadow-[0_0_8px_rgba(252,211,77,0.8)] transition-all duration-300" />'
)

with open('src/components/QuickAccessServices.tsx', 'w') as f:
    f.write(content)

