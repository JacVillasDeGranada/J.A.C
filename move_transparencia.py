import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# Find Transparencia Preview
transparencia_start = content.find("{/* 6. TRANSPARENCIA PREVIEW */}")
transparencia_end = content.find("</section>", transparencia_start) + 10

transparencia_text = content[transparencia_start:transparencia_end]

# Remove from original position
content = content[:transparencia_start] + content[transparencia_end:]

# Find Sobre Nuestra Comunidad (Nuestra Historia)
history_start = content.find("{/* 2. PRESENTACIÓN BREVE (Nuestra Historia) */}")
history_end = content.find("</section>", history_start) + 10

# Insert after history
new_content = content[:history_end] + "\n\n      " + transparencia_text + content[history_end:]

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(new_content)
print("Moved transparencia.")
