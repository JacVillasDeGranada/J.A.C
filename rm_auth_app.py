with open('src/App.tsx', 'r') as f:
    content = f.read()

content = content.replace("import { LoginPage } from './pages/auth/LoginPage';\nimport { RegisterPage } from './pages/auth/RegisterPage';\n", "")

start_route = content.find('<Route\n              path="/login"')
if start_route != -1:
    end_route = content.find('/>', content.find('<RegisterPage />', start_route)) + 16
    content = content[:start_route] + content[end_route:]

with open('src/App.tsx', 'w') as f:
    f.write(content)
