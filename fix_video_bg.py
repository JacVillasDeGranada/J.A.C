import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# Extract the video block
video_start = content.find('{/* Full background video */}')
video_end = content.find('</div>', content.find('<div className="absolute inset-0 bg-gradient-to-b', video_start)) + 6

video_block = content[video_start:video_end]
content = content[:video_start] + content[video_end:]

# Change it to fixed
video_block_fixed = video_block.replace('absolute inset-0', 'fixed inset-0').replace('bg-gradient-to-b from-stone-950/80 via-stone-950/60 to-stone-950/90', 'bg-stone-950/70')
# We need to add it right after <div className="space-y-12 pb-16">
insert_pos = content.find('<div className="space-y-12 pb-16">') + len('<div className="space-y-12 pb-16">')

content = content[:insert_pos] + '\n' + video_block_fixed + '\n' + content[insert_pos:]

# Remove overflow-hidden and relative from the hero section to prevent clipping issues if any, though fixed is relative to viewport so it might be fine, but we need the hero section to not have its own background that blocks it.
# Actually hero section is transparent anyway.

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(content)
