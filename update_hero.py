import re

with open('src/components/HeroSection.tsx', 'r') as f:
    content = f.read()

# Update imports
content = re.sub(
    r"import \{\s*Users,\s*Calendar,\s*Store,\s*FileText,\s*ArrowRight,\s*MapPin,\s*Sparkles,\s*Building2,\s*ShieldCheck,\s*ChevronDown\s*\} from 'lucide-react';",
    "import {\\n  UsersRound,\\n  CalendarCheck,\\n  Store,\\n  ScrollText,\\n  ArrowRight,\\n  MapPinned,\\n  Sparkles,\\n  Landmark,\\n  ShieldCheck,\\n  ChevronDown\\n} from 'lucide-react';",
    content
)

content = content.replace("icon: Users,", "icon: UsersRound,")
content = content.replace("<Calendar ", "<CalendarCheck ")
content = content.replace("<MapPin ", "<MapPinned ")
content = content.replace("<FileText ", "<ScrollText ")
content = content.replace("<Users ", "<UsersRound ")
content = content.replace("<Building2 ", "<Landmark ")

# Action Buttons
content = content.replace(
    'className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-semibold text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"',
    'className="px-6 py-3.5 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-semibold text-sm shadow-[0_4px_14px_rgba(245,158,11,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-1"'
)

content = content.replace(
    'className="px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-100 border border-stone-800 hover:border-amber-500/40 font-semibold text-sm flex items-center gap-2 transition-all backdrop-blur-md"',
    'className="px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-100 border border-stone-800 hover:border-amber-500/50 font-semibold text-sm flex items-center gap-2 transition-all duration-300 backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_14px_rgba(245,158,11,0.15)]"'
)

content = content.replace(
    'className="px-5 py-3.5 rounded-2xl bg-stone-900/50 hover:bg-stone-800/80 text-stone-300 border border-stone-800 font-medium text-sm flex items-center gap-2 transition-all backdrop-blur-md"',
    'className="px-5 py-3.5 rounded-2xl bg-stone-900/50 hover:bg-stone-800/80 text-stone-300 border border-stone-800 hover:border-emerald-500/30 font-medium text-sm flex items-center gap-2 transition-all duration-300 backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_14px_rgba(16,185,129,0.1)]"'
)

# AI Assistant Badge
content = content.replace(
    'className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform"',
    'className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-700/30 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] group-hover:scale-110 transition-all duration-300"'
)

# Live metrics cards
content = content.replace(
    'className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 backdrop-blur-md text-left"',
    'className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 hover:border-stone-700/80 hover:bg-stone-800/50 backdrop-blur-md text-left transition-all duration-300 hover:shadow-lg"'
)

with open('src/components/HeroSection.tsx', 'w') as f:
    f.write(content)

