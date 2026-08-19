import re

with open('src/components/HeroSection.tsx', 'r') as f:
    content = f.read()

content = content.replace("import {", "import { ModernIcon } from './ModernIcon';\nimport {")

content = content.replace('<CalendarCheck className="w-4 h-4" />', '<ModernIcon icon={CalendarCheck} size="sm" withBackground={false} />')
content = content.replace('<Store className="w-4 h-4 text-amber-400" />', '<ModernIcon icon={Store} size="sm" withBackground={false} className="text-amber-400" />')
content = content.replace('<MapPinned className="w-4 h-4 text-emerald-400" />', '<ModernIcon icon={MapPinned} size="sm" withBackground={false} className="text-emerald-400" />')
content = content.replace('<Sparkles className="w-4 h-4" />', '<ModernIcon icon={Sparkles} size="sm" withBackground={false} />')
content = content.replace('<Landmark className="w-3.5 h-3.5 text-amber-400" />', '<ModernIcon icon={Landmark} size="sm" withBackground={false} className="text-amber-400" />')
content = content.replace('<ShieldCheck className="w-3.5 h-3.5" />', '<ModernIcon icon={ShieldCheck} size="sm" withBackground={false} />')
content = content.replace('<UsersRound className="w-3.5 h-3.5 text-amber-500" />', '<ModernIcon icon={UsersRound} size="sm" withBackground={false} className="text-amber-500" />')
content = content.replace('<Store className="w-3.5 h-3.5 text-emerald-400" />', '<ModernIcon icon={Store} size="sm" withBackground={false} className="text-emerald-400" />')
content = content.replace('<CalendarCheck className="w-3.5 h-3.5 text-blue-400" />', '<ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="text-blue-400" />')
content = content.replace('<ScrollText className="w-3.5 h-3.5 text-emerald-400" />', '<ModernIcon icon={ScrollText} size="sm" withBackground={false} className="text-emerald-400" />')

with open('src/components/HeroSection.tsx', 'w') as f:
    f.write(content)
