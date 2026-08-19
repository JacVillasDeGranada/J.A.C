import re

with open('src/components/Footer.tsx', 'r') as f:
    content = f.read()

content = content.replace("import { LogoCoatOfArms } from './LogoCoatOfArms';", "import { LogoCoatOfArms } from './LogoCoatOfArms';\nimport { ModernIcon } from './ModernIcon';")

content = content.replace('<MapPinned className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />', '<ModernIcon icon={MapPinned} size="sm" withBackground={false} className="text-amber-400 mt-0.5" />')
content = content.replace('<Phone className="w-4 h-4 text-emerald-400 flex-shrink-0 group-hover:scale-110 transition-transform" />', '<ModernIcon icon={Phone} size="sm" withBackground={false} className="text-emerald-400" />')
content = content.replace('<Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />', '<ModernIcon icon={Mail} size="sm" withBackground={false} className="text-blue-400" />')
content = content.replace('<ShieldCheck className="w-4 h-4 text-emerald-400" />', '<ModernIcon icon={ShieldCheck} size="sm" withBackground={false} className="text-emerald-400" />')

with open('src/components/Footer.tsx', 'w') as f:
    f.write(content)
