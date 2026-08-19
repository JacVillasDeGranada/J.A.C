import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# Let's fix this manually by matching everything between 
# {/* 1. HERO SECTION */} and {/* 3. NOTICIAS DESTACADAS */}
# And replacing it with a clean hero section (without the metrics)
# And making sure the metrics are inside the Sobre Nuestra Comunidad block.

