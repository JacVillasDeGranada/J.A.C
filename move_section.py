import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

# Pattern for Section 2
section2_pattern = re.compile(r"(\s*\{/\*\s*2\. PRESENTACIÓN BREVE[^\}]*\*/\}\s*<section.*?</section>)", re.DOTALL)
match2 = section2_pattern.search(content)

if match2:
    section2_text = match2.group(1)
    
    # Remove section 2 from its current place
    content = content.replace(section2_text, '')
    
    # Find the end of Section 8
    section8_pattern = re.compile(r"(\s*\{/\*\s*8\. UBICACIÓN PREVIEW[^\}]*\*/\}\s*<section.*?</section>)", re.DOTALL)
    match8 = section8_pattern.search(content)
    
    if match8:
        section8_text = match8.group(1)
        # Insert section 2 after section 8
        content = content.replace(section8_text, section8_text + section2_text)
        
        with open('src/pages/HomePage.tsx', 'w') as f:
            f.write(content)
        print("Moved successfully")
    else:
        print("Section 8 not found")
else:
    print("Section 2 not found")
