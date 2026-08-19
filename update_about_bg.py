import re

with open('src/components/AboutSection.tsx', 'r') as f:
    content = f.read()

# Make section relative and overflow-hidden, but we probably want to keep overflow-visible if anything spills out, but here overflow-hidden is better for background video. Let's see how it's defined:
# <section id="quienes-somos" className="py-20 relative z-10 border-t border-stone-800/80">
# I'll replace it with:
# <section id="quienes-somos" className="py-20 relative z-10 border-t border-stone-800/80 overflow-hidden">
# And then add the video block.

video_block = """
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full object-cover opacity-20"
          src="https://gumubebjnhqtxykkvuqw.supabase.co/storage/v1/object/sign/IMAGENES%20Y%20VIDEOS/Generar_video_basado_en_imagen_202608131906.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kZWRkZTUyYS02NTc2LTRjNjktOWJkZi0yMWRhNmNlMjAwZDQiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJJTUFHRU5FUyBZIFZJREVPUy9HZW5lcmFyX3ZpZGVvX2Jhc2Fkb19lbl9pbWFnZW5fMjAyNjA4MTMxOTA2Lm1wNCIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODY2NjYxOTUsImV4cCI6MTgxODIwMjE5NX0.8eFuZz3QaissnaM7ie4YOql6HcfzuOhk8eSuhuw04EM"
        />
        <div className="absolute inset-0 bg-stone-950/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">"""

content = content.replace(
    '<section id="quienes-somos" className="py-20 relative z-10 border-t border-stone-800/80">\n      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">',
    '<section id="quienes-somos" className="py-20 relative z-10 border-t border-stone-800/80 overflow-hidden">\n' + video_block
)

# Wait, what if it's on one line? Let's use regex.
content = re.sub(
    r'(<section id="quienes-somos" className="[^"]*)(">\s*<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8)',
    r'\1 overflow-hidden">\n' + video_block.replace('\\', '\\\\'),
    content
)

with open('src/components/AboutSection.tsx', 'w') as f:
    f.write(content)

