import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

start_marker = "            {/* Role Badge & Elevation on Desktop */}"
end_marker = "            {/* Navigation Menu - Horizontal Scroll on Mobile/Tablet, Vertical List on Desktop */}"

start_idx = content.find(start_marker)
end_idx = content.find(end_marker)

if start_idx != -1 and end_idx != -1:
    content = content[:start_idx] + content[end_idx:]
    with open('src/components/AdminDashboardModal.tsx', 'w') as f:
        f.write(content)
        print("Successfully removed role badge block")
else:
    print("Could not find markers")

