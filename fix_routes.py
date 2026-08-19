import re

with open('src/App.tsx', 'r') as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    if line.strip().startswith('<Route') and 'element={<' in line and not '<Navigate' in line:
        # One-liner route
        line = re.sub(r'element=\{<([A-Za-z0-9_]+)(.*?)\/>\}', r'element={<PageTransition><\1\2/></PageTransition>}', line)
    elif line.strip().startswith('element={'):
        if '<HomePage' in line or '<NewsPage' in line or '<SalonReservationPage' in line or '<PqrsPage' in line or '<ComerciosPage' in line:
             line = line.replace('element={', 'element={\n                <PageTransition>')
    elif line.strip() == '}' and ('/>' in new_lines[-1] or '}' in new_lines[-1] and not '/>' in new_lines[-1]):
        # Check if we need to close PageTransition
        # We need a better heuristic. 
        pass
    new_lines.append(line)

# Let's just do a purely text-based exact replacement for the multiline ones!
exact_replacements = [
    (
"""              element={
                <HomePage""",
"""              element={
                <PageTransition>
                  <HomePage"""
    ),
    (
"""                  onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
                />
              }""",
"""                  onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
                />
                </PageTransition>
              }"""
    ),
    (
"""              element={
                <NewsPage""",
"""              element={
                <PageTransition>
                  <NewsPage"""
    ),
    (
"""                  onOpenCreateNews={() => setIsAdminModalOpen(true)}
                />
              }""",
"""                  onOpenCreateNews={() => setIsAdminModalOpen(true)}
                />
                </PageTransition>
              }"""
    ),
    (
"""              element={
                <SalonReservationPage""",
"""              element={
                <PageTransition>
                  <SalonReservationPage"""
    ),
    (
"""                  onRequestBooking={handleRequestBooking}
                />
              }""",
"""                  onRequestBooking={handleRequestBooking}
                />
                </PageTransition>
              }"""
    ),
    (
"""              element={
                <PqrsPage pqrsList={pqrsList} onCreatePqrs={handleCreatePqrs} />
              }""",
"""              element={
                <PageTransition>
                  <PqrsPage pqrsList={pqrsList} onCreatePqrs={handleCreatePqrs} />
                </PageTransition>
              }"""
    ),
    (
"""              element={
                <ComerciosPage""",
"""              element={
                <PageTransition>
                  <ComerciosPage"""
    ),
    (
"""                  onRegisterComercio={handleRegisterComercio}
                />
              }""",
"""                  onRegisterComercio={handleRegisterComercio}
                />
                </PageTransition>
              }"""
    )
]

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Apply exact replacements for multiline elements
for old, new in exact_replacements:
    content = content.replace(old, new)

# Apply regex for single line elements
content = re.sub(r'element=\{<([A-Za-z0-9_]+)([^>]*?)\/>\}', r'element={<PageTransition><\1\2/></PageTransition>}', content)

# Fix <Navigate> since it should NOT have PageTransition if it's just a redirect, though it doesn't hurt.
# Actually, standard Navigate doesn't render anything visual, so wrapping it doesn't matter, but let's revert it just in case.
content = content.replace('<PageTransition><Navigate to="/" replace /></PageTransition>', '<Navigate to="/" replace />')

with open('src/App.tsx', 'w') as f:
    f.write(content)

