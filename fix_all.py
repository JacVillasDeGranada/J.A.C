import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# 1. Remove left column badge and description
content = content.replace("""              <div className="flex items-center gap-3">
                <LogoCoatOfArms size="md" />
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold backdrop-blur-md">
                  <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400 animate-spin"  style={{ animationDuration: '6s' }} />
                  <span>{heroBadge}</span>
                </div>
              </div>""", "")
content = content.replace("""<p className="text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
                {heroDescription}
              </p>""", "")

# 2. Remove bottom badge from right column
bottom_badge = """                  {/* Bottom Badge Overlay */}
                  <div className="absolute bottom-4 right-4 p-2.5 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-amber-500/30 text-right space-y-0.5 z-20">
                    <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 justify-end">
                      <ModernIcon icon={ShieldCheck} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                      <span>IDPAC Colombia</span>
                    </p>
                    <p className="text-xs font-bold text-stone-200">Escudo Institucional</p>
                  </div>"""
content = content.replace(bottom_badge, "")

# 3. Write it back
with open('src/pages/HomePage.tsx', 'w') as f:
    f.write(content)
print("Fixes applied.")
