with open('src/main.tsx', 'r') as f:
    content = f.read()

import_statement = "import { AuthProvider } from './contexts/AuthContext';\n"
content = import_statement + content

content = content.replace('<BrowserRouter>', '<BrowserRouter>\n      <AuthProvider>')
content = content.replace('</BrowserRouter>', '      </AuthProvider>\n    </BrowserRouter>')

with open('src/main.tsx', 'w') as f:
    f.write(content)
