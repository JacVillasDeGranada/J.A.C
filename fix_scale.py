with open('src/components/ModernIcon.tsx', 'r') as f:
    content = f.read()

content = content.replace('whileHover={{ scale: 1.15 }}', 'whileHover={{ scale: 1.1 }}')
content = content.replace('whileHover={{ y: -3, scale: 1.05 }}', 'whileHover={{ y: -2, scale: 1.1 }}')
content = content.replace('whileHover={{ rotate: [-3, 3, 0], scale: 1.1 }}', 'whileHover={{ scale: 1.1 }}')

with open('src/components/ModernIcon.tsx', 'w') as f:
    f.write(content)
