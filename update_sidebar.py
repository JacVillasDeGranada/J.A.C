import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Make sidebar buttons have `group` class
content = content.replace(
    'className={`shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all',
    'className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all duration-300'
)
content = content.replace(
    'className={`shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all',
    'className={`group shrink-0 lg:w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-300'
)

# Apply hover animations to the icons inside the sidebar
content = re.sub(
    r'<([A-Za-z0-9]+) className="w-4 h-4" />',
    r'<\1 className="w-4 h-4 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]" />',
    content
)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
