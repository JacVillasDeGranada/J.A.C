with open('src/components/ModernIcon.tsx', 'r') as f:
    content = f.read()

content = content.replace("""  if (!withBackground) {
    return (
      <div className={`group inline-flex items-center justify-center ${containerClassName}`}>
        {iconBase}
      </div>
    );
  }""", """  if (!withBackground) {
    return (
      <span className={`group inline-flex items-center justify-center ${containerClassName}`}>
        {iconBase}
      </span>
    );
  }""")

with open('src/components/ModernIcon.tsx', 'w') as f:
    f.write(content)
