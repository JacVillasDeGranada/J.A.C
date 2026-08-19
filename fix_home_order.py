import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

def get_section(name):
    # Find the comment
    start = content.find(name)
    if start == -1: return ""
    # Find the end of the section
    end = content.find("</section>", start) + 10
    return content[start:end]

s_hero = get_section("{/* 1. HERO SECTION */}")
s_noticias = get_section("{/* 3. NOTICIAS DESTACADAS */}")
s_comercios = get_section("{/* 4. COMERCIOS DESTACADOS */}")
s_cursos = get_section("{/* 5.5. CURSOS DEL SALÓN COMUNAL */}")
s_galeria = get_section("{/* 7. GALERÍA PREVIEW */}")
s_ubicacion = get_section("{/* 8. UBICACIÓN PREVIEW */}")
s_historia = get_section("{/* 2. PRESENTACIÓN BREVE (Nuestra Historia) */}")
s_transparencia = get_section("{/* 6. TRANSPARENCIA PREVIEW */}")
s_servicios = get_section("{/* 5. SERVICIOS DESTACADOS (Accesos Directos) */}")

# Remove all sections from content between Hero start and the final closing div
start_all = content.find("{/* 1. HERO SECTION */}")
end_all = content.find("</div>\n  );\n};", start_all)

if start_all != -1 and end_all != -1:
    new_order = (
        s_hero + "\n\n      " +
        s_comercios + "\n\n      " +
        s_galeria + "\n\n      " +
        s_noticias + "\n\n      " +
        s_cursos + "\n\n      " +
        s_ubicacion + "\n\n      " +
        s_historia + "\n\n      " +
        s_transparencia + "\n\n      " +
        s_servicios
    )
    
    new_content = content[:start_all] + new_order + "\n\n    " + content[end_all:]
    with open('src/pages/HomePage.tsx', 'w') as f:
        f.write(new_content)
    print("Reordered successfully")
else:
    print("Failed to find bounds")

