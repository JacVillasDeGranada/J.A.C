import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# Replace the outer card classes
content = content.replace(
    'bg-stone-900/80 backdrop-blur-xl p-3 shadow-2xl group',
    'bg-stone-950/20 backdrop-blur-sm p-3 shadow-2xl group'
)

# Replace the inner card classes
content = content.replace(
    'bg-gradient-to-b from-stone-950/90 via-stone-900/90 to-stone-950 p-6 text-center',
    'bg-stone-950/20 p-6 text-center'
)

# Remove the img tag and its gradient
img_start = content.find('{/* Background Photo Overlay */}')
img_end = content.find('/>', content.find('<div className="absolute inset-0 bg-gradient-to-t', img_start)) + 2

if img_start != -1 and img_end != -1:
    content = content[:img_start] + content[img_end:]

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(content)
