import re

def remove_select(file_path):
    with open(file_path, 'r') as f:
        content = f.read()
    content = content.replace('.insert([pqrs]).select()', '.insert([pqrs])')
    content = content.replace('.insert([reserva]).select()', '.insert([reserva])')
    content = content.replace('.insert([comercio]).select()', '.insert([comercio])')
    with open(file_path, 'w') as f:
        f.write(content)

remove_select('src/lib/api/pqrs.ts')
remove_select('src/lib/api/reservas.ts')
remove_select('src/lib/api/comercios.ts')

