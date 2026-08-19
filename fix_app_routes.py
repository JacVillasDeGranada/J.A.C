with open('src/App.tsx', 'r') as f:
    content = f.read()

import_statement = "import { LoginPage } from './pages/auth/LoginPage';\nimport { RegisterPage } from './pages/auth/RegisterPage';\n"
content = import_statement + content

routes_to_add = """            <Route
              path="/login"
              element={
                <PageTransition>
                  <LoginPage />
                </PageTransition>
              }
            />
            <Route
              path="/register"
              element={
                <PageTransition>
                  <RegisterPage />
                </PageTransition>
              }
            />
"""

fallback_index = content.find('{/* Fallback */}')
content = content[:fallback_index] + routes_to_add + content[fallback_index:]

with open('src/App.tsx', 'w') as f:
    f.write(content)
