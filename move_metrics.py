import re

with open('src/pages/HomePage.tsx', 'r') as f:
    content = f.read()

metrics_pattern = re.compile(r"(\s*\{/\*\s*Metrics Stats\s*\*/\}\s*<div className=\"mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-stone-800/80\">.*?</div>\s*</div>\s*</div>\s*</div>)", re.DOTALL)
# actually let's just use string search to be safe
start_idx = content.find("{/* Metrics Stats */}")
if start_idx != -1:
    end_idx = content.find("</section>", start_idx)
    metrics_str = content[start_idx-10:end_idx]
    print(metrics_str)
