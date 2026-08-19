import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

servicios_start = content.find("{/* 5. SERVICIOS DESTACADOS (Accesos Directos) */}")
servicios_end = content.find("</section>", servicios_start) + 10

servicios_text = content[servicios_start:servicios_end]

# remove from original position
content = content[:servicios_start] + content[servicios_end:]

# find "Sobre Nuestra Comunidad"
history_start = content.find("{/* 2. PRESENTACIÓN BREVE (Nuestra Historia) */}")
history_end = content.find("</section>", history_start) + 10

# insert after history
new_content = content[:history_end] + "\n\n      " + servicios_text + content[history_end:]

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(new_content)
print("Moved servicios.")
