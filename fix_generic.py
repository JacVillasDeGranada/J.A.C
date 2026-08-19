import re
import os

files_to_fix = [
    'src/components/AboutSection.tsx',
    'src/components/AmenitiesSection.tsx',
    'src/components/AdminDashboardModal.tsx',
    'src/components/AIConciergeModal.tsx',
    'src/components/ComerciosDirectory.tsx',
    'src/components/NewsSection.tsx',
    'src/components/PqrsSection.tsx',
    'src/components/ServicesPage.tsx',
    'src/pages/HomePage.tsx',
    'src/pages/NewsPage.tsx',
    'src/pages/ComerciosPage.tsx'
]

for filepath in files_to_fix:
    if not os.path.exists(filepath):
        continue
    with open(filepath, 'r') as f:
        content = f.read()

    # Add import if not there
    if 'ModernIcon' not in content:
        content = content.replace("import {", "import { ModernIcon } from './ModernIcon';\nimport {", 1)
        # If the file is in pages, the path is ../components/ModernIcon
        if 'src/pages' in filepath:
             content = content.replace("import { ModernIcon } from './ModernIcon';", "import { ModernIcon } from '../components/ModernIcon';")

    # We need to find all Lucide icons.
    # What are all the lucide icons imported in this file?
    imports_match = re.search(r"import\s+\{([^}]+)\}\s+from\s+'lucide-react'", content)
    if not imports_match:
        continue
    
    icons_str = imports_match.group(1)
    icons = [i.strip().split(' as ')[0] for i in icons_str.split(',')]
    icons = [i for i in icons if i and i[0].isupper()] # filter empty and non-components
    
    for icon in icons:
        # We find <IconName className="something" />
        # It could be multiline. Let's use a regex
        # <IconName ([^>]+) />
        # But wait, what if it's not self closing? Lucide icons usually are.
        pattern = r'<' + icon + r'\s+([^>]*?)/>'
        
        def repl(match):
            attrs = match.group(1)
            # Find className
            class_match = re.search(r'className="([^"]+)"', attrs)
            if class_match:
                cls = class_match.group(1)
                # Remove className from attrs
                attrs = attrs.replace(class_match.group(0), '')
                # Determine size based on w-X h-X
                size = "sm"
                if "w-5" in cls or "h-5" in cls: size = "md"
                if "w-6" in cls or "h-6" in cls: size = "lg"
                if "w-8" in cls or "h-8" in cls: size = "xl"
                return f'<ModernIcon icon={{{icon}}} size="{size}" withBackground={{false}} className="{cls}" {attrs}/>'
            else:
                return f'<ModernIcon icon={{{icon}}} size="md" withBackground={{false}} {attrs}/>'
        
        content = re.sub(pattern, repl, content)

    with open(filepath, 'w') as f:
        f.write(content)

