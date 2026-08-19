import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# I want to add a background video to the hero section.
hero_start = content.find('<section className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">')

if hero_start != -1:
    video_tag = """
        {/* Full background video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-30"
          >
            <source src="https://cdn.coverr.co/videos/coverr-night-city-lights-4428/1080p.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/60 to-stone-950/90" />
        </div>
"""
    # Find the end of the section start tag
    insert_pos = content.find('>', hero_start) + 1
    
    # We should also remove the mesh gradient to not clash
    mesh_start = content.find('{/* Background Mesh */}', insert_pos)
    mesh_end = content.find('/>', mesh_start) + 2
    
    new_content = content[:insert_pos] + video_tag + content[mesh_end:]
    
    with open('src/pages/HomePage.tsx', 'w') as f:
        f.write(new_content)
    print("Video background added")
else:
    print("Hero section not found")
