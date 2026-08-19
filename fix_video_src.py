import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

content = content.replace('https://cdn.coverr.co/videos/coverr-night-city-lights-4428/1080p.mp4', '/Video_institucional_Villas_de_Granada.mp4')

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(content)

