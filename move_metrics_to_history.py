import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# 1. Extract Metrics Stats
metrics_idx = content.find("          {/* Metrics Stats */}")
end_metrics_idx = content.find("        </div>", metrics_idx) + 14 # Include the closing </div> of metrics div
metrics_text = content[metrics_idx:end_metrics_idx]

# 2. Remove from original location
content = content[:metrics_idx] + content[end_metrics_idx:]

# 3. Find the grid end in "Sobre Nuestra Comunidad"
# The section has a grid with "md:col-span-8" and "md:col-span-4"
history_idx = content.find("{/* 2. PRESENTACIÓN BREVE (Nuestra Historia) */}")
col4_idx = content.find('md:col-span-4 flex justify-center', history_idx)
col4_end_idx = content.find('</div>', col4_idx)
col4_end_idx = content.find('</div>', col4_end_idx + 1)
grid_end_idx = content.find('</div>', col4_end_idx + 1) + 6 # the closing div of the grid grid-cols-1 md:grid-cols-12 gap-8 items-center

# 4. Insert after the grid inside the rounded-3xl container
new_content = content[:grid_end_idx] + "\n" + metrics_text + content[grid_end_idx:]

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(new_content)
print("Metrics moved.")
