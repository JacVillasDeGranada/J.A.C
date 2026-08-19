import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

content = re.sub(r'import \{ BrowserRouter, Routes, Route, Navigate \} from \'react-router-dom\';', 
                 r"import { Routes, Route, Navigate, useLocation } from 'react-router-dom';\nimport { AnimatePresence } from 'motion/react';\nimport { PageTransition } from './components/PageTransition';", content)

content = content.replace('export default function App() {\n', 'export default function App() {\n  const location = useLocation();\n')
content = content.replace('<BrowserRouter>', '<>')
content = content.replace('</BrowserRouter>', '</>')
content = content.replace('<Routes>', '<AnimatePresence mode="wait">\n          <Routes location={location} key={location.pathname}>')
content = content.replace('</Routes>', '</Routes>\n          </AnimatePresence>')

with open('src/App.tsx', 'w') as f:
    f.write(content)

