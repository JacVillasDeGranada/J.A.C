with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    ".replace(/\\\\D/g,'').removeprefix('57')",
    ".replace(/\\\\D/g,'').replace(/^57/, '')"
)

with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(content)
