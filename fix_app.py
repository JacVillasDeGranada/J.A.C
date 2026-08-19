with open('src/App.tsx', 'r') as f:
    content = f.read()

lines = content.split('\n')
clean_lines = []
for i, line in enumerate(lines):
    if i == 439 or i == 440 or i == 441:
        # lines 440, 441, 442 in 1-based are 439, 440, 441 in 0-based
        continue
    clean_lines.append(line)

with open('src/App.tsx', 'w') as f:
    f.write('\n'.join(clean_lines))
