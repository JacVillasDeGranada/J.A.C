with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

content = content.replace("import {\n  Landmark,\n  CalendarDays,\n  Building2,\n  ShieldCheck,\n  FileText,\n  Camera,\n  Megaphone,\n  MapPin,\n  Map,\n  MessageCircle,\n  Trees, Link, useLocation } from 'react-router-dom';", 
"import { Link, useLocation } from 'react-router-dom';\nimport { Landmark, CalendarDays, Building2, ShieldCheck, FileText, Camera, Megaphone, MapPin, Map, MessageCircle, Trees } from 'lucide-react';")

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)
