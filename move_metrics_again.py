import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# Match the metrics stats block
metrics_pattern = re.compile(r"(\s*\{/\*\s*Metrics Stats\s*\*/\}\s*<div className=\"mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-stone-800/80\">.*?</div>\s*</div>\s*</div>\s*</div>)", re.DOTALL)
start_idx = content.find("{/* Metrics Stats */}")
end_idx = content.find("        </div>", start_idx)
end_idx = content.find("        </div>", end_idx + 1)
end_idx = content.find("        </div>", end_idx + 1)
end_idx = content.find("        </div>", end_idx + 1)
# The metrics block is inside:
#          {/* Metrics Stats */}
#          <div className="...">
#             <div>...</div> x 4
#          </div>
# So it ends after the closing div of the `mt-12 grid` div.
end_idx = content.find("          </div>", start_idx) + 16

metrics_text = content[start_idx-10:end_idx]

# Remove it from hero section
content = content[:start_idx-10] + content[end_idx:]

# Find Sobre Nuestra Comunidad and put it inside
history_idx = content.find("{/* 2. PRESENTACIÓN BREVE (Nuestra Historia) */}")

col4_idx = content.find('md:col-span-4 flex justify-center', history_idx)
col4_end_idx = content.find('</div>', col4_idx)
col4_end_idx = content.find('</div>', col4_end_idx + 1)
grid_end_idx = content.find('</div>', col4_end_idx + 1) + 6 # the closing div of the grid grid-cols-1 md:grid-cols-12 gap-8 items-center

# Insert after the grid inside the rounded-3xl container
new_content = content[:grid_end_idx] + "\n" + metrics_text + content[grid_end_idx:]

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(new_content)
print("Metrics moved.")

