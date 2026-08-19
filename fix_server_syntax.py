with open('server.ts', 'r') as f:
    content = f.read()

content = content.replace('import { Resend } from "resend";\\nimport dotenv', 'import { Resend } from "resend";\nimport dotenv')

with open('server.ts', 'w') as f:
    f.write(content)
