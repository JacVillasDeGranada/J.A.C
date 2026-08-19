import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# 1. Update imports
content = content.replace("import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';", "import { Routes, Route, Navigate, useLocation } from 'react-router-dom';\nimport { AnimatePresence } from 'motion/react';\nimport { PageTransition } from './components/PageTransition';")

# 2. Add useLocation
content = content.replace('export default function App() {\n', 'export default function App() {\n  const location = useLocation();\n')

# 3. Remove BrowserRouter
content = content.replace('<BrowserRouter>', '<>')
content = content.replace('</BrowserRouter>', '</>')

# 4. Wrap Routes
content = content.replace('<Routes>', '<AnimatePresence mode="wait">\n          <Routes location={location} key={location.pathname}>')
content = content.replace('</Routes>', '</Routes>\n          </AnimatePresence>')

# 5. Wrap each element={...} with PageTransition
# We need to wrap the content inside element={...} with <PageTransition> ... </PageTransition>
def wrap_element(match):
    inner = match.group(1)
    # Be careful not to wrap Navigate
    if '<Navigate ' in inner:
        return f'element={{{inner}}}'
    return f'element={{\n                <PageTransition>\n                  {inner.strip()}\n                </PageTransition>\n              }}'

# We'll match element={<SomeComponent ... />} or multiline element={...}
# We can just use a regex that balances the curly braces, but since there are no nested curly braces in the top level of element={}, we might get away with it.
# Actually, wait. There are nested elements like element={<HomePage ... onOpenAIConcierge={() => setIsAIConciergeOpen(true)} />}
# It's easier to just do it manually with a python state machine or just let standard regex handle the ones it can.
# Or I can just write a quick script that replaces exactly what we have in App.tsx!

